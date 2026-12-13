"use client";

import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { useState } from "react";
import { faqs } from "@/lib/data/content";
import { cn } from "@/lib/utils";

export function FaqList() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={cn("rounded-2xl border bg-white transition", isOpen ? "border-navy-200 shadow-card" : "border-line")}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-sans font-bold text-navy-950 sm:px-6 sm:py-5"
              >
                <span>
                  <span className="mr-2 text-sea-600">Q{i + 1}.</span>
                  {f.q}
                </span>
                <span className={cn("grid size-8 shrink-0 place-items-center rounded-full transition", isOpen ? "rotate-45 bg-navy-800 text-white" : "bg-navy-50 text-navy-700")}>
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <p className="px-5 pb-5 leading-relaxed text-muted sm:px-6">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
