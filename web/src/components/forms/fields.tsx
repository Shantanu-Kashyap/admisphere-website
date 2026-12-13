"use client";

import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import type { FieldError } from "react-hook-form";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button, buttonClasses } from "@/components/ui/Button";

export function Field({
  label,
  required,
  error,
  children,
  className,
  hint,
}: {
  label: string;
  required?: boolean;
  error?: FieldError | { message?: string };
  children: ReactNode;
  className?: string;
  hint?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-[0.82rem] font-semibold text-navy-900">
        {label}
        {required && <span className="ml-0.5 text-rose-500">*</span>}
      </span>
      {children}
      {error?.message ? (
        <span role="alert" className="mt-1.5 block text-xs font-medium text-rose-600">
          {error.message}
        </span>
      ) : (
        hint && <span className="mt-1.5 block text-xs text-muted">{hint}</span>
      )}
    </label>
  );
}

export function Select({ options, placeholder, ...props }: { options: readonly string[]; placeholder: string } & ComponentProps<"select">) {
  return (
    <select className="field" {...props}>
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

// Hidden from people, tempting for bots — submissions that fill it are dropped server-side.
export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Leave this empty
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function SubmitButton({ pending, children }: { pending: boolean; children: ReactNode }) {
  return (
    <Button type="submit" variant="gold" size="lg" disabled={pending} className="w-full sm:w-auto">
      {pending ? <Loader2 className="size-5 animate-spin" /> : <Send className="size-4.5" />}
      {pending ? "Submitting…" : children}
    </Button>
  );
}

export function FormError({ message }: { message?: string | null }) {
  if (!message) return null;
  return (
    <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
      {message}
    </p>
  );
}

export function FormSuccess({
  title = "Thank you! We've received your details.",
  text = "Our counsellor will reach out to you shortly. For a faster response, message us on WhatsApp.",
  onReset,
  resetLabel = "Submit another response",
}: {
  title?: string;
  text?: string;
  onReset?: () => void;
  resetLabel?: string;
}) {
  return (
    <div className="flex flex-col items-center py-6 text-center">
      <div className="grid size-16 place-items-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/60">
        <CheckCircle2 className="size-9" />
      </div>
      <h3 className="mt-5 text-2xl font-extrabold text-navy-950">{title}</h3>
      <p className="mt-2 max-w-md text-muted">{text}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={buttonClasses("navy", "md")}>
          <MessageCircle className="size-4.5" /> Chat on WhatsApp
        </a>
        {onReset && (
          <Button type="button" variant="outline" onClick={onReset}>
            {resetLabel}
          </Button>
        )}
      </div>
    </div>
  );
}
