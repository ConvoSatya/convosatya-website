import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.FAUST_BACKEND_URL;
const FRONTEND_SHARED_SECRET = process.env.FAUST_FRONTEND_SHARED_SECRET;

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

/**
 * Google Identity Services (One Tap / FedCM button) sign-in.
 * The browser posts the GIS `credential` (an ID token JWT) here; we verify it
 * on the backend and then mirror the redirect callback's behaviour:
 *   - returning user  -> set the session cookie, done.
 *   - brand-new user  -> stash the signed pending token + suggested username and
 *                        send them to /choose-username (same as the OAuth flow).
 */
export async function POST(request: NextRequest) {
  try {
    if (!BACKEND_URL || !FRONTEND_SHARED_SECRET) {
      return NextResponse.json(
        { ok: false, message: "Sign-in service is not configured." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const credential = String(body.credential || "").trim();
    const nextParamRaw = typeof body.next === "string" ? body.next : "/";
    const dest = nextParamRaw.startsWith("/") ? nextParamRaw : "/";

    if (!credential) {
      return NextResponse.json(
        { ok: false, message: "Missing Google credential." },
        { status: 400 }
      );
    }

    const backendResponse = await fetch(`${BACKEND_URL}/auth/google/id-token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-faust-frontend-secret": FRONTEND_SHARED_SECRET,
      },
      body: JSON.stringify({ credential }),
    });

    const data = await backendResponse.json();
    if (!backendResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          message: data?.detail || data?.message || "Google sign-in failed.",
        },
        { status: backendResponse.status || 400 }
      );
    }

    // Brand-new Google user: send them to pick a username first.
    if (data.status === "needs_username" && data.pending_token) {
      const response = NextResponse.json({ ok: true, next: "/choose-username" });
      response.cookies.set("g_pending", data.pending_token, shortCookie);
      response.cookies.set(
        "g_suggested",
        String(data.suggested_username || ""),
        shortCookie
      );
      // Remembered for the final redirect after they choose a username.
      response.cookies.set("g_oauth_next", dest, shortCookie);
      return response;
    }

    // Returning user: sign in directly.
    if (data.status === "existing" && data.username) {
      const response = NextResponse.json({ ok: true, next: dest });
      response.cookies.set("demo_username", data.username, sessionCookie);
      return response;
    }

    return NextResponse.json(
      { ok: false, message: "Google sign-in failed." },
      { status: 400 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message: error instanceof Error ? error.message : "Google sign-in failed.",
      },
      { status: 500 }
    );
  }
}
