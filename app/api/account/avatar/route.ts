import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.FAUST_BACKEND_URL;
const FRONTEND_SHARED_SECRET = process.env.FAUST_FRONTEND_SHARED_SECRET;

async function currentUser() {
  const cookieStore = await cookies();
  return cookieStore.get("demo_username")?.value || null;
}

export async function POST(request: NextRequest) {
  try {
    if (!BACKEND_URL || !FRONTEND_SHARED_SECRET) {
      return NextResponse.json(
        { ok: false, message: "Avatar service is not configured." },
        { status: 500 }
      );
    }
    const username = await currentUser();
    if (!username) {
      return NextResponse.json(
        { ok: false, message: "You are not signed in." },
        { status: 401 }
      );
    }

    const inForm = await request.formData();
    const file = inForm.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json(
        { ok: false, message: "No image was provided." },
        { status: 400 }
      );
    }

    const outForm = new FormData();
    outForm.append("demo_user_id", username);
    outForm.append("file", file, file.name || "avatar");

    const backendResponse = await fetch(`${BACKEND_URL}/account/avatar`, {
      method: "POST",
      headers: { "x-faust-frontend-secret": FRONTEND_SHARED_SECRET },
      body: outForm,
    });
    const data = await backendResponse.json();
    if (!backendResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          message: data?.detail || data?.message || "Could not upload the image.",
        },
        { status: backendResponse.status }
      );
    }
    return NextResponse.json({
      ok: true,
      avatar_url: data.avatar_url,
      avatar_source: data.avatar_source,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message:
          error instanceof Error ? error.message : "Could not upload the image.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    if (!BACKEND_URL || !FRONTEND_SHARED_SECRET) {
      return NextResponse.json(
        { ok: false, message: "Avatar service is not configured." },
        { status: 500 }
      );
    }
    const username = await currentUser();
    if (!username) {
      return NextResponse.json(
        { ok: false, message: "You are not signed in." },
        { status: 401 }
      );
    }
    const backendResponse = await fetch(`${BACKEND_URL}/account/avatar/delete`, {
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
          message: data?.detail || data?.message || "Could not remove the image.",
        },
        { status: backendResponse.status }
      );
    }
    return NextResponse.json({ ok: true, avatar_url: null, avatar_source: "none" });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message:
          error instanceof Error ? error.message : "Could not remove the image.",
      },
      { status: 500 }
    );
  }
}
