import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { FaqSection, FinalCta, HowItWorks, ServicesGrid } from "@/components/home/Sections";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Career counselling, university and course selection, admission and application support, scholarship guidance, PhD admission guidance and study-abroad guidance.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="Our services"
        title="Complete Guidance For Your"
        accent="Education Journey"
        text="From understanding your interests to completing your admission — personalised support at every step."
      />
      <ServicesGrid withHeading={false} />
      <HowItWorks />
      <FaqSection />
      <FinalCta />
    </>
  );
}
