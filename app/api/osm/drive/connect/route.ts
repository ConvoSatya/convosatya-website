import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const BACKEND_URL = process.env.FAUST_BACKEND_URL;
const FRONTEND_SHARED_SECRET = process.env.FAUST_FRONTEND_SHARED_SECRET;
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// Starts the Google Drive OAuth flow for OSM. Reuses the same backend flow as
// FAUST, but drops a short-lived cookie so the shared callback returns the user
// to /osm instead of /faust-demo.
export async function GET() {
  try {
    if (!BACKEND_URL || !FRONTEND_SHARED_SECRET) {
      return NextResponse.redirect(
        new URL("/osm?drive_error=backend_not_configured", SITE_URL)
      );
    }

    const cookieStore = await cookies();
    const username = cookieStore.get("demo_username")?.value;
    if (!username) {
      return NextResponse.redirect(new URL("/login?next=/osm", SITE_URL));
    }

    const backendResponse = await fetch(`${BACKEND_URL}/drive/oauth/start`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-faust-frontend-secret": FRONTEND_SHARED_SECRET,
      },
      body: JSON.stringify({ demo_user_id: username }),
    });

    const backendData = await backendResponse.json();
    if (!backendResponse.ok || !backendData.authorization_url) {
      return NextResponse.redirect(new URL("/osm?drive_error=start_failed", SITE_URL));
    }

    const response = NextResponse.redirect(backendData.authorization_url);
    response.cookies.set("drive_return", "/osm", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 600,
    });
    return response;
  } catch {
    return NextResponse.redirect(new URL("/osm?drive_error=start_exception", SITE_URL));
  }
}
