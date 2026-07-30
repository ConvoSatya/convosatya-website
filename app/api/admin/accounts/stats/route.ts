import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const BACKEND_URL =
  process.env.FAUST_BACKEND_URL;

const ADMIN_API_KEY =
  process.env.FAUST_ADMIN_API_KEY;

export async function GET() {
  try {
    const cookieStore = await cookies();

    const isAdmin = Boolean(
      cookieStore.get("admin_session")?.value
    );

    if (!isAdmin) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Not authenticated as admin.",
        },
        {
          status: 401,
          headers: {
            "Cache-Control": "no-store",
          },
        }
      );
    }

    if (!BACKEND_URL || !ADMIN_API_KEY) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Admin backend is not configured.",
        },
        {
          status: 500,
          headers: {
            "Cache-Control": "no-store",
          },
        }
      );
    }

    const backendResponse = await fetch(
      `${BACKEND_URL}/admin/accounts/stats`,
      {
        headers: {
          "x-faust-admin-key":
            ADMIN_API_KEY,
        },
        cache: "no-store",
      }
    );

    const data =
      await backendResponse.json();

    return NextResponse.json(data, {
      status: backendResponse.status,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message:
          error instanceof Error
            ? error.message
            : "Failed to load admin statistics.",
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