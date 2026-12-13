import { BookOpen, Building2, Layers, MessagesSquare } from "lucide-react";
import { courses } from "@/lib/data/courses";
import { streams } from "@/lib/data/streams";

// Numbers are derived from our own listings — no inflated claims.
const stats = (universityCount: number) => [
  { icon: Building2, value: `${universityCount}+`, label: "Institutions listed" },
  { icon: Layers, value: `${streams.length}`, label: "Study streams" },
  { icon: BookOpen, value: `${courses.length}+`, label: "Programmes covered" },
  { icon: MessagesSquare, value: "Free", label: "First counselling" },
];

export function StatsBar({ universityCount }: { universityCount: number }) {
  return (
    <div className="relative z-10 container-x -mt-16 sm:-mt-20">
      <div className="grid grid-cols-2 overflow-hidden rounded-3xl bg-gradient-to-r from-navy-700 via-navy-600 to-sea-700 shadow-lift lg:grid-cols-4">
        {stats(universityCount).map((s) => (
          <div key={s.label} className="flex flex-col items-center px-4 py-7 text-center text-white not-last:border-white/10 sm:py-9 lg:not-last:border-r">
            <span className="grid size-12 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/15">
              <s.icon className="size-6 text-gold-300" />
            </span>
            <p className="font-display mt-4 text-3xl font-extrabold sm:text-4xl">{s.value}</p>
            <p className="mt-1 text-[0.68rem] font-bold tracking-[0.18em] text-navy-100 uppercase">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
