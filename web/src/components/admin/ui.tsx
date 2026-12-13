import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const leadTypeLabels: Record<string, string> = {
  enquiry: "College enquiry",
  registration: "Registration",
  partner: "Partnership",
  contact: "Contact",
  career: "Job application",
};

export const leadStatusMeta: Record<string, { label: string; className: string }> = {
  new: { label: "New", className: "bg-sky-50 text-sky-700 ring-sky-200" },
  contacted: { label: "Contacted", className: "bg-violet-50 text-violet-700 ring-violet-200" },
  "in-progress": { label: "In progress", className: "bg-gold-50 text-gold-700 ring-gold-200" },
  converted: { label: "Converted", className: "bg-emerald-50 text-emerald-700 ring-emerald-200" },
  closed: { label: "Closed", className: "bg-canvas text-muted ring-line" },
};

export function PageTitle({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-extrabold text-navy-950 sm:text-3xl">{title}</h1>
        {text && <p className="mt-1 text-sm text-muted">{text}</p>}
      </div>
      {action}
    </div>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-2xl border border-line bg-white shadow-card", className)}>{children}</div>;
}

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold whitespace-nowrap ring-1", className)}>{children}</span>;
}

export function AddLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex h-10 items-center gap-2 rounded-full bg-navy-800 px-5 text-sm font-semibold text-white hover:bg-navy-700">
      {children}
    </Link>
  );
}

export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });

export function NotConfigured() {
  return (
    <Card className="p-6 text-sm text-gold-700">
      <code>SUPABASE_SECRET_KEY</code> is missing — add it to the environment and restart the server.
    </Card>
  );
}
