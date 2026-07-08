import { redirect } from "next/navigation";
import { createSessionClient } from "@/lib/appwrite/server";

/**
 * Auth-guard layout for all protected app routes (chat, review, etc.).
 *
 * Reads the session cookie on every request. If the user is not signed in
 * they're sent to /login. Otherwise their children render normally.
 *
 * The current user object is not passed down through props here — each
 * child page that needs user data calls createSessionClient() independently,
 * since Next.js de-dupes the cookie read within a single request.
 */
export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  try {
    const { account } = await createSessionClient();
    await account.get();
  } catch {
    redirect("/login");
  }

  return <>{children}</>;
}
