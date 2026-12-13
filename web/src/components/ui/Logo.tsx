import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import mark from "../../../public/brand/admisphere-mark.png";

export function Logo({ dark, className }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="Admisphere — home" className={cn("group flex items-center gap-2.5", className)}>
      <Image src={mark} alt="" priority className="h-10 w-auto transition-transform duration-300 group-hover:scale-105 sm:h-11" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.45rem] font-extrabold tracking-tight sm:text-[1.6rem]",
            dark ? "text-white" : "text-navy-800",
          )}
        >
          Ad<span className={dark ? "text-gold-300" : "text-sea-600"}>misphere</span>
        </span>
        <span className={cn("mt-1 text-[0.56rem] font-bold tracking-[0.24em]", dark ? "text-navy-200" : "text-navy-500")}>
          EDUCATION ADVISORY
        </span>
      </span>
    </Link>
  );
}
