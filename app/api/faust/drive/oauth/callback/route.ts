import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.FAUST_BACKEND_URL;
const FRONTEND_SHARED_SECRET = process.env.FAUST_FRONTEND_SHARED_SECRET;
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export async function GET(request: NextRequest) {
  try {
    if (!BACKEND_URL || !FRONTEND_SHARED_SECRET) {
      return NextResponse.redirect(
        new URL("/faust-demo?drive_error=backend_not_configured", SITE_URL)
      );
    }

    const searchParams = request.nextUrl.searchParams;
    const code = searchParams.get("code");
    const state = searchParams.get("state");
    const error = searchParams.get("error");

    if (error) {
      return NextResponse.redirect(
        new URL(`/faust-demo?drive_error=${encodeURIComponent(error)}`, SITE_URL)
      );
    }

    if (!code || !state) {
      return NextResponse.redirect(
        new URL("/faust-demo?drive_error=missing_code_or_state", SITE_URL)
      );
    }

    const backendResponse = await fetch(`${BACKEND_URL}/drive/oauth/callback`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-faust-frontend-secret": FRONTEND_SHARED_SECRET,
      },
      body: JSON.stringify({
        code,
        state,
      }),
    });

    if (!backendResponse.ok) {
      return NextResponse.redirect(
        new URL("/faust-demo?drive_error=callback_failed", SITE_URL)
      );
    }

    const cookieStore = await cookies();
    const driveReturn = cookieStore.get("drive_return")?.value;
    const dest = driveReturn && driveReturn.startsWith("/") ? driveReturn : "/faust-demo";
    const successResponse = NextResponse.redirect(
      new URL(`${dest}?drive=connected`, SITE_URL)
    );
    if (driveReturn) {
      successResponse.cookies.set("drive_return", "", { path: "/", maxAge: 0 });
    }
    return successResponse;
  } catch {
    return NextResponse.redirect(
      new URL("/faust-demo?drive_error=callback_exception", SITE_URL)
    );
  }
}