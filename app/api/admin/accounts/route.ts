import { cookies } from "next/headers";
import {
  NextRequest,
  NextResponse,
} from "next/server";

const BACKEND_URL =
  process.env.FAUST_BACKEND_URL;

const ADMIN_API_KEY =
  process.env.FAUST_ADMIN_API_KEY;

async function requireAdminSession() {
  const cookieStore = await cookies();

  return Boolean(
    cookieStore.get("admin_session")?.value
  );
}

export async function GET(
  request: NextRequest
) {
  try {
    const isAdmin =
      await requireAdminSession();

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

    const incomingParams =
      request.nextUrl.searchParams;

    const backendParams =
      new URLSearchParams();

    for (const parameterName of [
      "query",
      "filter",
      "limit",
      "cursor",
    ]) {
      const value =
        incomingParams.get(parameterName);

      if (value) {
        backendParams.set(
          parameterName,
          value
        );
      }
    }

    const backendUrl =
      `${BACKEND_URL}/admin/accounts` +
      (
        backendParams.size > 0
          ? `?${backendParams.toString()}`
          : ""
      );

    const backendResponse = await fetch(
      backendUrl,
      {
        method: "GET",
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
            : "Failed to fetch admin accounts.",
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