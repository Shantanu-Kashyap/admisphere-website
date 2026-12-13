"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { Button, ButtonLink } from "@/components/ui/Button";
import { useEnquiry } from "@/components/forms/EnquiryProvider";

export function Navbar() {
  const pathname = usePathname();
  const openEnquiry = useEnquiry();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState<{ open: boolean; path: string }>({ open: false, path: pathname });
  const menuOpen = menu.open && menu.path === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  const solid = scrolled || menuOpen;
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-300", solid ? "bg-white/90 shadow-card backdrop-blur-xl" : "bg-transparent")}>
      {/* Contact strip — hidden once the page scrolls. */}
      <div className={cn("hidden overflow-hidden border-b transition-all duration-300 lg:block", solid ? "h-0 border-transparent" : "h-9 border-white/10")}>
        <div className="container-x flex h-9 items-center justify-between text-xs text-navy-100/80">
          <p>Admissions 2026–27 open · Free first counselling session</p>
          <div className="flex items-center gap-5">
            <a href={`tel:+91${site.phones[0]}`} className="flex items-center gap-1.5 hover:text-white">
              <Phone className="size-3.5" /> {site.phones[0]} | {site.phones[1]}
            </a>
            <a href={`mailto:${site.email}`} className="hover:text-white">
              {site.email}
            </a>
          </div>
        </div>
      </div>

      <div className="container-x flex h-[4.5rem] items-center justify-between gap-4">
        <Logo dark={!solid} />

        <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-3.5 py-2 text-[0.9rem] font-semibold transition-colors",
                solid
                  ? isActive(item.href)
                    ? "bg-navy-50 text-navy-800"
                    : "text-navy-700 hover:bg-navy-50 hover:text-navy-900"
                  : isActive(item.href)
                    ? "bg-white/15 text-white"
                    : "text-white/85 hover:bg-white/10 hover:text-white",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <Button variant={solid ? "outline" : "glass"} size="sm" onClick={() => openEnquiry()}>
            Get Expert Guidance
          </Button>
          <ButtonLink href="/register" variant="gold" size="sm">
            Apply Now
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setMenu({ open: !menuOpen, path: pathname })}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className={cn("grid size-11 place-items-center rounded-full xl:hidden", solid ? "text-navy-900 hover:bg-navy-50" : "text-white hover:bg-white/10")}
        >
          {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 4.5rem)" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-y-auto border-t border-line bg-white xl:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex flex-col gap-1 py-5">
              {nav.map((item, i) => (
                <motion.div key={item.href} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <Link
                    href={item.href}
                    className={cn(
                      "block rounded-2xl px-4 py-3.5 text-lg font-semibold",
                      isActive(item.href) ? "bg-navy-50 text-navy-900" : "text-navy-700 hover:bg-navy-50",
                    )}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <Link href="/partner" className="block rounded-2xl px-4 py-3.5 text-lg font-semibold text-navy-700 hover:bg-navy-50">
                Partner With Us
              </Link>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Button variant="outline" size="lg" onClick={() => openEnquiry()}>
                  Get Expert Guidance
                </Button>
                <ButtonLink href="/register" variant="gold" size="lg">
                  Apply Now
                </ButtonLink>
              </div>
              <a href={`tel:+91${site.phones[0]}`} className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-navy-600">
                <Phone className="size-4" /> {site.phones[0]} | {site.phones[1]}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
