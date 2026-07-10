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
    const email = String(body.email || "").trim();
    const firstName = body.first_name ? String(body.first_name).trim() : undefined;
    const lastName = body.last_name ? String(body.last_name).trim() : undefined;
    const dateOfBirth = body.date_of_birth
      ? String(body.date_of_birth).trim()
      : undefined;
    const acceptedTerms = Boolean(body.accepted_terms);
    const wishlistFaust = Boolean(body.wishlist_faust);

    if (!username || !password || !email) {
      return NextResponse.json(
        { ok: false, message: "Username, email, and password are required." },
        { status: 400 }
      );
    }
    if (password.length < 8) {
      return NextResponse.json(
        { ok: false, message: "Password must be at least 8 characters." },
        { status: 400 }
      );
    }

    const backendResponse = await fetch(`${BACKEND_URL}/auth/register/start`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-faust-frontend-secret": FRONTEND_SHARED_SECRET,
      },
      body: JSON.stringify({
        username,
        password,
        email,
        first_name: firstName,
        last_name: lastName,
        date_of_birth: dateOfBirth,
        accepted_terms: acceptedTerms,
        wishlist_faust: wishlistFaust,
      }),
    });

    const data = await backendResponse.json();
    if (!backendResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          message:
            data?.detail || data?.message || "Could not start registration.",
        },
        { status: backendResponse.status }
      );
    }

    return NextResponse.json({
      ok: true,
      pending_id: data.pending_id,
      email: data.email,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message:
          error instanceof Error
            ? error.message
            : "Could not start registration.",
      },
      { status: 500 }
    );
  }
}
