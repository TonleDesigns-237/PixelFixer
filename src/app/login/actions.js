"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/**
 * Handles standard Email/Password login.
 * @param {FormData} formData
 */
export async function login(formData) {
  const supabase = await createClient();
  const credentials = {
    email: formData.get("email"),
    password: formData.get("password"),
  };
  const { error } = await supabase.auth.signInWithPassword(credentials);
  if (error) redirect("/login?error=true");

  revalidatePath("/", "layout");
  redirect("/");
}

/**
 * Handles new user registration.
 * @param {FormData} formData
 */
export async function signup(formData) {
  const supabase = await createClient();
  const credentials = {
    email: formData.get("email"),
    password: formData.get("password"),
  };
  const { data, error } = await supabase.auth.signUp(credentials);
  if (error) redirect("/login?error=true");

  revalidatePath("/", "layout");
  if (data.session) redirect("/");
  redirect("/login?confirmation_sent=true");
}

/**
 * Sends a password reset email.
 * @param {FormData} formData
 */
export async function sendPasswordReset(formData) {
  const supabase = await createClient();
  const email = formData.get("email");

  if (!email) redirect("/login?error=true");

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `http://localhost:3000/auth/callback?next=/update-password`,
  });

  if (error) redirect("/login?error=true");
  redirect("/login?reset_sent=true");
}

/**
 * Initiates OAuth login (Google, GitHub, Facebook, GitLab, Yahoo).
 * @param {FormData} formData
 */
export async function loginWithOAuth(formData) {
  const supabase = await createClient();
  const provider = formData.get("provider");

  if (!provider) redirect("/login?error=true");

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: provider,
    options: {
      // This URL must match your app URL. On mobile localhost, it will redirect back to localhost.
      redirectTo: `http://localhost:3000/auth/callback`,
    },
  });

  if (error) redirect("/login?error=true");
  if (data.url) redirect(data.url);
}
