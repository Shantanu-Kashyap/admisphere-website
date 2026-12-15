import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  Award,
  BadgeCheck,
  Building2,
  CalendarDays,
  ChevronRight,
  ClipboardList,
  FileCheck2,
  GraduationCap,
  IndianRupee,
  Info,
  MapPin,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import { getUniversities, getUniversity } from "@/lib/db/content";
import { streamById } from "@/lib/data/streams";
import { site } from "@/lib/site";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { EnquireButton } from "@/components/universities/EnquireButton";
import { UniversityCard } from "@/components/universities/UniversityCard";
import { UniversityLogo } from "@/components/universities/UniversityLogo";

export async function generateStaticParams() {
  return (await getUniversities()).map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: PageProps<"/universities/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const uni = await getUniversity(slug);
  if (!uni) return {};
  return {
    title: `${uni.name} — Courses, Admission & Fees`,
    description: `${uni.shortName}, ${uni.city}: programmes (${uni.programs.slice(0, 5).join(", ")}), entrance exams (${uni.exams.join(", ")}), indicative fees and free admission guidance from Admisphere.`,
  };
}

export default function UniversityPage({ params }: PageProps<"/universities/[slug]">) {
  // Reading params inside Suspense keeps the route's shared App Shell instant.
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <UniversityDetail params={params} />
    </Suspense>
  );
}

function DetailSkeleton() {
  return (
    <>
      <section className="bg-hero pt-28 pb-14 sm:pt-32">
        <div className="container-x">
          <div className="h-4 w-48 animate-pulse rounded bg-white/10" />
          <div className="mt-8 flex items-center gap-6">
            <div className="size-24 animate-pulse rounded-3xl bg-white/10" />
            <div className="h-12 w-2/3 animate-pulse rounded-xl bg-white/10" />
          </div>
        </div>
      </section>
      <div className="container-x py-12">
        <div className="h-96 animate-pulse rounded-3xl bg-canvas" />
      </div>
    </>
  );
}

