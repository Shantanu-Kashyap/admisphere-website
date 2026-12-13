import { Hero } from "@/components/home/Hero";
import { StatsBar } from "@/components/home/StatsBar";
import { Categories } from "@/components/home/Categories";
import { FeaturedUniversities } from "@/components/home/FeaturedUniversities";
import {
  CareersTeaser,
  ChoiceBanner,
  CoursesSnapshot,
  FaqSection,
  FinalCta,
  HowItWorks,
  PartnerCta,
  ServicesGrid,
  WhyUs,
} from "@/components/home/Sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <Categories />
      <FeaturedUniversities />
      <ChoiceBanner />
      <CoursesSnapshot />
      <ServicesGrid />
      <HowItWorks />
      <WhyUs />
      <CareersTeaser />
      <PartnerCta />
      <FaqSection />
      <FinalCta />
    </>
  );
}
