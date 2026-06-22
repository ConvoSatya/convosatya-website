import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.FAUST_BACKEND_URL;
const FRONTEND_SHARED_SECRET = process.env.FAUST_FRONTEND_SHARED_SECRET;

// Catch-all proxy: /api/osm/<path> -> ${FAUST_BACKEND_URL}/osm/<path>, injecting
// the logged-in user (x-osm-user) and the shared secret so the ported OSM
// backend can scope the request to that user's Drive-backed database.
async function handle(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  if (!BACKEND_URL || !FRONTEND_SHARED_SECRET) {
    return NextResponse.json(
      { ok: false, message: "OSM backend is not configured." },
      { status: 500 }
    );
  }

  const cookieStore = await cookies();
  const username = cookieStore.get("demo_username")?.value;
  if (!username) {
    return NextResponse.json(
      { ok: false, message: "Not authenticated." },
      { status: 401 }
    );
  }

  const { path } = await context.params;
  const subPath = (path || []).map(encodeURIComponent).join("/");
  const search = request.nextUrl.search || "";
  const target = `${BACKEND_URL}/osm/${subPath}${search}`;

  const headers: Record<string, string> = {
    "x-faust-frontend-secret": FRONTEND_SHARED_SECRET,
    "x-osm-user": username,
  };
  const contentType = request.headers.get("content-type");
  if (contentType) headers["content-type"] = contentType;

  const method = request.method;
  const init: RequestInit = { method, headers, cache: "no-store" };
  if (method !== "GET" && method !== "HEAD") {
    init.body = await request.arrayBuffer();
  }

  let backendResponse: Response;
  try {
    backendResponse = await fetch(target, init);
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message:
          error instanceof Error ? error.message : "OSM backend request failed.",
      },
      { status: 502 }
    );
  }

  const body = await backendResponse.arrayBuffer();
  const respHeaders = new Headers();
  const respType = backendResponse.headers.get("content-type");
  if (respType) respHeaders.set("content-type", respType);
  // Forward the machine-readable failure reason so the client can classify
  // connection health without string-matching the message.
  const reason = backendResponse.headers.get("x-osm-error-reason");
  if (reason) respHeaders.set("x-osm-error-reason", reason);

  return new NextResponse(body, {
    status: backendResponse.status,
    headers: respHeaders,
  });
}

export const GET = handle;
export const POST = handle;
export const PUT = handle;
export const PATCH = handle;
export const DELETE = handle;
// osm proxy: forwards x-osm-error-reason for connection-health classification
