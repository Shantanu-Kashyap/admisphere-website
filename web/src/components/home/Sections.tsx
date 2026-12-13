import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Briefcase, CheckCircle2, MapPin, PhoneCall, Quote, ShieldCheck } from "lucide-react";
import { partnershipOptions, services, steps, whyUs } from "@/lib/data/content";
import { courses, levelLabels, type CourseLevel } from "@/lib/data/courses";
import { employers, jobCategories } from "@/lib/data/jobs";
import { site } from "@/lib/site";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { EnquireButton } from "@/components/universities/EnquireButton";
import { FaqList } from "./FaqList";
import mark from "../../../public/brand/admisphere-mark.png";

export function ChoiceBanner() {
  return (
    <Section className="py-10 sm:py-12">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-gold-500 via-gold-400 to-gold-300 px-6 py-10 text-navy-950 sm:px-12 sm:py-14">
          <div className="absolute -top-20 -right-10 size-72 rounded-full bg-white/25 blur-2xl" />
          <Image src={mark} alt="" className="absolute -right-8 -bottom-6 w-64 opacity-15 sm:w-80" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.6fr_1fr]">
            <div>
              <span className="rounded-full bg-navy-950/10 px-3 py-1 text-[0.68rem] font-bold tracking-[0.2em] uppercase">Discover your future</span>
              <h2 className="mt-4 text-3xl leading-tight font-extrabold sm:text-4xl lg:text-5xl">Your Future Starts With The Right Choice</h2>
              <p className="mt-4 max-w-2xl text-navy-900/80 sm:text-lg">
                Choosing a university is more than selecting a college. It is about choosing the right environment, opportunities, specialisation and
                career direction. Let Admisphere help you make that decision with confidence.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
              <ButtonLink href="/universities" variant="navy" size="lg">
                Explore Universities <ArrowRight className="size-4.5" />
              </ButtonLink>
              <ButtonLink href="/register" variant="white" size="lg">
                Register for guidance
              </ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

export function CoursesSnapshot() {
  const levels: CourseLevel[] = ["UG", "PG", "Professional"];
  return (
    <Section>
      <SectionHeading
        eyebrow="Explore courses"
        title="Discover Your"
        accent="Academic Path"
        text="Every student has a different ambition. Find a course that matches your interests, qualifications and career goals."
        action={
          <ButtonLink href="/courses" variant="outline">
            Explore all courses <ArrowRight className="size-4" />
          </ButtonLink>
        }
      />
      <div className="grid gap-5 lg:grid-cols-3">
        {levels.map((level, i) => (
          <Reveal key={level} delay={i * 0.08}>
            <div className="h-full rounded-3xl border border-line bg-white p-6 shadow-card sm:p-7">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-extrabold text-navy-950">{levelLabels[level]}</h3>
                <span className="rounded-full bg-sea-50 px-2.5 py-1 text-xs font-bold text-sea-700">{courses.filter((c) => c.level === level).length}</span>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {courses
                  .filter((c) => c.level === level)
                  .map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/courses?level=${level}#${c.slug}`}
                        className="inline-block rounded-xl border border-line bg-canvas px-3 py-2 text-sm font-semibold text-navy-800 transition hover:border-navy-300 hover:bg-white"
                      >
                        {c.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function ServicesGrid({ withHeading = true }: { withHeading?: boolean }) {
  return (
    <Section id="services" className="bg-canvas">
      {withHeading && (
        <SectionHeading
          align="center"
          eyebrow="Our services"
          title="Complete Guidance For Your"
          accent="Education Journey"
          text="From your first question to your admission letter — we're with you at every step."
        />
      )}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <Reveal key={s.id} delay={(i % 4) * 0.06}>
            <div id={s.id} className="group relative h-full scroll-mt-28 overflow-hidden rounded-3xl border border-line bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift">
              <span className="font-display absolute top-4 right-5 text-5xl font-extrabold text-navy-50 transition group-hover:text-gold-100">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="relative grid size-13 place-items-center rounded-2xl bg-gradient-to-br from-navy-700 to-sea-600 text-white shadow-card">
                <Icon name={s.icon} className="size-6" />
              </span>
              <h3 className="relative mt-5 font-sans text-lg font-bold text-navy-950">{s.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function HowItWorks() {
  return (
    <Section className="bg-hero relative overflow-hidden text-white">
      <div className="bg-grid absolute inset-0" />
      <div className="relative">
        <SectionHeading dark align="center" eyebrow="How Admisphere works" title="Your Admission Journey In" accent="5 Simple Steps" />
        <div className="grid gap-5 md:grid-cols-5">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="relative h-full rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                {i < steps.length - 1 && <span className="absolute top-12 -right-3 hidden h-px w-6 bg-gradient-to-r from-gold-300 to-transparent md:block" />}
                <span className="font-display grid size-12 place-items-center rounded-2xl bg-gradient-to-b from-gold-300 to-gold-400 text-lg font-extrabold text-navy-950 shadow-gold">
                  {i + 1}
                </span>
                <p className="mt-2 text-[0.68rem] font-bold tracking-[0.16em] text-sea-300 uppercase">Step {i + 1}</p>
                <h3 className="mt-1 font-sans text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-100/75">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <ButtonLink href="/register" variant="gold" size="lg">
            Start with Step 1 — Register <ArrowRight className="size-4.5" />
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}

export function WhyUs() {
  return (
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <SectionHeading eyebrow="Why choose Admisphere" title="Guidance You Can" accent="Trust" />
          <div className="-mt-4 rounded-3xl bg-gradient-to-br from-navy-800 to-navy-700 p-7 text-white shadow-lift">
            <Quote className="size-8 text-gold-300" />
            <p className="font-display mt-3 text-xl leading-snug font-bold sm:text-2xl">
              We believe every student deserves the right information and proper guidance to make an informed educational decision.
            </p>
            <p className="mt-4 text-sm font-bold tracking-[0.16em] text-gold-300 uppercase">— Our Promise</p>
          </div>
        </Reveal>
        <div className="grid gap-3 sm:grid-cols-2">
          {whyUs.map((w, i) => (
            <Reveal key={w.title} delay={(i % 2) * 0.06}>
              <div className="flex h-full items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-card transition hover:border-sea-200">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sea-50 text-sea-700">
                  <Icon name={w.icon} className="size-5" />
                </span>
                <p className="font-semibold text-navy-900">{w.title}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function CareersTeaser() {
  return (
    <Section className="bg-canvas">
      <div className="overflow-hidden rounded-[2rem] border border-line bg-white shadow-card">
        <div className="grid lg:grid-cols-[1.1fr_1fr]">
          <div className="p-7 sm:p-10 lg:p-12">
            <span className="inline-flex items-center gap-2 rounded-full bg-gold-50 px-3 py-1 text-xs font-bold tracking-wide text-gold-700">
              <MapPin className="size-3.5" /> Jobs & Internships in Patna
            </span>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold text-navy-950 sm:text-4xl">
              Your Career. <span className="text-gradient-brand">Our Guidance.</span>
            </h2>
            <p className="mt-4 text-muted sm:text-lg">
              Explore opportunities, build skills and start your professional journey. Freshers & students welcome — share your CV or register your
              interest.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {jobCategories.map((c) => (
                <span key={c.id} className="flex items-center gap-1.5 rounded-xl bg-canvas px-3 py-2 text-xs font-semibold text-navy-800">
                  <Icon name={c.icon} className="size-3.5 text-sea-600" /> {c.name}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/careers" variant="navy" size="lg">
                <Briefcase className="size-4.5" /> View openings
              </ButtonLink>
              <ButtonLink href="/careers#apply" variant="outline" size="lg">
                Share your CV
              </ButtonLink>
            </div>
          </div>
          <div className="bg-hero relative flex flex-col justify-center p-7 text-white sm:p-10 lg:p-12">
            <div className="bg-grid absolute inset-0" />
            <div className="relative">
              <p className="text-xs font-bold tracking-[0.2em] text-gold-300 uppercase">Local employer opportunity spotlight</p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {employers.map((e) => (
                  <li key={e} className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-3 text-sm font-semibold">
                    <CheckCircle2 className="size-4 shrink-0 text-sea-300" /> {e}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-navy-200">
                Employer listings and openings may change. Selection is subject to the employer&apos;s process. No job or placement guarantee.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function PartnerCta() {
  return (
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            eyebrow="For universities & institutions"
            title="Let's Build Educational Opportunities"
            accent="Together."
            text="Admisphere welcomes partnerships with universities, colleges and educational institutions looking to connect with aspiring students. We aim to build meaningful institutional relationships through student outreach, educational promotion and admission support."
          />
          <ButtonLink href="/partner" variant="navy" size="lg" className="-mt-4">
            Partner With Us <ArrowRight className="size-4.5" />
          </ButtonLink>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {partnershipOptions.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.06}>
              <div className="h-full rounded-3xl border border-line bg-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-lift">
                <span className="grid size-11 place-items-center rounded-xl bg-gold-50 text-gold-600">
                  <Icon name={p.icon} className="size-5" />
                </span>
                <p className="mt-4 font-bold text-navy-950">{p.title}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function FaqSection() {
  return (
    <Section id="faq" className="bg-canvas">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <SectionHeading eyebrow="FAQs" title="Frequently Asked" accent="Questions" text="Quick answers to the questions students and parents ask us most." />
          <div className="-mt-4 rounded-3xl border border-line bg-white p-6 shadow-card">
            <p className="font-bold text-navy-950">Still have a question?</p>
            <p className="mt-1 text-sm text-muted">Talk to our counsellor — it&apos;s free.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={`tel:+91${site.phones[0]}`}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-navy-800 px-4 text-sm font-semibold text-white hover:bg-navy-700"
              >
                <PhoneCall className="size-4" /> {site.phones[0]}
              </a>
              <EnquireButton size="sm" className="h-10">
                Ask us
              </EnquireButton>
            </div>
          </div>
        </div>
        <FaqList />
      </div>
    </Section>
  );
}

export function FinalCta() {
  return (
    <section className="bg-hero relative overflow-hidden py-20 text-center text-white sm:py-24">
      <div className="bg-grid absolute inset-0" />
      <div className="absolute top-0 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-gold-400/15 blur-3xl" />
      <div className="container-x relative">
        <Reveal>
          <Image src={mark} alt="" className="mx-auto w-28 sm:w-32" />
          <p className="font-display mt-6 text-lg font-bold tracking-wide text-gold-300 sm:text-xl">{site.tagline}</p>
          <h2 className="mx-auto mt-3 max-w-3xl text-3xl leading-tight font-extrabold sm:text-5xl">
            Don&apos;t Just Dream About Your Future. <span className="text-gradient-gold">Start Planning It.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-navy-100/85 sm:text-lg">
            The right education can open doors to endless opportunities. Let us help you discover the possibilities and take your next step with
            confidence.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/universities" variant="gold" size="lg">
              Explore Universities
            </ButtonLink>
            <EnquireButton variant="glass" size="lg">
              Connect With Our Team
            </EnquireButton>
          </div>
          <p className="mt-10 flex items-center justify-center gap-2 text-sm font-semibold text-navy-200">
            <ShieldCheck className="size-4 text-sea-300" /> ADMISPHERE — {site.slogan} · {site.motto}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
