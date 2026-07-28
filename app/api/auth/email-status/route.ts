import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.FAUST_BACKEND_URL;
const FRONTEND_SHARED_SECRET =
  process.env.FAUST_FRONTEND_SHARED_SECRET;

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

export async function POST(request: NextRequest) {
  try {
    if (!BACKEND_URL || !FRONTEND_SHARED_SECRET) {
      return NextResponse.json(
        {
          ok: false,
          message: "Account lookup service is not configured.",
        },
        {
          status: 500,
          headers: {
            "Cache-Control": "no-store",
          },
        }
      );
    }

    const body = await request.json();

    const email = String(body.email || "")
      .trim()
      .toLowerCase();

    if (!EMAIL_PATTERN.test(email)) {
      return NextResponse.json(
        {
          ok: false,
          message: "Enter a valid email address.",
        },
        {
          status: 400,
          headers: {
            "Cache-Control": "no-store",
          },
        }
      );
    }

    const backendResponse = await fetch(
      `${BACKEND_URL}/auth/email-status`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-faust-frontend-secret":
            FRONTEND_SHARED_SECRET,
        },
        body: JSON.stringify({ email }),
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
            "Could not check this email.",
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
        exists: Boolean(data.exists),
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message:
          error instanceof Error
            ? error.message
            : "Could not check this email.",
      },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}