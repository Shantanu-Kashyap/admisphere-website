import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Eye, Target } from "lucide-react";
import { mission } from "@/lib/data/content";
import { site } from "@/lib/site";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { FinalCta, HowItWorks, WhyUs } from "@/components/home/Sections";
import logo from "../../../public/brand/admisphere-logo.png";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Admisphere is an education advisory and university admission guidance platform committed to helping students discover the right academic opportunities.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero crumb="About Us" eyebrow="Who we are" title="Your Ambition. Our Guidance." accent="Your Future." text={`${site.slogan} Guiding students, connecting institutions, shaping futures.`} />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative rounded-[2rem] border border-line bg-gradient-to-br from-white to-navy-50 p-8 shadow-lift sm:p-12">
              <div className="bg-dots absolute inset-0 rounded-[2rem]" />
              <Image src={logo} alt="Admisphere Education Advisory logo" className="relative mx-auto w-full max-w-md" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-3xl font-extrabold text-navy-950 sm:text-4xl">
              Who <span className="text-gradient-brand">We Are</span>
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-navy-800">
              <p>
                Admisphere is an education advisory and university admission guidance platform committed to helping students discover the right
                academic opportunities.
              </p>
              <p>We connect students with educational institutions and provide guidance throughout their higher education journey.</p>
              <p>
                From selecting the right course to understanding university eligibility, fee structures and admission procedures, our aim is to make
                the process simpler, clearer and more accessible.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-canvas">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl bg-hero p-8 text-white shadow-lift sm:p-10">
              <span className="grid size-14 place-items-center rounded-2xl bg-white/10 text-gold-300">
                <Eye className="size-7" />
              </span>
              <h2 className="mt-6 text-3xl font-extrabold">Our Vision</h2>
              <p className="mt-4 text-lg leading-relaxed text-navy-100/85">
                To become a trusted education advisory platform that empowers students to explore opportunities and make confident decisions about
                their future.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl border border-line bg-white p-8 shadow-card sm:p-10">
              <span className="grid size-14 place-items-center rounded-2xl bg-gold-50 text-gold-600">
                <Target className="size-7" />
              </span>
              <h2 className="mt-6 text-3xl font-extrabold text-navy-950">Our Mission</h2>
              <ul className="mt-5 space-y-3">
                {mission.map((m) => (
                  <li key={m} className="flex gap-3 text-navy-800">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-sea-600" /> {m}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      <WhyUs />
      <HowItWorks />
      <FinalCta />
    </>
  );
}
