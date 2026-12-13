import type { Metadata } from "next";
import { CheckCircle2, Clock, PhoneCall, ShieldCheck } from "lucide-react";
import { steps } from "@/lib/data/content";
import { site, whatsappLink } from "@/lib/site";
import { PageHero } from "@/components/ui/PageHero";
import { RegistrationForm } from "@/components/forms/RegistrationForm";

export const metadata: Metadata = {
  title: "Student Registration — Get Free Guidance",
  description: "Tell us about your educational goals and get free, personalised university and course guidance from Admisphere.",
};

export default function RegisterPage() {
  return (
    <>
      <PageHero
        crumb="Student Registration"
        eyebrow="Student registration"
        title="Tell Us About Your"
        accent="Educational Goals"
        text="Let us understand your requirements so that we can guide you towards suitable opportunities."
      />
      <section className="bg-canvas py-12 sm:py-16">
        <div className="container-x grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-3xl border border-line bg-white p-6 shadow-lift sm:p-9">
            <RegistrationForm />
          </div>
          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-line bg-white p-6 shadow-card">
              <h2 className="text-xl font-extrabold text-navy-950">What happens next?</h2>
              <ol className="mt-4 space-y-4">
                {steps.slice(1).map((s, i) => (
                  <li key={s.title} className="flex gap-3">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-navy-800 text-xs font-bold text-white">{i + 2}</span>
                    <div>
                      <p className="font-bold text-navy-950">{s.title}</p>
                      <p className="text-sm text-muted">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-3xl bg-hero p-6 text-white">
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="size-5 text-sea-300" /> Your details stay private
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="size-5 text-sea-300" /> Callback within one working day
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-5 text-sea-300" /> First counselling session is free
                </li>
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                <a href={`tel:+91${site.phones[0]}`} className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-navy-900">
                  <PhoneCall className="size-4" /> Call us
                </a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center rounded-full bg-[#25D366] px-4 text-sm font-bold text-white">
                  WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
