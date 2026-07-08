import { OAuthProvider } from "node-appwrite";
import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/appwrite/server";

/**
 * GET /api/auth/oauth/google
 *
 * Initiates the Google OAuth flow. Generates a short-lived OAuth token via
 * Appwrite and redirects the browser to Google's consent screen.
 *
 * Uses object-params calling style per the Appwrite SDK skill guidelines.
 */
export async function GET(request: Request) {
  const origin = new URL(request.url).origin;

  const { account } = createAdminClient();

  const redirectUrl = await account.createOAuth2Token({
    provider: OAuthProvider.Google,
    success: `${origin}/api/auth/oauth/callback`,
    failure: `${origin}/login?error=oauth_failed`,
  });

  redirect(redirectUrl);
}
