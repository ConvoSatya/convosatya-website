import { cookies } from "next/headers";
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
          message: "Password service is not configured.",
        },
        { status: 500 }
      );
    }

    const cookieStore = await cookies();
    const currentUsername =
      cookieStore.get("demo_username")?.value;

    if (!currentUsername) {
      return NextResponse.json(
        {
          ok: false,
          message: "Not authenticated.",
        },
        { status: 401 }
      );
    }

    const body = await request.json();

    const currentPassword = String(
      body.current_password || ""
    );

    const newPassword = String(
      body.new_password || ""
    );

    if (!currentPassword) {
      return NextResponse.json(
        {
          ok: false,
          message: "Current password is required.",
        },
        { status: 400 }
      );
    }

    if (newPassword.length < 8) {
      return NextResponse.json(
        {
          ok: false,
          message: "New password must be at least 8 characters.",
        },
        { status: 400 }
      );
    }

    if (newPassword.length > 256) {
      return NextResponse.json(
        {
          ok: false,
          message: "New password is too long.",
        },
        { status: 400 }
      );
    }

    const backendResponse = await fetch(
      `${BACKEND_URL}/account/password`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-faust-frontend-secret":
            FRONTEND_SHARED_SECRET,
        },
        body: JSON.stringify({
          current_username: currentUsername,
          current_password: currentPassword,
          new_password: newPassword,
        }),
        cache: "no-store",
      }
    );

    const data = await backendResponse.json();

    if (!backendResponse.ok || !data?.ok) {
      return NextResponse.json(
        {
          ok: false,
          message:
            data?.detail ||
            data?.message ||
            "Could not change your password.",
        },
        {
          status: backendResponse.status || 400,
          headers: {
            "Cache-Control": "no-store",
          },
        }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Your password has been changed.",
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
            : "Could not change your password.",
      },
      { status: 500 }
    );
  }
}