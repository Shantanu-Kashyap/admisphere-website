"use client";

import { Loader2, LogIn } from "lucide-react";
import { useActionState } from "react";
import { signIn } from "@/lib/admin/actions";
import { Button } from "@/components/ui/Button";

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, undefined);
  return (
    <form action={action} className="mt-6 space-y-4">
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-navy-900">Email</span>
        <input name="email" type="email" required autoComplete="username" className="field" />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-navy-900">Password</span>
        <input name="password" type="password" required autoComplete="current-password" className="field" />
      </label>
      {state?.error && (
        <p role="alert" className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {state.error}
        </p>
      )}
      <Button type="submit" variant="navy" className="w-full" disabled={pending}>
        {pending ? <Loader2 className="size-4.5 animate-spin" /> : <LogIn className="size-4.5" />}
        Sign in
      </Button>
    </form>
  );
}
