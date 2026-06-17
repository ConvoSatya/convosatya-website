import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.FAUST_BACKEND_URL;
const FRONTEND_SHARED_SECRET = process.env.FAUST_FRONTEND_SHARED_SECRET;

export async function POST(request: NextRequest) {
  try {
    if (!BACKEND_URL || !FRONTEND_SHARED_SECRET) {
      return NextResponse.json(
        { ok: false, message: "Account service is not configured." },
        { status: 500 }
      );
    }

    const cookieStore = await cookies();
    const currentUsername = cookieStore.get("demo_username")?.value;
    if (!currentUsername) {
      return NextResponse.json(
        { ok: false, message: "Not authenticated." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const firstName = String(body.first_name || "").trim();
    const lastName = String(body.last_name || "").trim();
    const newUsername = body.username ? String(body.username).trim() : undefined;

    if (!firstName || !lastName) {
      return NextResponse.json(
        { ok: false, message: "First and last name are required." },
        { status: 400 }
      );
    }

    const backendResponse = await fetch(`${BACKEND_URL}/account/update`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-faust-frontend-secret": FRONTEND_SHARED_SECRET,
      },
      body: JSON.stringify({
        current_username: currentUsername,
        first_name: firstName,
        last_name: lastName,
        new_username: newUsername,
      }),
    });

    const data = await backendResponse.json();
    if (!backendResponse.ok || !data.username) {
      return NextResponse.json(
        {
          ok: false,
          message: data?.detail || data?.message || "Could not update your account.",
        },
        { status: backendResponse.status || 400 }
      );
    }

    const response = NextResponse.json({
      ok: true,
      account: data.account,
      username: data.username,
    });
    // Username may have changed -> keep the session cookie canonical.
    response.cookies.set("demo_username", data.username, {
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
        message: error instanceof Error ? error.message : "Account update failed.",
      },
      { status: 500 }
    );
  }
}
