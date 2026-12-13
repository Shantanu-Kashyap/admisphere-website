"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, Building2, ExternalLink, FileText, Inbox, KeyRound, LayoutDashboard, LogOut } from "lucide-react";
import { signOut } from "@/lib/admin/actions";
import { cn } from "@/lib/utils";
import mark from "@public/brand/admisphere-mark.png";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/leads", label: "Leads", icon: Inbox },
  { href: "/admin/universities", label: "Universities", icon: Building2 },
  { href: "/admin/jobs", label: "Jobs", icon: Briefcase },
  { href: "/admin/exams", label: "Exams", icon: FileText },
  { href: "/admin/account", label: "Change password", icon: KeyRound },
];

export function AdminSidebar({ email }: { email: string }) {
  const pathname = usePathname();
  const active = (href: string) => (href === "/admin" ? pathname === href : pathname.startsWith(href));

  return (
    <aside className="sticky top-0 z-30 border-b border-line bg-navy-950 text-navy-100 lg:h-dvh lg:border-r lg:border-b-0">
      <div className="flex items-center gap-3 px-4 py-4 lg:px-5 lg:py-6">
        <Image src={mark} alt="" className="w-12" />
        <div className="leading-tight">
          <p className="font-display text-lg font-extrabold text-white">Admisphere</p>
          <p className="text-[0.65rem] font-bold tracking-[0.2em] text-gold-300">ADMIN PANEL</p>
        </div>
      </div>
      <nav className="no-scrollbar flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:px-3 lg:pb-0">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={cn(
              "flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition",
              active(l.href) ? "bg-white/10 text-white" : "text-navy-200 hover:bg-white/5 hover:text-white",
            )}
          >
            <l.icon className="size-4.5" /> {l.label}
          </Link>
        ))}
        <form action={signOut} className="lg:hidden">
          <button type="submit" className="flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-navy-200 hover:bg-white/5">
            <LogOut className="size-4.5" /> Sign out
          </button>
        </form>
      </nav>
      <div className="hidden px-3 lg:absolute lg:inset-x-0 lg:bottom-0 lg:block lg:pb-5">
        <a href="/" target="_blank" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-navy-200 hover:bg-white/5 hover:text-white">
          <ExternalLink className="size-4.5" /> View website
        </a>
        <p className="mt-3 truncate px-3 text-xs text-navy-300">{email}</p>
        <form action={signOut}>
          <button type="submit" className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-navy-200 hover:bg-white/5 hover:text-white">
            <LogOut className="size-4.5" /> Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
