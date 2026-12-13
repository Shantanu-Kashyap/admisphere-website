import type { Metadata } from "next";
import { partnershipOptions } from "@/lib/data/content";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { PartnerForm } from "@/components/forms/PartnerForm";

export const metadata: Metadata = {
  title: "Partner With Us — For Universities & Institutions",
  description:
    "Admisphere partners with universities, colleges and educational institutions for student outreach, institutional promotion, counselling and admission coordination.",
};

export default function PartnerPage() {
  return (
    <>
      <PageHero
        crumb="Partner With Us"
        eyebrow="For universities & institutions"
        title="Let's Build Educational Opportunities"
        accent="Together."
        text="Admisphere welcomes partnerships with universities, colleges and educational institutions looking to connect with aspiring students."
      />
      <section className="bg-canvas py-12 sm:py-16">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="text-lg leading-relaxed text-navy-800">
              We aim to build meaningful institutional relationships through student outreach, educational promotion and admission support.
            </p>
            <h2 className="mt-8 text-xs font-bold tracking-[0.18em] text-sea-700 uppercase">Partnership opportunities</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {partnershipOptions.map((p) => (
                <div key={p.title} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4 shadow-card">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold-50 text-gold-600">
                    <Icon name={p.icon} className="size-5" />
                  </span>
                  <p className="font-semibold text-navy-900">{p.title}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-line bg-white p-6 shadow-lift sm:p-8">
            <h2 className="text-2xl font-extrabold text-navy-950">Start a conversation</h2>
            <p className="mt-1 mb-6 text-sm text-muted">Share a few details and our partnerships team will reach out.</p>
            <PartnerForm />
          </div>
        </div>
      </section>
    </>
  );
}
