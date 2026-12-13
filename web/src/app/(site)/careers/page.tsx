import type { Metadata } from "next";
import { CheckCircle2, FileUp, Handshake, Rocket, Sparkles } from "lucide-react";
import { employers } from "@/lib/data/jobs";
import { getJobs } from "@/lib/db/content";
import { site } from "@/lib/site";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { JobsBoard } from "@/components/careers/JobsBoard";
import { CareerForm } from "@/components/forms/CareerForm";

export const metadata: Metadata = {
  title: "Jobs & Internships in Patna",
  description:
    "Explore jobs and internships in Patna across HR, sales, digital marketing, design, IT, customer support, accounts and operations. Freshers and students welcome — share your CV with Admisphere.",
};

export default async function CareersPage() {
  const jobs = await getJobs();
  return (
    <>
      <PageHero
        crumb="Jobs & Internships"
        eyebrow="Jobs & Internships in Patna"
        title="Your Career."
        accent="Our Guidance."
        text="Explore opportunities, build skills and start your professional journey. Freshers & students welcome — share your CV or register your interest."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#openings" className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-b from-gold-300 to-gold-400 px-6 font-bold text-navy-950 shadow-gold">
            <Rocket className="size-4.5" /> View openings
          </a>
          <a href="#apply" className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 font-semibold text-white backdrop-blur hover:bg-white/20">
            <FileUp className="size-4.5" /> Share your CV
          </a>
        </div>
      </PageHero>

      {/* Employer spotlight marquee */}
      <div className="border-b border-line bg-white py-5">
        <div className="container-x flex flex-col gap-3 md:flex-row md:items-center">
          <p className="shrink-0 text-xs font-bold tracking-[0.18em] text-navy-500 uppercase md:pr-6">Local employer spotlight</p>
          <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
            <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
              {[...employers, ...employers].map((e, i) => (
                <span key={i} className="flex items-center gap-2 rounded-full border border-line bg-canvas px-4 py-2 text-sm font-semibold whitespace-nowrap text-navy-800">
                  <Handshake className="size-4 text-gold-500" /> {e}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Section id="openings" className="bg-canvas">
        <SectionHeading eyebrow="Current openings" title="Explore" accent="Opportunities" text="Filter by category or type and apply in under two minutes." />
        <JobsBoard jobs={jobs} />
        <p className="mt-8 rounded-2xl border border-gold-200 bg-gold-50 px-5 py-4 text-sm text-gold-700">
          Employer listings and openings may change. Selection is subject to the employer&apos;s process. No job or placement guarantee.
        </p>
      </Section>

      <Section id="apply">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading eyebrow="Share your CV" title="Freshers & Students" accent="Welcome" text="Don't see the perfect role? Register your interest — we'll connect you when a matching opportunity opens up." />
            <ul className="-mt-4 space-y-3">
              {["Explore opportunities across 9 career fields", "Build skills with real internships", "Start your professional journey in Patna"].map((t) => (
                <li key={t} className="flex items-center gap-3 font-medium text-navy-800">
                  <CheckCircle2 className="size-5 text-sea-600" /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-3xl bg-hero p-6 text-white">
              <Sparkles className="size-6 text-gold-300" />
              <p className="mt-3 font-bold">Employers in Patna looking to hire?</p>
              <p className="mt-1 text-sm text-navy-100/80">
                Write to <a href={`mailto:${site.email}`} className="font-semibold text-gold-300 underline">{site.email}</a> or call {site.phones[0]}.
              </p>
            </div>
          </div>
          <div className="rounded-3xl border border-line bg-white p-6 shadow-lift sm:p-8">
            <h2 className="text-2xl font-extrabold text-navy-950">Register your interest</h2>
            <p className="mt-1 mb-6 text-sm text-muted">Takes about 2 minutes. Your CV goes straight to our team.</p>
            <CareerForm jobTitles={jobs.map((j) => j.title)} />
          </div>
        </div>
      </Section>
    </>
  );
}
