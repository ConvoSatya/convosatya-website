import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.FAUST_BACKEND_URL;
const FRONTEND_SHARED_SECRET = process.env.FAUST_FRONTEND_SHARED_SECRET;
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const sessionCookie = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 60 * 60 * 6,
};
const shortCookie = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 900,
};

export async function GET(request: NextRequest) {
  try {
    if (!BACKEND_URL || !FRONTEND_SHARED_SECRET) {
      return NextResponse.redirect(
        new URL("/register?google_error=not_configured", SITE_URL)
      );
    }

    const sp = request.nextUrl.searchParams;
    const code = sp.get("code");
    const state = sp.get("state");
    const error = sp.get("error");

    if (error) {
      return NextResponse.redirect(
        new URL(`/register?google_error=${encodeURIComponent(error)}`, SITE_URL)
      );
    }
    if (!code || !state) {
      return NextResponse.redirect(
        new URL("/register?google_error=missing_code", SITE_URL)
      );
    }

    const cookieStore = await cookies();
    const expectedState = cookieStore.get("g_oauth_state")?.value;
    const nextPath = cookieStore.get("g_oauth_next")?.value || "/osm";
    const dest = nextPath.startsWith("/") ? nextPath : "/osm";

    if (!expectedState || expectedState !== state) {
      return NextResponse.redirect(
        new URL("/register?google_error=state_mismatch", SITE_URL)
      );
    }

    const backendResponse = await fetch(`${BACKEND_URL}/auth/google/exchange`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-faust-frontend-secret": FRONTEND_SHARED_SECRET,
      },
      body: JSON.stringify({ code }),
    });

    const data = await backendResponse.json();
    if (!backendResponse.ok) {
      return NextResponse.redirect(
        new URL("/register?google_error=exchange_failed", SITE_URL)
      );
    }

    // Brand-new Google user: send them to pick a username first.
    if (data.status === "needs_username" && data.pending_token) {
      const response = NextResponse.redirect(new URL("/choose-username", SITE_URL));
      response.cookies.set("g_pending", data.pending_token, shortCookie);
      response.cookies.set(
        "g_suggested",
        String(data.suggested_username || ""),
        shortCookie
      );
      // keep g_oauth_next for the final redirect; clear the used state
      response.cookies.set("g_oauth_state", "", { path: "/", maxAge: 0 });
      return response;
    }

    // Returning user: sign in directly.
    if (data.username) {
      const response = NextResponse.redirect(new URL(dest, SITE_URL));
      response.cookies.set("demo_username", data.username, sessionCookie);
      response.cookies.set("g_oauth_state", "", { path: "/", maxAge: 0 });
      response.cookies.set("g_oauth_next", "", { path: "/", maxAge: 0 });
      return response;
    }

    return NextResponse.redirect(
      new URL("/register?google_error=exchange_failed", SITE_URL)
    );
  } catch {
    return NextResponse.redirect(
      new URL("/register?google_error=callback_exception", SITE_URL)
    );
  }
}
