import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.FAUST_BACKEND_URL;
const FRONTEND_SHARED_SECRET = process.env.FAUST_FRONTEND_SHARED_SECRET;
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export async function GET(request: NextRequest) {
  try {
    if (!BACKEND_URL || !FRONTEND_SHARED_SECRET) {
      return NextResponse.redirect(
        new URL("/register?google_error=not_configured", SITE_URL)
      );
    }

    const nextParam = request.nextUrl.searchParams.get("next") || "/osm";
    const state = crypto.randomUUID();

    const backendResponse = await fetch(`${BACKEND_URL}/auth/google/start`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-faust-frontend-secret": FRONTEND_SHARED_SECRET,
      },
      body: JSON.stringify({ state }),
    });

    const data = await backendResponse.json();
    if (!backendResponse.ok || !data.authorization_url) {
      return NextResponse.redirect(
        new URL("/register?google_error=start_failed", SITE_URL)
      );
    }

    const response = NextResponse.redirect(data.authorization_url);
    const opts = {
      httpOnly: true,
      sameSite: "lax" as const,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 600,
    };
    response.cookies.set("g_oauth_state", state, opts);
    response.cookies.set(
      "g_oauth_next",
      nextParam.startsWith("/") ? nextParam : "/osm",
      opts
    );
    return response;
  } catch {
    return NextResponse.redirect(
      new URL("/register?google_error=start_exception", SITE_URL)
    );
  }
}
