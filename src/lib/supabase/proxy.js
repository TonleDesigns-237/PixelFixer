import { NextResponse } from "next/server";
import { updateSession } from "./lib/supabase/proxy";

/**
 * Main proxy handler for Next.js.
 * @param {import('next/server').NextRequest} request - The incoming Next.js request object.
 * @returns {Promise<import('next/server').NextResponse>}
 */
export async function proxy(request) {
  const pathname = request.nextUrl.pathname;

  // 1. Bypass authentication for Next.js internal assets, favicon, and the public homepage
  if (
    pathname.startsWith("/_next") ||
    pathname === "/favicon.ico" ||
    pathname === "/"
  ) {
    return NextResponse.next({ request });
  }

  // 2. Process session updates for all other routes (like /login or /studio)
  return updateSession(request);
}
