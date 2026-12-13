import type { Metadata } from "next";
import Image from "next/image";
import { hasSupabase } from "@/lib/supabase/clients";
import { LoginForm } from "@/components/admin/LoginForm";
import mark from "@public/brand/admisphere-mark.png";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="bg-hero relative flex min-h-dvh items-center justify-center p-4">
      <div className="bg-grid absolute inset-0" />
      <div className="relative w-full max-w-sm rounded-3xl bg-white p-8 shadow-lift">
        <Image src={mark} alt="Admisphere" className="mx-auto w-24" priority />
        <h1 className="mt-4 text-center text-2xl font-extrabold text-navy-950">Admin Panel</h1>
        <p className="mt-1 text-center text-sm text-muted">Sign in to manage leads and listings.</p>
        {hasSupabase ? (
          <LoginForm />
        ) : (
          <p className="mt-6 rounded-xl bg-gold-50 p-4 text-sm text-gold-700">
            Supabase isn&apos;t configured yet. Add the keys to <code>.env.local</code> and restart the server.
          </p>
        )}
      </div>
    </div>
  );
}
