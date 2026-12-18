"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { cloudinary } from "@/lib/cloudinary";
import { PRESETS } from "@/lib/presets";
import { createClient } from "@/lib/supabase/server";

const MAX_FILE_BYTES = 3 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png"]);

/**
 * Processes an uploaded photo using Cloudinary and saves the result to Supabase.
 * @param {FormData} formData - The form data containing the 'photo' file and 'preset' string.
 * @returns {Promise<void>}
 */
export async function restorePhoto(formData) {
  const supabase = await createClient();
  const { data: claimsData, error: claimsError } =
    await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  // 1. Authenticate User
  if (claimsError || !userId) redirect("/login");

  const file = formData.get("photo");
  const presetKey = formData.get("preset");

  // Ensure presetKey is a string before using it as an index
  const preset = typeof presetKey === "string" ? PRESETS[presetKey] : null;

  // 2. Validate File and Preset
  if (!(file instanceof File) || file.size === 0)
    throw new Error("Choose a JPG or PNG photo before processing.");
  if (!ALLOWED_TYPES.has(file.type))
    throw new Error("This demo accepts JPG and PNG images only.");
  if (file.size > MAX_FILE_BYTES)
    throw new Error("Use a demonstration image smaller than 3 MB.");
  if (!preset) throw new Error("Choose a valid PixelFixer preset.");

  const buffer = Buffer.from(await file.arrayBuffer());

  // 3. Upload to Cloudinary & Apply AI Transformation
  /**
   * Uploads the image buffer to Cloudinary.
   * @type {Promise<any>}
   */
  const uploadPromise = new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          resource_type: "image",
          type: "authenticated",
          folder: `pixelfixer/${userId}`,
          // We use Array.isArray() to check if it's a chained transformation
          eager: Array.isArray(preset.transformation)
            ? preset.transformation
            : [preset.transformation],
          eager_async: false,
        },
        /**
         * @param {any} uploadError
         * @param {any} result
         */
        (uploadError, result) => {
          if (uploadError || !result) {
            reject(uploadError ?? new Error("Cloudinary returned no result."));
            return;
          }
          resolve(result);
        },
      )
      .end(buffer);
  });

  /** @type {any} */
  const uploadResult = await uploadPromise;

  const resultUrl = uploadResult.eager?.[0]?.secure_url;
  const originalUrl = cloudinary.url(
    `${uploadResult.public_id}.${uploadResult.format}`,
    {
      resource_type: "image",
      type: "authenticated",
      sign_url: true,
      secure: true,
    },
  );

  // 4. Rollback if Cloudinary transformation failed
  if (!resultUrl) {
    await cloudinary.uploader.destroy(uploadResult.public_id, {
      resource_type: "image",
      type: "authenticated",
      invalidate: true,
    });
    throw new Error("The selected transformation did not finish successfully.");
  }

  // 5. Save to Supabase Database
  const { data: insertedJobs, error: insertError } = await supabase
    .from("restoration_jobs")
    .insert({
      user_id: userId,
      preset: presetKey,
      source_public_id: uploadResult.public_id,
      original_url: originalUrl,
      result_url: resultUrl,
    })
    .select();

  // 6. Rollback if Database save failed
  if (insertError || !insertedJobs?.length) {
    await cloudinary.uploader.destroy(uploadResult.public_id, {
      resource_type: "image",
      type: "authenticated",
      invalidate: true,
    });
    throw new Error(
      "The image was processed but its private history was not saved.",
    );
  }

  // 7. Refresh the page to show the new result
  revalidatePath("/");
  redirect("/");
}

/**
 * Signs the current user out and redirects them to the home page.
 * @returns {Promise<void>}
 */
export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/login");
}
