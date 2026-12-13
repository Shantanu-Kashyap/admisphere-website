import { Compass } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <section className="bg-hero relative flex min-h-dvh items-center overflow-hidden pt-28 pb-16 text-white">
      <div className="bg-grid absolute inset-0" />
      <Logo dark className="absolute top-6 left-1/2 -translate-x-1/2" />
      <div className="container-x relative text-center">
        <Compass className="mx-auto size-14 text-gold-300" />
        <p className="font-display text-gradient-gold mt-6 text-7xl font-extrabold sm:text-8xl">404</p>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">This page took a different path.</h1>
        <p className="mx-auto mt-4 max-w-md text-navy-100/80">The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back on track.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" variant="gold" size="lg">
            Go home
          </ButtonLink>
          <ButtonLink href="/universities" variant="glass" size="lg">
            Explore universities
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
