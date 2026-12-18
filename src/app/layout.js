// Safe global client patch to prevent React development timing crashes on Android browsers
if (
  typeof window !== "undefined" &&
  window.performance &&
  typeof window.performance.measure === "function"
) {
  const originalMeasure = window.performance.measure;

  /**
   * Overrides the performance.measure method to catch negative timestamp errors in development.
   * @param {string} measureName - The name of the measure.
   * @param {any} [startOrMeasureOptions] - Start mark or options.
   * @param {any} [endMark] - End mark.
   */
  window.performance.measure = function (
    measureName,
    startOrMeasureOptions,
    endMark,
  ) {
    try {
      return originalMeasure.call(
        this,
        measureName,
        startOrMeasureOptions,
        endMark,
      );
    } catch (error) {
      if (
        error instanceof TypeError &&
        error.message.includes("negative time stamp")
      ) {
        // Silently ignore React's negative timing measurements in development
        return;
      }
      throw error;
    }
  };
}

import "./globals.css";

export const metadata = {
  title: "PixelFixer",
  description: "AI-powered photo restoration studio",
};

/**
 * Root Layout Shell.
 * @param {Object} props
 * @param {React.ReactNode} props.children
 */
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
