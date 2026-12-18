"use client";
import { useState } from "react";
import { login, signup, sendPasswordReset } from "./actions";

/**
 * Client-side form for handling password visibility and form actions.
 * @param {Object} props
 * @param {boolean} props.isResetSent
 * @param {boolean} props.isConfirmSent
 * @param {boolean} props.hasError
 * @returns {React.JSX.Element}
 */
export default function LoginForm({ isResetSent, isConfirmSent, hasError }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="grid gap-6">
      {/* Notifications */}
      {isResetSent && (
        <div className="rounded-lg border border-primary/20 bg-primary/10 p-3 text-center text-sm text-primary">
          🔑 Recovery link sent! Please check your email inbox.
        </div>
      )}
      {isConfirmSent && (
        <div className="rounded-lg border border-green-500/20 bg-green-500/10 p-3 text-center text-sm text-green-400">
          ✉️ Registration successful! Please confirm your email before signing
          in.
        </div>
      )}
      {hasError && (
        <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-center text-sm text-red-400">
          Authentication failed. Please check your credentials or confirm your
          email.
        </div>
      )}

      <form className="grid gap-5">
        <label className="grid gap-1.5 text-sm font-medium text-left">
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="border-border bg-background/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="you@example.com"
            pattern="[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$"
            title="Please enter a valid email address."
          />
        </label>

        <label className="grid gap-1.5 text-sm font-medium text-left relative">
          Password
          <div className="relative">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              minLength="8"
              required
              autoComplete="current-password"
              className="w-full pr-12 border-border bg-background/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              placeholder="••••••••"
            />
            {/* Password Visibility Toggle */}
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 !p-1 !m-0 text-muted-foreground hover:text-primary transition-colors !border-none !bg-transparent !shadow-none flex items-center justify-center"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                  <line x1="1" y1="1" x2="23" y2="23"></line>
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              )}
            </button>
          </div>
        </label>

        {/* Forced Inline Styles to Override globals.css */}
        <div className="flex justify-center w-full mt-1 mb-2">
          <button
            formAction={sendPasswordReset}
            formNoValidate
            style={{
              background: "transparent",
              border: "none",
              padding: 0,
              boxShadow: "none",
            }}
            className="text-muted-foreground hover:text-primary font-medium text-sm transition-colors duration-200 underline decoration-transparent hover:decoration-current underline-offset-4"
          >
            Forgot password?
          </button>
        </div>

        {/* Glassmorphism Buttons */}
        <div className="flex flex-col gap-4 mt-2 w-full">
          <button
            formAction={login}
            className="w-full h-12 !bg-cyan-400/10 !border !border-cyan-400/50 !text-cyan-300 font-bold rounded-lg transition-all duration-300 hover:!bg-cyan-400/20 hover:!border-cyan-300 hover:!text-white hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] flex items-center justify-center backdrop-blur-md"
          >
            Sign in
          </button>

          <button
            formAction={signup}
            className="w-full h-12 !bg-white/5 !border !border-white/20 !text-white font-bold rounded-lg transition-all duration-300 hover:!bg-white/10 hover:!border-white/50 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] flex items-center justify-center backdrop-blur-md"
          >
            Create account
          </button>
        </div>
      </form>
    </div>
  );
}
