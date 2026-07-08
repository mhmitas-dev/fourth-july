/**
 * Typed constants derived from environment variables.
 * Import from here instead of reading process.env directly throughout the codebase.
 */

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const APPWRITE_ENDPOINT = requireEnv("NEXT_PUBLIC_APPWRITE_ENDPOINT");
export const APPWRITE_PROJECT_ID = requireEnv(
  "NEXT_PUBLIC_APPWRITE_PROJECT_ID"
);
export const APPWRITE_API_KEY = requireEnv("APPWRITE_API_KEY");

/** Cookie name Appwrite expects for SSR sessions */
export const SESSION_COOKIE = `a_session_${APPWRITE_PROJECT_ID}`;
