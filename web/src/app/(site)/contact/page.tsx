import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { fullAddress, mapsEmbed, mapsLink, site, whatsappLink } from "@/lib/site";
import { PageHero } from "@/components/ui/PageHero";
import { FacebookIcon, InstagramIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { ContactForm } from "@/components/forms/ContactForm";
import { FaqSection } from "@/components/home/Sections";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Talk to Admisphere about university admissions, courses, counselling, jobs or partnerships. Call ${site.phones[0]} or email ${site.email}.`,
};

const cards = [
  { icon: Phone, title: "Call Us", text: site.hours, value: `+91 ${site.phones[0]} | ${site.phones[1]}`, href: `tel:+91${site.phones[0]}` },
  { icon: Mail, title: "Email Us", text: "Drop us a line anytime — we reply within 24 hours.", value: site.email, href: `mailto:${site.email}` },
  { icon: MessageCircle, title: "WhatsApp", text: "Quickest way to reach a counsellor.", value: "Chat now", href: whatsappLink() },
  { icon: FacebookIcon, title: "Facebook", text: "Like our page for news and student stories.", value: "Admisphere on Facebook", href: site.facebook },
  { icon: InstagramIcon, title: "Instagram", text: "Admission tips, updates and opportunities.", value: site.instagramHandle, href: site.instagram },
  { icon: LinkedInIcon, title: "LinkedIn", text: "Follow us for admission updates and opportunities.", value: "Admisphere Educational Advisory", href: site.linkedin },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Get in touch"
        title="We're Here To"
        accent="Help You."
        text="Have questions about university admissions, courses, counselling or jobs? Our team is here to help you navigate your educational journey."
      />
      <section className="bg-canvas py-12 sm:py-16">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            {cards.map((c) => (
              <a
                key={c.title}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex gap-4 rounded-3xl border border-line bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-navy-50 text-navy-700">
                  <c.icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-bold text-navy-950">{c.title}</p>
                  <p className="text-sm text-muted">{c.text}</p>
                  <p className="mt-1 font-bold break-all text-sea-700">{c.value}</p>
                </div>
              </a>
            ))}
            <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-card">
              <div className="flex items-center gap-2 p-5 pb-3">
                <MapPin className="size-5 text-rose-500" />
                <p className="font-bold text-navy-950">Our Location</p>
                <span className="ml-auto flex items-center gap-1 text-xs text-muted">
                  <Clock className="size-3.5" /> {site.hours}
                </span>
              </div>
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="block px-5 pb-4 text-sm leading-relaxed text-navy-800 hover:text-sea-700">
                {fullAddress}
                <span className="mt-1 block text-xs font-semibold text-sea-700">Get directions ↗</span>
              </a>
              <iframe
                title="Admisphere office location"
                src={mapsEmbed}
                className="h-60 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <div className="rounded-3xl border border-line bg-white p-6 shadow-lift sm:p-8">
            <h2 className="text-2xl font-extrabold text-navy-950">Send us a message</h2>
            <p className="mt-1 mb-6 text-sm text-muted">We usually respond within one working day.</p>
            <ContactForm />
          </div>
        </div>
      </section>
      <FaqSection />
    </>
  );
}