async function UniversityDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const uni = await getUniversity(slug);
  if (!uni) notFound();

  const uniRef = { name: uni.name, shortName: uni.shortName, city: uni.city, state: uni.state, logo: uni.logo };
  const similar = (await getUniversities())
    .filter((u) => u.slug !== uni.slug && u.streams.some((s) => uni.streams.includes(s)))
    .sort((a, b) => Number(b.streams[0] === uni.streams[0]) - Number(a.streams[0] === uni.streams[0]))
    .slice(0, 3);

  const facts = [
    { icon: MapPin, label: "Location", value: `${uni.city}, ${uni.state}` },
    { icon: Building2, label: "Institution Type", value: uni.type },
    { icon: CalendarDays, label: "Established", value: uni.established ? String(uni.established) : "Ask our counsellor" },
    { icon: IndianRupee, label: "Approx. Fees", value: uni.fees ? `${uni.fees.amount} ${uni.fees.basis}` : "Ask our counsellor" },
  ];

  const admission = [
    { title: "Check eligibility", text: "Confirm the qualifying marks and subject requirements for your chosen programme." },
    { title: "Appear for the entrance / apply on merit", text: `Admissions typically consider ${uni.exams.join(", ")}.` },
    { title: "Submit the application", text: "Fill the institution's official application form and pay the application fee." },
    { title: "Counselling / interview", text: "Shortlisted candidates go through counselling, interviews or document verification." },
    { title: "Confirm your seat", text: "Pay the admission fee and complete documentation within the given timeline." },
  ];

  return (
    <>
      <section className="bg-hero relative overflow-hidden pt-28 pb-14 text-white sm:pt-32">
        <div className="bg-grid absolute inset-0" />
        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-navy-200">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="size-3.5" />
            <Link href="/universities" className="hover:text-white">
              Universities
            </Link>
            <ChevronRight className="size-3.5" />
            <span className="text-gold-300">{uni.shortName}</span>
          </nav>

          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <UniversityLogo name={uni.shortName} logo={uni.logo} className="size-24 shrink-0 rounded-3xl text-3xl" logoClassName="h-24 w-52 shrink-0 rounded-3xl" />
            <div className="min-w-0">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-gold-300/15 px-3 py-1 text-xs font-bold text-gold-200">{uni.type}</span>
                {uni.streams.slice(0, 3).map((s) => (
                  <span key={s} className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-navy-100">
                    {streamById(s)?.name}
                  </span>
                ))}
              </div>
              <h1 className="mt-3 text-3xl leading-tight font-extrabold sm:text-4xl lg:text-5xl">{uni.name}</h1>
              <p className="mt-3 flex items-center gap-2 text-navy-100">
                <MapPin className="size-4.5 text-sea-300" /> {uni.city}, {uni.state}{uni.established ? ` · Est. ${uni.established}` : ""}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <EnquireButton university={uniRef} size="lg">
              Apply / Enquire Now
            </EnquireButton>
            <a
              href={`tel:+91${site.phones[0]}`}
              className="inline-flex h-13 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              <PhoneCall className="size-4.5" /> Talk to a counsellor
            </a>
          </div>
        </div>
      </section>

      <div className="relative z-10 container-x -mt-8">
        <div className="grid gap-3 rounded-3xl border border-line bg-white p-4 shadow-lift sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="flex items-start gap-3 rounded-2xl p-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy-50 text-navy-700">
                <f.icon className="size-5" />
              </span>
              <div>
                <p className="text-xs font-bold tracking-wider text-muted uppercase">{f.label}</p>
                <p className="mt-0.5 font-bold text-navy-950">{f.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <section className="py-12 sm:py-16">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_24rem]">
          <div className="min-w-0 space-y-8">
            <Block icon={Info} title={`About ${uni.shortName}`}>
              <p className="leading-relaxed text-navy-800">{uni.about}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {uni.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 rounded-2xl bg-canvas p-3.5 text-sm font-medium text-navy-800">
                    <Sparkles className="mt-0.5 size-4 shrink-0 text-gold-500" /> {h}
                  </li>
                ))}
              </ul>
            </Block>

            <Block icon={GraduationCap} title="Courses Offered">
              <div className="flex flex-wrap gap-2">
                {uni.programs.map((p) => (
                  <span key={p} className="rounded-xl border border-line bg-white px-3.5 py-2 text-sm font-semibold text-navy-800">
                    {p}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm text-muted">Specialisations and intake vary every year. Ask us for the current programme list.</p>
            </Block>

            <Block icon={FileCheck2} title="Entrance Exams Accepted">
              <div className="flex flex-wrap gap-2">
                {uni.exams.map((e) => (
                  <span key={e} className="flex items-center gap-1.5 rounded-xl bg-sea-50 px-3.5 py-2 text-sm font-bold text-sea-800">
                    <BadgeCheck className="size-4" /> {e}
                  </span>
                ))}
              </div>
            </Block>

            <Block icon={ClipboardList} title="Admission Process">
              <ol className="relative space-y-5 border-l-2 border-dashed border-navy-100 pl-7">
                {admission.map((s, i) => (
                  <li key={s.title} className="relative">
                    <span className="absolute top-0 -left-[2.45rem] grid size-8 place-items-center rounded-full bg-navy-800 text-sm font-bold text-white ring-4 ring-white">
                      {i + 1}
                    </span>
                    <p className="font-bold text-navy-950">{s.title}</p>
                    <p className="mt-0.5 text-sm text-muted">{s.text}</p>
                  </li>
                ))}
              </ol>
            </Block>

            <Block icon={Award} title="Fees & Scholarships">
              <div className="rounded-2xl bg-gradient-to-br from-gold-50 to-white p-5 ring-1 ring-gold-100">
                <p className="text-xs font-bold tracking-wider text-gold-700 uppercase">Indicative fee range</p>
                <p className="font-display mt-1 text-2xl font-extrabold text-navy-950">{uni.fees?.amount ?? "On request"}</p>
                {uni.fees && <p className="text-sm text-muted">{uni.fees.basis}</p>}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Fees differ by programme, category and year, and many institutions offer merit or entrance-score based scholarships. Our counsellors
                will share the latest official fee structure and scholarship options for your profile.
              </p>
            </Block>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-lift">
              <div className="bg-hero px-6 py-5 text-white">
                <p className="text-xs font-bold tracking-[0.16em] text-gold-300 uppercase">Free counselling</p>
                <h2 className="mt-1 text-xl font-extrabold">Interested in {uni.shortName}?</h2>
                <p className="mt-1 text-sm text-navy-100/80">Share your details — our counsellor will guide you.</p>
              </div>
              <div className="p-6">
                <EnquiryForm university={uni.name} compact />
              </div>
            </div>
          </aside>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="bg-canvas py-14 sm:py-20">
          <div className="container-x">
            <h2 className="text-3xl font-extrabold text-navy-950">
              Similar <span className="text-gradient-brand">Institutions</span>
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((u) => (
                <UniversityCard key={u.slug} uni={u} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function Block({ icon: Icon, title, children }: { icon: typeof Info; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-7">
      <h2 className="mb-5 flex items-center gap-3 text-xl font-extrabold text-navy-950 sm:text-2xl">
        <span className="grid size-10 place-items-center rounded-xl bg-navy-50 text-navy-700">
          <Icon className="size-5" />
        </span>
        {title}
      </h2>
      {children}
    </div>
  );
}
