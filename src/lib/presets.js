/**
 * @typedef {Object} PresetTransformation
 * @property {string} effect - The Cloudinary AI effect to apply.
 */

/**
 * @typedef {Object} Preset
 * @property {string} label - The human-readable name of the preset.
 * @property {string} description - A short description of what the preset does.
 * @property {PresetTransformation | PresetTransformation[] | string} transformation - The Cloudinary transformation(s) to apply.
 */

/** @type {Record<string, Preset>} */
export const PRESETS = {
  restore: {
    label: "Smart Restore",
    description: "Reduce compression damage, noise, and blur.",
    transformation: { effect: "gen_restore" },
  },
  "restore-balance": {
    label: "Restore + Balance",
    description:
      "Restore damage, then balance color, contrast, and brightness.",
    // Notice how this is a string representation of a chained transformation
    transformation: "e_gen_restore/e_improve",
  },
  upscale: {
    label: "Face Upscale",
    description: "Increase resolution with extra attention to faces.",
    transformation: { effect: "upscale" },
  },
  improve: {
    label: "Natural Enhance",
    description: "Balance color, contrast, brightness, and lighting.",
    transformation: { effect: "improve" },
  },
  sepia: {
    label: "Sepia",
    description: "Apply a warm historical tone.",
    transformation: { effect: "sepia" },
  },
  cartoon: {
    label: "Cartoon",
    description: "Create a clear illustrated finish.",
    transformation: { effect: "cartoonify" },
  },
  // --- SECRET MISSION: STUDIO MASTER PRESET ---
  studio: {
    label: "Studio Master",
    description:
      "Denoise, super-resolution upscale, and studio lighting grade.",
    // Using an array here tells Cloudinary to apply these effects sequentially
    transformation: [
      { effect: "gen_restore" },
      { effect: "upscale" },
      { effect: "improve" },
    ],
  },
};
