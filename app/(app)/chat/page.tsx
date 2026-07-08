import { createSessionClient } from "@/lib/appwrite/server";

/**
 * Main chat page — placeholder until Phase 2.
 *
 * Protected by the (app) layout auth guard.
 * Displays the current user's name to confirm auth is working end-to-end.
 */
export default async function ChatPage() {
  const { account } = await createSessionClient();
  const user = await account.get();

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950">
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-semibold text-white">
          Welcome, {user.name || user.email} 👋
        </h1>
        <p className="text-zinc-400">
          Chat interface coming in Phase 2.
        </p>
        <form action="/api/auth/logout" method="POST">
          <button
            id="btn-logout"
            type="submit"
            className="mt-4 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-zinc-300 hover:bg-zinc-800 transition-colors"
          >
            Sign out
          </button>
        </form>
      </div>
    </main>
  );
}
