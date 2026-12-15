"use client";

import { Send } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { useEnquiry } from "@/components/forms/EnquiryProvider";

type Uni = { name: string; shortName: string; city: string; state: string; logo?: string };

export function EnquireButton({
  university,
  course,
  children = "Enquire Now",
  variant = "gold",
  size = "md",
  className,
}: {
  university?: Uni;
  course?: string;
  children?: ReactNode;
  variant?: "gold" | "navy" | "outline" | "white" | "glass";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const openEnquiry = useEnquiry();
  return (
    <Button variant={variant} size={size} className={className} onClick={() => openEnquiry({ university, course })}>
      <Send className="size-4" /> {children}
    </Button>
  );
}
