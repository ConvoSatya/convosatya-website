import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.FAUST_BACKEND_URL;
const FRONTEND_SHARED_SECRET =
  process.env.FAUST_FRONTEND_SHARED_SECRET;

export async function POST(request: NextRequest) {
  try {
    if (!BACKEND_URL || !FRONTEND_SHARED_SECRET) {
      return NextResponse.json(
        {
          ok: false,
          message: "Password reset service is not configured.",
        },
        { status: 500 }
      );
    }

    const body = await request.json();

    const email = String(body.email || "")
      .trim()
      .toLowerCase();

    const backendResponse = await fetch(
      `${BACKEND_URL}/auth/password-reset/start`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-faust-frontend-secret": FRONTEND_SHARED_SECRET,
        },
        body: JSON.stringify({ email }),
        cache: "no-store",
      }
    );

    const data = await backendResponse.json();

    return NextResponse.json(
      {
        ok: backendResponse.ok && data?.ok,
        message:
          data?.message ||
          "If an account exists for this email, we sent a reset code.",
      },
      {
        status: backendResponse.status,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Could not start password reset.",
      },
      { status: 500 }
    );
  }
}