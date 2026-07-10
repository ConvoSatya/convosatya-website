import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.FAUST_BACKEND_URL;
const FRONTEND_SHARED_SECRET = process.env.FAUST_FRONTEND_SHARED_SECRET;

export async function POST(request: NextRequest) {
  try {
    if (!BACKEND_URL || !FRONTEND_SHARED_SECRET) {
      return NextResponse.json(
        { ok: false, message: "Sign-up service is not configured." },
        { status: 500 }
      );
    }

    const cookieStore = await cookies();
    const pendingToken = cookieStore.get("g_pending")?.value;
    const nextPath = cookieStore.get("g_oauth_next")?.value || "/";
    const dest = nextPath.startsWith("/") ? nextPath : "/";

    if (!pendingToken) {
      return NextResponse.json(
        { ok: false, message: "Your sign-up session expired. Please sign in with Google again." },
        { status: 400 }
      );
    }

    const body = await request.json();
    const username = String(body.username || "").trim();
    const dateOfBirth = body.date_of_birth
      ? String(body.date_of_birth).trim()
      : undefined;
    const acceptedTerms = Boolean(body.accepted_terms);
    const wishlistFaust = Boolean(body.wishlist_faust);
    if (!username) {
      return NextResponse.json(
        { ok: false, message: "Username is required." },
        { status: 400 }
      );
    }

    const backendResponse = await fetch(`${BACKEND_URL}/auth/google/complete`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-faust-frontend-secret": FRONTEND_SHARED_SECRET,
      },
      body: JSON.stringify({
        pending_token: pendingToken,
        username,
        date_of_birth: dateOfBirth,
        accepted_terms: acceptedTerms,
        wishlist_faust: wishlistFaust,
      }),
    });

    const data = await backendResponse.json();
    if (!backendResponse.ok || !data.username) {
      return NextResponse.json(
        {
          ok: false,
          message: data?.detail || data?.message || "Could not create your account.",
        },
        { status: backendResponse.status || 400 }
      );
    }

    const response = NextResponse.json({ ok: true, next: dest });
    response.cookies.set("demo_username", data.username, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 6,
    });
    response.cookies.set("g_pending", "", { path: "/", maxAge: 0 });
    response.cookies.set("g_suggested", "", { path: "/", maxAge: 0 });
    response.cookies.set("g_oauth_next", "", { path: "/", maxAge: 0 });
    return response;
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message: error instanceof Error ? error.message : "Sign-up failed.",
      },
      { status: 500 }
    );
  }
}
