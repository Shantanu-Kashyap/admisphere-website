import type { Metadata } from "next";
import { hasSupabase } from "@/lib/supabase/clients";
import { LoginForm } from "@/components/admin/LoginForm";
import { AuthCard } from "@/components/admin/AuthCard";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <AuthCard title="Admin Panel" text="Sign in to manage leads and listings.">
      {hasSupabase ? (
        <LoginForm />
      ) : (
        <p className="mt-6 rounded-xl bg-gold-50 p-4 text-sm text-gold-700">
          Supabase isn&apos;t configured yet. Add the keys to <code>.env.local</code> and restart the server.
        </p>
      )}
    </AuthCard>
  );
}
