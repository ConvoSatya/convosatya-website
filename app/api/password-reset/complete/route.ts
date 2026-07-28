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

    const code = String(body.code || "").trim();
    const newPassword = String(body.new_password || "");

    const backendResponse = await fetch(
      `${BACKEND_URL}/auth/password-reset/complete`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-faust-frontend-secret": FRONTEND_SHARED_SECRET,
        },
        body: JSON.stringify({
          email,
          code,
          new_password: newPassword,
        }),
        cache: "no-store",
      }
    );

    const data = await backendResponse.json();

    if (!backendResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          message:
            data?.detail ||
            data?.message ||
            "Could not reset password.",
        },
        {
          status: backendResponse.status,
          headers: {
            "Cache-Control": "no-store",
          },
        }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Your password has been reset.",
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Could not reset password.",
      },
      { status: 500 }
    );
  }
}