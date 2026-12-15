"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, BookOpen, Building2, Compass, MapPin, Search, Sparkles, Star } from "lucide-react";
import { useEffect, useState } from "react";
import type { University } from "@/lib/data/universities";
import { Button, ButtonLink } from "@/components/ui/Button";
import { useEnquiry } from "@/components/forms/EnquiryProvider";
import { UniversityLogo } from "@/components/universities/UniversityLogo";

const popular = ["B.Tech", "MBA", "BBA", "MBBS", "Law", "Design"];

export function Hero({ featured: featuredUniversities }: { featured: University[] }) {
  const router = useRouter();
  const openEnquiry = useEnquiry();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);

  const total = featuredUniversities.length;
  useEffect(() => {
    if (total < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % total), 3200);
    return () => clearInterval(id);
  }, [total]);

  const search = (term: string) => router.push(term.trim() ? `/universities?q=${encodeURIComponent(term.trim())}` : "/universities");
  const cards = total ? [...new Set([0, 1, 2].map((o) => (index + o) % total))].map((i) => featuredUniversities[i]) : [];

  return (
    <section className="bg-hero relative overflow-hidden pt-32 pb-28 text-white sm:pt-40 lg:pb-36">
      <div className="bg-grid absolute inset-0" />
      <div className="absolute top-1/3 -left-32 size-96 rounded-full bg-sea-500/20 blur-3xl" />
      <div className="absolute -right-20 bottom-0 size-[28rem] rounded-full bg-gold-400/10 blur-3xl" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-gold-300/30 bg-gold-300/10 px-3.5 py-1.5 text-xs font-bold tracking-wide text-gold-200"
          >
            <Sparkles className="size-3.5" /> Your Ambition. Our Guidance. Your Future.
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.6 }}
            className="mt-6 text-[2.5rem] leading-[1.04] font-extrabold sm:text-6xl lg:text-[3.6rem] xl:text-[4rem]"
          >
            Find Your <span className="text-gradient-gold">Dream University.</span>{" "}
            <span className="whitespace-nowrap">Shape Your Future.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.6 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-navy-100/85 sm:text-lg"
          >
            Your journey towards a successful career starts with the right educational decision. Explore universities, discover courses, compare
            opportunities and get expert guidance with Admisphere.
          </motion.p>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.6 }}
            onSubmit={(e) => {
              e.preventDefault();
              search(query);
            }}
            className="mt-8 flex max-w-xl items-center gap-2 rounded-2xl bg-white p-2 shadow-lift"
            role="search"
          >
            <Search className="ml-3 size-5 shrink-0 text-navy-400" />
            <label htmlFor="hero-search" className="sr-only">
              Search universities, courses or cities
            </label>
            <input
              id="hero-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search universities, courses or cities…"
              className="min-w-0 flex-1 bg-transparent py-2.5 text-[0.95rem] text-navy-950 placeholder:text-navy-300 focus:outline-none"
            />
            <Button type="submit" variant="navy" className="rounded-xl">
              Search
            </Button>
          </motion.form>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-navy-200">Popular:</span>
            {popular.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => search(p)}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-navy-100 transition hover:border-gold-300/50 hover:text-white"
              >
                {p}
              </button>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/universities" variant="gold" size="lg">
              <Building2 className="size-5" /> Explore Universities
            </ButtonLink>
            <Button variant="glass" size="lg" onClick={() => openEnquiry()}>
              <Compass className="size-5" /> Get Free Career Guidance
            </Button>
            <Link href="/courses" className="inline-flex h-13 items-center gap-2 px-2 font-semibold text-white/90 underline-offset-4 hover:text-white hover:underline">
              <BookOpen className="size-5" /> Find Your Course <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        {/* Rotating stack of featured institutions */}
        <div className="relative hidden h-[30rem] lg:block" aria-hidden>
          <div className="absolute inset-6 rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-sm" />
          <div className="absolute top-2 right-8 animate-float rounded-2xl bg-white px-4 py-3 text-navy-950 shadow-lift">
            <p className="text-[0.65rem] font-bold tracking-wider text-muted uppercase">Personalised</p>
            <p className="flex items-center gap-1.5 text-sm font-bold">
              <Star className="size-4 fill-gold-400 text-gold-400" /> Expert counselling
            </p>
          </div>
          <div className="absolute bottom-6 left-0 animate-float rounded-2xl bg-gold-300 px-4 py-3 text-navy-950 shadow-gold [animation-delay:-3s]">
            <p className="text-[0.65rem] font-bold tracking-wider uppercase opacity-70">Guidance from</p>
            <p className="text-sm font-extrabold">Application → Admission</p>
          </div>

          <div className="absolute inset-x-14 top-16 flex flex-col gap-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {cards.map((u, i) => (
                <motion.div
                  key={u.slug}
                  layout
                  initial={{ opacity: 0, y: 40, scale: 0.95 }}
                  animate={{ opacity: 1 - i * 0.18, y: 0, scale: 1 - i * 0.03 }}
                  exit={{ opacity: 0, y: -40, scale: 0.95 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center gap-4 rounded-2xl bg-white p-4 text-navy-950 shadow-lift"
                >
                  <UniversityLogo name={u.shortName} logo={u.logo} className="size-14 shrink-0" logoClassName="h-14 w-24 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold">{u.name}</p>
                    <p className="mt-0.5 flex items-center gap-1 text-sm text-muted">
                      <MapPin className="size-3.5 text-sea-600" /> {u.city}, {u.state}
                    </p>
                    <div className="mt-2 flex gap-1.5">
                      {u.programs.slice(0, 3).map((p) => (
                        <span key={p} className="rounded-md bg-navy-50 px-1.5 py-0.5 text-[0.68rem] font-semibold text-navy-700">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
