import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import LoginForm from "./LoginForm";

/**
 * The PixelFixer Authentication Portal (Email/Password Only).
 * @param {Object} props
 * @param {Promise<{ reset_sent?: string, confirmation_sent?: string, error?: string }>} props.searchParams - The incoming query string promises.
 * @returns {Promise<React.JSX.Element>}
 */
export default async function LoginPage({ searchParams }) {
  const params = await searchParams;
  const isResetSent = params?.reset_sent === "true";
  const isConfirmSent = params?.confirmation_sent === "true";
  const hasError = params?.error === "true";

  return (
    <main className="relative mx-auto flex min-h-screen max-w-6xl items-center px-5 py-12">
      {/* Absolute Position Back Button - Top Left Corner */}
      <Link
        href="/"
        className="absolute left-5 top-6 flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary md:left-10"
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
          <path d="m15 18-6-6 6-6" />
        </svg>
        Back to Studio
      </Link>

      <div className="mx-auto grid w-full max-w-md gap-8 md:max-w-5xl md:grid-cols-[1.1fr_0.9fr] md:items-center">
        {/* Left Side - Branding */}
        <section className="hidden flex-col justify-center md:flex">
          <div className="mb-6 grid h-20 w-20 place-items-center rounded-2xl border border-dashed border-primary/50 bg-primary/5 px-2 text-sm font-medium text-primary shadow-[0_0_30px_rgba(110,231,249,0.15)]">
            Logo
          </div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            PixelFixer Private Beta
          </p>
          <h1 className="max-w-xl text-4xl font-semibold tracking-tight md:text-5xl">
            Restore a photo, then find it in every signed-in session.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
            Your regular and Incognito Chrome sessions keep separate cookies.
            PixelFixer connects both sessions to one user identity and one
            private history.
          </p>
        </section>

        {/* Right Side - Authentication Card */}
        <Card className="border-border/60 bg-card/80 shadow-2xl backdrop-blur-xl">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-2xl">Welcome back</CardTitle>
            <CardDescription>
              Sign in to access your restoration studio.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm
              isResetSent={isResetSent}
              isConfirmSent={isConfirmSent}
              hasError={hasError}
            />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
