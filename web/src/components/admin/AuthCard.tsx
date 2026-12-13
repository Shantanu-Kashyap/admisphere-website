import Image from "next/image";
import type { ReactNode } from "react";
import mark from "@public/brand/admisphere-mark.png";

// Shared frame for the sign-in, forgot-password and reset-password screens.
export function AuthCard({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <div className="bg-hero relative flex min-h-dvh items-center justify-center p-4">
      <div className="bg-grid absolute inset-0" />
      <div className="relative w-full max-w-sm rounded-3xl bg-white p-8 shadow-lift">
        <Image src={mark} alt="Admisphere" className="mx-auto w-24" priority />
        <h1 className="mt-4 text-center text-2xl font-extrabold text-navy-950">{title}</h1>
        <p className="mt-1 text-center text-sm text-muted">{text}</p>
        {children}
      </div>
    </div>
  );
}
