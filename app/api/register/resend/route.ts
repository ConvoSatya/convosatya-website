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
    if (!pendingId) {
      return NextResponse.json(
        { ok: false, message: "Missing pending registration." },
        { status: 400 }
      );
    }

    const backendResponse = await fetch(`${BACKEND_URL}/auth/register/resend`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-faust-frontend-secret": FRONTEND_SHARED_SECRET,
      },
      body: JSON.stringify({ pending_id: pendingId }),
    });

    const data = await backendResponse.json();
    if (!backendResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          message:
            data?.detail || data?.message || "Could not resend the code.",
        },
        { status: backendResponse.status }
      );
    }

    return NextResponse.json({ ok: true, email: data.email });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message:
          error instanceof Error
            ? error.message
            : "Could not resend the code.",
      },
      { status: 500 }
    );
  }
}
