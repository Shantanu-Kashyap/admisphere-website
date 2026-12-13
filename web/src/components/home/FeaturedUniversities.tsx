"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import type { University } from "@/lib/data/universities";
import { streamById } from "@/lib/data/streams";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Section";
import { UniversityCard } from "@/components/universities/UniversityCard";

const tabs = ["all", "engineering", "management", "medical", "law", "design", "science-arts"] as const;

export function FeaturedUniversities({ featured: featuredUniversities }: { featured: University[] }) {
  const [tab, setTab] = useState<(typeof tabs)[number]>("all");
  const list = (tab === "all" ? featuredUniversities : featuredUniversities.filter((u) => u.streams.includes(tab))).slice(0, 8);

  return (
    <section className="bg-canvas py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Handpicked institutions"
          title="Explore Top"
          accent="Universities"
          text="Institutions known for academic excellence and career outcomes. Hover a card for quick facts, or enquire in one click."
        />
        <div className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 sm:justify-center">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition",
                tab === t ? "bg-navy-800 text-white shadow-card" : "bg-white text-navy-700 ring-1 ring-line hover:ring-navy-200",
              )}
            >
              {t === "all" ? "All" : streamById(t)?.name.split(" &")[0]}
            </button>
          ))}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((u) => (
            <UniversityCard key={u.slug} uni={u} />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <ButtonLink href={tab === "all" ? "/universities" : `/universities?stream=${tab}`} variant="navy" size="lg">
            View all universities <ArrowRight className="size-4.5" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
