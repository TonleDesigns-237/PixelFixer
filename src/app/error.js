"use client";

/**
 * Fallback error page for the application.
 * @param {Object} props
 * @param {Error & { digest?: string }} props.error - The error object thrown by the server.
 * @param {() => void} props.reset - Function to attempt to re-render the segment.
 * @returns {React.JSX.Element}
 */
export default function ErrorPage({ error, reset }) {
  return (
    <main className="grid min-h-screen place-items-center px-5 py-12">
      <section className="max-w-lg rounded-xl border border-border bg-card p-7 text-center shadow-sm">
        <div
          aria-label="Logo placeholder"
          className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-xl border border-dashed border-primary px-2 text-xs text-primary"
        >
          Your logo
        </div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          PixelFixer stopped safely
        </p>
        <h1 className="mt-3 text-2xl font-semibold">
          The request did not finish.
        </h1>
        <p className="mt-3 text-muted-foreground">
          {error?.message ??
            "Check the selected file and service configuration."}
        </p>
        <button className="mt-6" onClick={() => reset()}>
          Try again
        </button>
      </section>
    </main>
  );
}
