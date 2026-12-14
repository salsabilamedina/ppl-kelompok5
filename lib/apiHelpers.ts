import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import type { AdminSessionData } from "@/lib/session";

const HTTP_UNAUTHORIZED = 401;
const DECIMAL_RADIX = 10;

export type RequireAdminResult =
  | { session: AdminSessionData; errorResponse: null }
  | { session: null; errorResponse: NextResponse };

/** Ensures the request has a valid admin session or returns a 401 JSON response. */
export async function requireAdmin(): Promise<RequireAdminResult> {
  const session = await getAdminSession();
  if (!session) {
    return {
      session: null,
      errorResponse: NextResponse.json({ error: "Unauthorized" }, { status: HTTP_UNAUTHORIZED }),
    };
  }
  return { session, errorResponse: null };
}

/** Parses the `id` query parameter as a base-10 integer, defaulting to 0 when absent. */
export function parseIdParam(searchParams: URLSearchParams): number {
  return parseInt(searchParams.get("id") || "0", DECIMAL_RADIX);
}

/** Formats layanan mutation errors while preserving duplicate-slug user messages. */
export function toErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error) {
    if (error.message.includes("layanan_slug_key")) {
      return "Slug URL sudah digunakan oleh layanan lain. Silakan ubah slug URL.";
    }
    return error.message;
  }
  return fallback;
}
