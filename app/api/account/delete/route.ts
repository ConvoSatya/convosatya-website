import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const BACKEND_URL = process.env.FAUST_BACKEND_URL;
const FRONTEND_SHARED_SECRET = process.env.FAUST_FRONTEND_SHARED_SECRET;

export async function POST() {
  try {
    if (!BACKEND_URL || !FRONTEND_SHARED_SECRET) {
      return NextResponse.json(
        { ok: false, message: "Account deletion service is not configured." },
        { status: 500 }
      );
    }

    const cookieStore = await cookies();
    const username = cookieStore.get("demo_username")?.value;

    if (!username) {
      return NextResponse.json(
        { ok: false, message: "You are not signed in." },
        { status: 401 }
      );
    }

    const backendResponse = await fetch(`${BACKEND_URL}/account/delete`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-faust-frontend-secret": FRONTEND_SHARED_SECRET,
      },
      body: JSON.stringify({ demo_user_id: username }),
    });

    const data = await backendResponse.json().catch(() => null);

    if (!backendResponse.ok || !data?.ok) {
      return NextResponse.json(
        {
          ok: false,
          message:
            data?.detail || data?.message || "Could not delete your account.",
        },
        { status: backendResponse.status || 500 }
      );
    }

    const response = NextResponse.json({
      ok: true,
      deleted_username: data.deleted_username,
      drive_cleanup: data.drive_cleanup,
    });

    response.cookies.set("demo_username", "", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 0,
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message:
          error instanceof Error
            ? error.message
            : "Could not delete your account.",
      },
      { status: 500 }
    );
  }
}
