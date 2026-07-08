/**
 * Server-side Appwrite clients for use in Route Handlers and Server Components.
 *
 * Two clients are needed for SSR auth (see Appwrite docs):
 *
 * - Admin client: backed by the API key. Used to create/delete sessions and
 *   perform privileged operations. Never passes the user's session; always
 *   acts as the server.
 *
 * - Session client: backed by the user's session cookie. Acts on behalf of
 *   the currently signed-in user. Create a new instance per request — never
 *   share across requests.
 */

import { Account, Client } from "node-appwrite";
import { cookies } from "next/headers";
import {
  APPWRITE_API_KEY,
  APPWRITE_ENDPOINT,
  APPWRITE_PROJECT_ID,
  SESSION_COOKIE,
} from "./config";

/**
 * Creates an admin client that uses the server API key.
 * Safe to reuse across requests (no user-specific state).
 */
export function createAdminClient() {
  const client = new Client()
    .setEndpoint(APPWRITE_ENDPOINT)
    .setProject(APPWRITE_PROJECT_ID)
    .setKey(APPWRITE_API_KEY);

  return {
    account: new Account(client),
  };
}

/**
 * Creates a session client scoped to the current user's session cookie.
 * Must be called per-request. Throws if no valid session cookie is present.
 */
export async function createSessionClient() {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE);

  if (!session?.value) {
    throw new Error("No active session");
  }

  const client = new Client()
    .setEndpoint(APPWRITE_ENDPOINT)
    .setProject(APPWRITE_PROJECT_ID)
    .setSession(session.value);

  return {
    account: new Account(client),
  };
}
