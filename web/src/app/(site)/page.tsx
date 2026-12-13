import { Hero } from "@/components/home/Hero";
import { getUniversities } from "@/lib/db/content";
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

export default async function HomePage() {
  const universities = await getUniversities();
  const featured = universities.filter((u) => u.featured);
  return (
    <>
      <Hero featured={featured} />
      <StatsBar universityCount={universities.length} />
      <Categories universities={universities} />
      <FeaturedUniversities featured={featured} />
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
