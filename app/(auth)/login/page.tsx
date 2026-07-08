import { redirect } from "next/navigation";
import { createSessionClient } from "@/lib/appwrite/server";

/**
 * Login page — the only entry point into the app.
 *
 * If the user already has a valid session they're redirected straight to /chat.
 * Otherwise they see the "Continue with Google" button.
 */
export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  // Redirect to app if already signed in
  try {
    const { account } = await createSessionClient();
    await account.get();
    redirect("/chat");
  } catch {
    // Not signed in — show the login page
  }

  const { error } = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 px-4">
      <div className="w-full max-w-sm space-y-8">
        {/* Wordmark */}
        <div className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            Fourth July
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Your AI-powered vocabulary companion
          </p>
        </div>

        {/* Error message */}
        {error === "oauth_failed" && (
          <p className="rounded-lg border border-red-800 bg-red-950/50 px-4 py-3 text-center text-sm text-red-400">
            Sign-in failed. Please try again.
          </p>
        )}

        {/* Sign-in button */}
        <a
          id="btn-google-signin"
          href="/api/auth/oauth/google"
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-800 hover:border-zinc-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500"
        >
          {/* Google logo */}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-5 w-5"
          >
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
          Continue with Google
        </a>

        <p className="text-center text-xs text-zinc-600">
          By signing in you agree to our terms and privacy policy.
        </p>
      </div>
    </main>
  );
}
