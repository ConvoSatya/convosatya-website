import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.FAUST_BACKEND_URL;
const FRONTEND_SHARED_SECRET = process.env.FAUST_FRONTEND_SHARED_SECRET;

export async function POST(request: NextRequest) {
  try {
    if (!BACKEND_URL || !FRONTEND_SHARED_SECRET) {
      return NextResponse.json(
        { ok: false, message: "Registration service is not configured." },
        { status: 500 }
      );
    }

    const body = await request.json();

    const username = String(body.username || "").trim();
    const password = String(body.password || "");
    const email = body.email ? String(body.email).trim() : undefined;
    const displayName = body.display_name
      ? String(body.display_name).trim()
      : undefined;
    const firstName = body.first_name
      ? String(body.first_name).trim()
      : undefined;
    const lastName = body.last_name ? String(body.last_name).trim() : undefined;
    const dateOfBirth = body.date_of_birth
      ? String(body.date_of_birth).trim()
      : undefined;

    if (!username || !password) {
      return NextResponse.json(
        { ok: false, message: "Username and password are required." },
        { status: 400 }
      );
    }
    if (username.length < 3) {
      return NextResponse.json(
        { ok: false, message: "Username must be at least 3 characters." },
        { status: 400 }
      );
    }
    if (password.length < 8) {
      return NextResponse.json(
        { ok: false, message: "Password must be at least 8 characters." },
        { status: 400 }
      );
    }

    const backendResponse = await fetch(`${BACKEND_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-faust-frontend-secret": FRONTEND_SHARED_SECRET,
      },
      body: JSON.stringify({
        username,
        password,
        email,
        display_name: displayName,
        first_name: firstName,
        last_name: lastName,
        date_of_birth: dateOfBirth,
      }),
    });

    const backendData = await backendResponse.json();

    if (!backendResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          message:
            backendData?.detail ||
            backendData?.message ||
            "Registration failed. Please try again.",
        },
        { status: backendResponse.status }
      );
    }

    // Always use the backend's canonical (lowercased) username for the session.
    const canonicalUsername = backendData.account?.username || username;

    const response = NextResponse.json({
      ok: true,
      username: canonicalUsername,
      account: backendData.account,
    });
    response.cookies.set("demo_username", canonicalUsername, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 6,
    });
    return response;
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message:
          error instanceof Error
            ? error.message
            : "Registration failed. Please try again.",
      },
      { status: 500 }
    );
  }
}
