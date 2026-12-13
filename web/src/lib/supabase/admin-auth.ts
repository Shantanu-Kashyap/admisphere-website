import "server-only";
import { redirect } from "next/navigation";
import { authClient, hasSupabase } from "./clients";

const allowed = (process.env.ADMIN_EMAILS ?? "")
  .split(",")
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

export const isAdminEmail = (email?: string | null) => !!email && allowed.includes(email.toLowerCase());

/** Returns the logged-in admin, or null. Only emails in ADMIN_EMAILS count as admins. */
export async function getAdmin() {
  if (!hasSupabase) return null;
  const supabase = await authClient();
  const { data } = await supabase.auth.getUser();
  return data.user && isAdminEmail(data.user.email) ? { id: data.user.id, email: data.user.email! } : null;
}

/** Guard for admin pages and server actions. */
export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
