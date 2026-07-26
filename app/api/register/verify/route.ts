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
    const pendingId = String(body.pending_id || "").trim();
    const code = String(body.code || "").trim();

    if (!pendingId || !code) {
      return NextResponse.json(
        { ok: false, message: "Verification code is required." },
        { status: 400 }
      );
    }

    const backendResponse = await fetch(`${BACKEND_URL}/auth/register/verify`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-faust-frontend-secret": FRONTEND_SHARED_SECRET,
      },
      body: JSON.stringify({ pending_id: pendingId, code }),
    });

    const data = await backendResponse.json();
    if (!backendResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          message: data?.detail || data?.message || "Verification failed.",
        },
        { status: backendResponse.status }
      );
    }

    const canonicalUsername = data.account?.username;
    const response = NextResponse.json({
      ok: true,
      username: canonicalUsername,
      account: data.account,
    });
    if (canonicalUsername) {
      response.cookies.set("demo_username", canonicalUsername, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 6,
      });
    }
    return response;
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message:
          error instanceof Error ? error.message : "Verification failed.",
      },
      { status: 500 }
    );
  }
}
