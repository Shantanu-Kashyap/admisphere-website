import { cn, initials } from "@/lib/utils";

// Text crest used in place of official logos (which need the institution's permission).
export function UniversityMonogram({ name, className }: { name: string; className?: string }) {
  const text = initials(name);
  // Longer acronyms (MAHE, NMIMS) shrink so they stay inside the crest.
  const scale = text.length >= 5 ? "0.6em" : text.length === 4 ? "0.74em" : "1em";
  return (
    <div
      className={cn(
        "grid place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-white to-navy-50 font-display font-extrabold text-navy-800 shadow-card ring-1 ring-navy-100",
        className,
      )}
    >
      <span style={{ fontSize: scale }} className="leading-none tracking-tight">
        {text}
      </span>
    </div>
  );
}
