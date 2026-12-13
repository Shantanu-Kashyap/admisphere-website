import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { UniversityExplorer } from "@/components/universities/UniversityExplorer";
import { getUniversities } from "@/lib/db/content";
import { universityInfoPoints } from "@/lib/data/content";

export const metadata: Metadata = {
  title: "Explore Universities",
  description:
    "Explore universities and colleges across India by stream, state and course. Compare programmes, entrance exams and indicative fees, and get free admission guidance from Admisphere.",
};

export default async function UniversitiesPage() {
  const universities = await getUniversities();
  return (
    <>
      <PageHero
        crumb="Universities"
        eyebrow="Explore Universities"
        title="Your Dream University Is"
        accent="Closer Than You Think."
        text="Explore educational institutions across India and discover opportunities that match your academic profile and career aspirations."
      >
        <ul className="mt-8 flex max-w-3xl flex-wrap gap-2">
          {universityInfoPoints.map((p) => (
            <li key={p} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-navy-100">
              {p}
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="bg-canvas py-12 sm:py-16">
        <div className="container-x">
          <Suspense fallback={<ExplorerSkeleton />}>
            <UniversityExplorer universities={universities} />
          </Suspense>
          <p className="mt-12 text-center text-xs text-muted">
            {universities.length}+ institutions listed. Fees shown are approximate and indicative only — always confirm the latest fee structure,
            eligibility and seat availability with the institution or our counsellor.
          </p>
        </div>
      </section>
    </>
  );
}

function ExplorerSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_1fr]">
      <div className="hidden h-[32rem] animate-pulse rounded-3xl bg-white lg:block" />
      <div>
        <div className="h-13 animate-pulse rounded-2xl bg-white" />
        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="h-96 animate-pulse rounded-3xl bg-white" />
          ))}
        </div>
      </div>
    </div>
  );
}
