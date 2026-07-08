import { NextRequest, NextResponse } from "next/server";
import { createSessionClient } from "@/lib/appwrite/server";
import { SESSION_COOKIE } from "@/lib/appwrite/config";

/**
 * POST /api/auth/logout
 *
 * Deletes the current Appwrite session and clears the session cookie.
 * Call this from a sign-out button using a <form action="..." method="POST">.
 *
 * Cookie is deleted on the NextResponse directly (same reason as the callback
 * handler — cookies() from next/headers won't attach to a redirect response).
 */
export async function POST(request: NextRequest) {
  try {
    const { account } = await createSessionClient();
    await account.deleteSession("current");
  } catch {
    // Session may already be invalid — still clear the cookie
  }

  const response = NextResponse.redirect(new URL("/login", request.url), {
    status: 303,
  });

  response.cookies.delete(SESSION_COOKIE);

  return response;
}
