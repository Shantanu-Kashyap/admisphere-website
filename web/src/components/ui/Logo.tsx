import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import mark from "@public/brand/admisphere-mark.png";
import wordmark from "@public/brand/admisphere-wordmark.png";
import wordmarkDark from "@public/brand/admisphere-wordmark-dark.png";

export function Logo({ dark, className }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="Admisphere Education Advisory — home" className={cn("group flex shrink-0 items-center gap-2", className)}>
      <Image src={mark} alt="" priority className="h-10 w-auto transition-transform duration-300 group-hover:scale-105 sm:h-11" />
      <Image src={dark ? wordmarkDark : wordmark} alt="" priority className="h-8 w-auto sm:h-9" />
    </Link>
  );
}
