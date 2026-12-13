"use client";

import Link from "next/link";
import { CheckCircle2, Eye, EyeOff, KeyRound, Loader2, Mail } from "lucide-react";
import { useActionState, useState } from "react";
import { requestPasswordReset, updatePassword } from "@/lib/admin/password-actions";
import { Button } from "@/components/ui/Button";

export function PasswordInput({ name, label, autoComplete }: { name: string; label: string; autoComplete: string }) {
  const [show, setShow] = useState(false);
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-navy-900">{label}</span>
      <span className="relative block">
        <input
          name={name}
          type={show ? "text" : "password"}
          required
          autoComplete={autoComplete}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          className="field pr-11"
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-navy-500 hover:bg-navy-50"
        >
          {show ? <EyeOff className="size-4.5" /> : <Eye className="size-4.5" />}
        </button>
      </span>
    </label>
  );
}

function Alert({ children, tone }: { children: React.ReactNode; tone: "error" | "ok" }) {
  return (
    <p role="alert" className={tone === "error" ? "rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700" : "rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-800"}>
      {children}
    </p>
  );
}

export function ForgotPasswordForm({ expired }: { expired?: boolean }) {
  const [state, action, pending] = useActionState(requestPasswordReset, undefined);
  if (state?.ok) {
    return (
      <div className="mt-6 space-y-4 text-center">
        <CheckCircle2 className="mx-auto size-10 text-emerald-600" />
        <p className="text-sm text-navy-800">
          If that email is on the admin list, a reset link is on its way. Check the inbox and the Spam folder. The link works once, for 1 hour.
        </p>
        <Link href="/admin/login" className="inline-block text-sm font-semibold text-sea-700 hover:underline">
          Back to sign in
        </Link>
      </div>
    );
  }
  return (
    <form action={action} className="mt-6 space-y-4">
      {expired && <Alert tone="error">That reset link has expired or was already used. Request a new one below.</Alert>}
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-navy-900">Admin email</span>
        <input name="email" type="email" required autoComplete="username" autoCapitalize="none" autoCorrect="off" spellCheck={false} className="field" />
      </label>
      {state?.error && <Alert tone="error">{state.error}</Alert>}
      <Button type="submit" variant="navy" className="w-full" disabled={pending}>
        {pending ? <Loader2 className="size-4.5 animate-spin" /> : <Mail className="size-4.5" />}
        Send reset link
      </Button>
      <Link href="/admin/login" className="block text-center text-sm font-semibold text-sea-700 hover:underline">
        Back to sign in
      </Link>
    </form>
  );
}

export function NewPasswordForm({ doneHref = "/admin", doneLabel = "Go to the dashboard" }: { doneHref?: string; doneLabel?: string }) {
  const [state, action, pending] = useActionState(updatePassword, undefined);
  if (state?.ok) {
    return (
      <div className="mt-6 space-y-4 text-center">
        <CheckCircle2 className="mx-auto size-10 text-emerald-600" />
        <p className="text-sm text-navy-800">Password updated. Use the new password next time you sign in.</p>
        <Link href={doneHref} className="inline-block text-sm font-semibold text-sea-700 hover:underline">
          {doneLabel}
        </Link>
      </div>
    );
  }
  return (
    <form action={action} className="mt-6 space-y-4">
      <PasswordInput name="password" label="New password (at least 8 characters)" autoComplete="new-password" />
      <PasswordInput name="confirm" label="Type it again" autoComplete="new-password" />
      {state?.error && <Alert tone="error">{state.error}</Alert>}
      <Button type="submit" variant="navy" className="w-full" disabled={pending}>
        {pending ? <Loader2 className="size-4.5 animate-spin" /> : <KeyRound className="size-4.5" />}
        Save new password
      </Button>
    </form>
  );
}
