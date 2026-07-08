import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/appwrite/server";
import { SESSION_COOKIE } from "@/lib/appwrite/config";

/**
 * GET /api/auth/oauth/callback
 *
 * Appwrite redirects here after Google login is approved. This handler:
 * 1. Exchanges the short-lived userId + secret for a real Appwrite session
 * 2. Sets a secure httpOnly session cookie on the redirect response
 * 3. Redirects the user into the app
 *
 * Note: In a Route Handler, cookies must be set directly on the NextResponse
 * object (response.cookies.set), not via cookies() from next/headers.
 * cookies() from next/headers works in Server Actions but the Set-Cookie
 * header won't attach to a NextResponse.redirect() returned from a handler.
 */
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const userId = searchParams.get("userId");
  const secret = searchParams.get("secret");

  if (!userId || !secret) {
    return NextResponse.redirect(new URL("/login?error=oauth_failed", request.url));
  }

  const { account } = createAdminClient();

  try {
    const session = await account.createSession({ userId, secret });

    const response = NextResponse.redirect(new URL("/chat", request.url));

    response.cookies.set(SESSION_COOKIE, session.secret, {
      httpOnly: true,
      // Secure only when served over HTTPS — avoids silent cookie drops on HTTP localhost.
      secure: request.url.startsWith("https://"),
      sameSite: "strict",
      expires: new Date(session.expire),
      path: "/",
    });

    return response;
  } catch {
    return NextResponse.redirect(new URL("/login?error=oauth_failed", request.url));
  }
}
