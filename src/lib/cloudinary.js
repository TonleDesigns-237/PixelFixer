import { v2 as cloudinary } from "cloudinary";
cloudinary.config({ secure: true, signature_algorithm: "sha256" });
export { cloudinary };
