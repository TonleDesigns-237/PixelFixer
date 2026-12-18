import { redirect } from "next/navigation";
import { restorePhoto, signOut } from "./actions";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PRESETS } from "@/lib/presets";
import { createClient } from "@/lib/supabase/server";

/**
 * The main authenticated restoration studio.
 * Redirects to /login if the user does not have a valid session.
 * @returns {Promise<React.JSX.Element>}
 */
export default async function HomePage() {
  const supabase = await createClient();
  const { data: claimsData, error: claimsError } =
    await supabase.auth.getClaims();

  // 1. Redirect unauthenticated users to login
  if (claimsError || !claimsData?.claims) redirect("/login");

  // 2. Fetch the private history
  const { data: jobs, error: jobsError } = await supabase
    .from("restoration_jobs")
    .select("id,preset,original_url,result_url,created_at");

  if (jobsError)
    throw new Error("PixelFixer could not load your restoration history.");

  const sortedJobs = [...(jobs ?? [])].sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at),
  );
  const latestJob = sortedJobs[0];

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-5 py-10 md:py-14">
      {/* Header with Top-Right Sign Out */}
      <header className="mb-8 flex flex-col gap-6 border-b border-border pb-7 md:flex-row md:items-start md:justify-between">
        <div>
          <div
            aria-label="Logo placeholder"
            className="mb-5 grid h-16 w-16 place-items-center rounded-xl border border-dashed border-primary px-2 text-xs text-primary"
          >
            Your logo
          </div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            PixelFixer restoration studio
          </p>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Repair the photo. Keep the memory.
          </h1>
          <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
            Signed in as{" "}
            <span className="font-semibold text-white">
              {claimsData.claims.email}
            </span>
            . Results are AI-enhanced and may contain plausible details that
            were not present in the source.
          </p>
        </div>

        {/* Top-Right Actions */}
        <div className="flex flex-col items-start gap-4 md:items-end">
          <form action={signOut}>
            <button
              type="submit"
              className="!bg-red-600 !text-white font-bold px-6 py-2.5 rounded-lg border border-red-500 transition-all duration-200 hover:!bg-red-500 hover:shadow-[0_0_15px_rgba(239,68,68,0.5)] flex items-center gap-2 shadow-md"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
              Sign Out
            </button>
          </form>
          <p className="rounded-full border border-border bg-background/50 px-4 py-2 text-sm text-muted-foreground">
            {sortedJobs.length} saved result{sortedJobs.length === 1 ? "" : "s"}
          </p>
        </div>
      </header>

      {/* Studio Main Area */}
      <section className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
        {/* Left Side: Upload Form */}
        <Card className="border-border/80 bg-card/90 backdrop-blur">
          <CardHeader>
            <CardTitle>Create a PixelFixer result</CardTitle>
            <CardDescription>
              Use a non-sensitive JPG or PNG smaller than 3 MB while testing.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={restorePhoto} className="grid gap-5">
              <label className="grid gap-2 text-sm font-medium">
                Photo
                <input
                  name="photo"
                  type="file"
                  accept="image/jpeg,image/png"
                  required
                />
              </label>
              <label className="grid gap-2 text-sm font-medium">
                Output preset
                <select name="preset" defaultValue="restore">
                  {Object.entries(PRESETS).map(([key, preset]) => (
                    <option key={key} value={key}>
                      {preset.label}: {preset.description}
                    </option>
                  ))}
                </select>
              </label>
              <button type="submit">Process Photo</button>
            </form>
          </CardContent>
        </Card>

        {/* Right Side: Latest Result */}
        <Card className="border-border/80 bg-card/90 backdrop-blur">
          <CardHeader>
            <CardTitle>
              {latestJob
                ? "Latest before and after"
                : "Your result will appear here"}
            </CardTitle>
            <CardDescription>
              {latestJob
                ? (PRESETS[latestJob.preset]?.label ?? latestJob.preset)
                : "Process a photo to create your first private history entry."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {latestJob ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <figure className="overflow-hidden rounded-xl border border-border bg-background">
                  <img
                    src={latestJob.original_url}
                    alt="Original uploaded photograph"
                    className="aspect-square object-contain"
                  />
                  <figcaption className="border-t border-border px-4 py-3 text-sm text-muted-foreground">
                    Original
                  </figcaption>
                </figure>
                <figure className="overflow-hidden rounded-xl border border-border bg-background">
                  <img
                    src={latestJob.result_url}
                    alt="AI-enhanced PixelFixer result"
                    className="aspect-square object-contain"
                  />
                  <figcaption className="border-t border-border px-4 py-3 text-sm text-muted-foreground">
                    AI-enhanced result
                  </figcaption>
                </figure>
              </div>
            ) : (
              <div className="grid min-h-72 place-items-center rounded-xl border border-dashed border-border bg-background/40 p-8 text-center text-muted-foreground">
                No restoration jobs yet.
              </div>
            )}
          </CardContent>
        </Card>
      </section>

      {/* Bottom Section: Private History */}
      <section className="mt-8">
        <div className="mb-4">
          <h2 className="text-xl font-semibold">Private history</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            The same signed-in account can read this history from a separate
            browser session.
          </p>
        </div>
        {sortedJobs.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sortedJobs.slice(0, 6).map((job) => (
              <Card
                key={job.id}
                className="gap-4 overflow-hidden border-border/80 bg-card/90 py-0"
              >
                <img
                  src={job.result_url}
                  alt={`${PRESETS[job.preset]?.label ?? job.preset} result`}
                  className="aspect-[4/3] object-cover"
                />
                <CardContent className="pb-5">
                  <p className="font-semibold">
                    {PRESETS[job.preset]?.label ?? job.preset}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {new Date(job.created_at).toLocaleString()}
                  </p>
                  <a
                    className="button-link mt-4 w-full"
                    href={job.result_url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open full-size result
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : null}
      </section>
    </main>
  );
}
