import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const BACKEND_URL = process.env.FAUST_BACKEND_URL;
const FRONTEND_SHARED_SECRET = process.env.FAUST_FRONTEND_SHARED_SECRET;

export async function POST() {
  try {
    if (!BACKEND_URL || !FRONTEND_SHARED_SECRET) {
      return NextResponse.json(
        { ok: false, message: "Drive service is not configured." },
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

    const backendResponse = await fetch(`${BACKEND_URL}/drive/disconnect`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-faust-frontend-secret": FRONTEND_SHARED_SECRET,
      },
      body: JSON.stringify({ demo_user_id: username }),
    });

    const data = await backendResponse.json();
    if (!backendResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          message:
            data?.detail || data?.message || "Could not disconnect Drive.",
        },
        { status: backendResponse.status }
      );
    }

    return NextResponse.json({ ok: true, drive: data.drive });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message:
          error instanceof Error
            ? error.message
            : "Could not disconnect Drive.",
      },
      { status: 500 }
    );
  }
}
