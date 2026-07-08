import { redirect } from "next/navigation";
import { createSessionClient } from "@/lib/appwrite/server";

/**
 * Root page — immediately redirects based on auth state.
 * Signed-in users go to /chat; everyone else goes to /login.
 */
export default async function RootPage() {
  try {
    const { account } = await createSessionClient();
    await account.get();
    redirect("/chat");
  } catch {
    redirect("/login");
  }
}
