import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { footerLinks, mapsLink, site, whatsappLink } from "@/lib/site";
import { streams } from "@/lib/data/streams";
import { Logo } from "@/components/ui/Logo";
import { FacebookIcon, InstagramIcon, LinkedInIcon } from "@/components/ui/SocialIcons";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-navy-100">
      <div className="bg-grid absolute inset-0 opacity-40" />
      <div className="absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-sea-500/10 blur-3xl" />

      <div className="container-x relative pt-16 pb-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-navy-200">
              Education Advisory &amp; University Admission Guidance. Guiding students, connecting institutions, shaping futures.
            </p>
            <p className="font-display mt-4 text-lg font-bold text-gold-300">{site.tagline}</p>

            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <a href={`tel:+91${site.phones[0]}`} className="flex items-center gap-3 hover:text-white">
                  <span className="grid size-9 place-items-center rounded-xl bg-white/5 text-gold-300">
                    <Phone className="size-4" />
                  </span>
                  +91 {site.phones[0]} | {site.phones[1]}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all hover:text-white">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/5 text-gold-300">
                    <Mail className="size-4" />
                  </span>
                  {site.email}
                </a>
              </li>
              <li>
                <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-white">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/5 text-gold-300">
                    <MapPin className="size-4" />
                  </span>
                  <span className="leading-relaxed">
                    {site.address.line1},<br />
                    {site.address.line2}, {site.address.city} {site.address.pin}
                  </span>
                </a>
              </li>
            </ul>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white transition hover:brightness-110"
            >
              <MessageCircle className="size-4" /> Chat on WhatsApp
            </a>
            <div className="mt-6 flex items-center gap-3">
              <span className="text-xs font-bold tracking-[0.18em] text-sea-300 uppercase">Follow us</span>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Admisphere on Facebook"
                className="grid size-10 place-items-center rounded-full bg-[#1877F2] text-white transition hover:scale-105"
              >
                <FacebookIcon className="size-5" />
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Admisphere on Instagram"
                className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white transition hover:scale-105"
              >
                <InstagramIcon className="size-5" />
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Admisphere on LinkedIn"
                className="grid size-10 place-items-center rounded-full bg-[#0A66C2] text-white transition hover:scale-105"
              >
                <LinkedInIcon className="size-4.5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h3 className="font-sans text-xs font-bold tracking-[0.18em] text-sea-300 uppercase">{title}</h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-navy-200 transition hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h3 className="font-sans text-xs font-bold tracking-[0.18em] text-sea-300 uppercase">Popular Streams</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {streams.slice(0, 7).map((s) => (
                  <li key={s.id}>
                    <Link href={`/universities?stream=${s.id}`} className="text-navy-200 transition hover:text-white">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 text-xs text-navy-300">
          <p className="max-w-4xl leading-relaxed">
            Disclaimer: Institution listings are for information and guidance only. Courses, eligibility, fees and seats are decided by the
            respective institutions and may change. Admisphere does not guarantee admission, jobs or placements.
          </p>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>© {site.year} Admisphere. All Rights Reserved.</p>
            <p className="font-semibold text-navy-200">{site.motto}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
