import { cookies } from "next/headers";

const BACKEND_URL = process.env.FAUST_BACKEND_URL;
const ADMIN_API_KEY = process.env.FAUST_ADMIN_API_KEY;
const FRONTEND_SHARED_SECRET = process.env.FAUST_FRONTEND_SHARED_SECRET;

export type Account = {
  username: string;
  display_name?: string | null;
  email?: string | null;
  active?: boolean;
  faust_access?: boolean;
  [key: string]: unknown;
};

/**
 * The logged-in global username, or null. This is the single session cookie
 * used across the site (login, register, faust-demo, osm).
 */
export async function getSessionUsername(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get("demo_username")?.value || null;
}

/**
 * Look up a global account (including the faust_access entitlement) from the
 * Faust backend. Returns null if not configured or not found.
 */
export async function getAccount(username: string): Promise<Account | null> {
  if (!BACKEND_URL || !ADMIN_API_KEY) {
    return null;
  }

  try {
    const response = await fetch(`${BACKEND_URL}/admin/accounts`, {
      method: "GET",
      headers: {
        "x-faust-admin-key": ADMIN_API_KEY,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    const account = (data?.accounts || []).find(
      (item: { username: string }) => item.username === username
    );

    return account || null;
  } catch {
    return null;
  }
}


export type DriveStatus = {
  connected: boolean;
  folder_name?: string | null;
  google_account_email?: string | null;
  [key: string]: unknown;
};

/**
 * Whether the user has connected Google Drive (where OSM stores their data).
 * Returns null if the backend is not configured or the call fails.
 */
export async function getDriveStatus(
  username: string
): Promise<DriveStatus | null> {
  if (!BACKEND_URL || !FRONTEND_SHARED_SECRET) {
    return null;
  }
  try {
    const response = await fetch(`${BACKEND_URL}/drive/status`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-faust-frontend-secret": FRONTEND_SHARED_SECRET,
      },
      body: JSON.stringify({ demo_user_id: username }),
      cache: "no-store",
    });
    if (!response.ok) {
      return null;
    }
    const data = await response.json();
    return (data?.drive as DriveStatus) ?? null;
  } catch {
    return null;
  }
}
