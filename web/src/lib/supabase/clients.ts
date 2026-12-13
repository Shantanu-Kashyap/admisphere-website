import "server-only";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const secretKey = process.env.SUPABASE_SECRET_KEY;

/** True once the Supabase env vars are filled in. Until then the site runs on the bundled seed data. */
export const hasSupabase = Boolean(url && publishableKey);
export const hasSupabaseAdmin = Boolean(url && secretKey);

const noSession = { auth: { persistSession: false, autoRefreshToken: false } };

/** Read-only public client — RLS only exposes published rows. Safe inside `use cache`. */
export function publicDb() {
  if (!url || !publishableKey) throw new Error("Supabase public env vars missing");
  return createClient(url, publishableKey, noSession);
}

/** Privileged client (bypasses RLS). Server-only: leads, CV storage and admin writes. */
export function adminDb() {
  if (!url || !secretKey) throw new Error("SUPABASE_SECRET_KEY missing");
  return createClient(url, secretKey, noSession);
}

/** Cookie-bound client used only for the admin login session. */
export async function authClient() {
  if (!url || !publishableKey) throw new Error("Supabase public env vars missing");
  const store = await cookies();
  return createServerClient(url, publishableKey, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Called from a Server Component — the proxy refreshes the session instead.
        }
      },
    },
  });
}
