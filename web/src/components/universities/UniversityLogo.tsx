"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { UniversityMonogram } from "./UniversityMonogram";

/**
 * Official logo on a white tile, or the text crest when there is no logo (or it fails to load).
 * `className` sizes the crest; `logoClassName` sizes the tile, since most logos are wide.
 */
export function UniversityLogo({ name, logo, className, logoClassName }: { name: string; logo?: string; className?: string; logoClassName?: string }) {
  const [failed, setFailed] = useState<string>();
  if (!logo || failed === logo) return <UniversityMonogram name={name} className={className} />;
  return (
    <div className={cn("relative overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-navy-100", logoClassName)}>
      <Image src={logo} alt={`${name} logo`} fill unoptimized onError={() => setFailed(logo)} className="object-contain p-2" />
    </div>
  );
}
