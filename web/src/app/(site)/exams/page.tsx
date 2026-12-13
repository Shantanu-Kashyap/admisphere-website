import type { Metadata } from "next";
import { getExams } from "@/lib/db/content";
import { PageHero } from "@/components/ui/PageHero";
import { ExamsBoard } from "@/components/exams/ExamsBoard";

export const metadata: Metadata = {
  title: "Entrance Exams & Deadlines",
  description:
    "Track entrance exams for engineering, medical, management, law, design and more — registration deadlines, exam dates and official links, with free guidance from Admisphere.",
};

export default async function ExamsPage() {
  const exams = await getExams();
  return (
    <>
      <PageHero
        crumb="Exams"
        eyebrow="Entrance exams"
        title="Exams & Deadlines,"
        accent="All In One Place."
        text="Engineering, medical, management, law, design and more — track registration windows and exam dates, and get help with your applications."
      />
      <section className="bg-canvas py-12 sm:py-16">
        <div className="container-x">
          <ExamsBoard exams={exams} />
          <p className="mt-10 text-center text-xs text-muted">
            Dates are compiled from official notifications and may change. Always confirm on the official website before applying.
          </p>
        </div>
      </section>
    </>
  );
}
