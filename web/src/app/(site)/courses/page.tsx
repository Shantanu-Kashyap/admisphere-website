import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { CourseExplorer } from "@/components/courses/CourseExplorer";
import { getUniversities } from "@/lib/db/content";

export const metadata: Metadata = {
  title: "Explore Courses",
  description:
    "Undergraduate, postgraduate and professional programmes — BBA, BCA, B.Tech, MBA, MCA, Law, Design, Pharmacy, Nursing, PhD and more. Eligibility, entrance exams and career paths explained.",
};

export default async function CoursesPage() {
  const universities = await getUniversities();
  return (
    <>
      <PageHero
        crumb="Courses"
        eyebrow="Explore courses"
        title="Discover Your"
        accent="Academic Path"
        text="Every student has a different ambition. Find a course that matches your interests, qualifications and career goals."
      />
      <section className="bg-canvas py-12 sm:py-16">
        <div className="container-x">
          <Suspense fallback={<div className="h-[40rem] animate-pulse rounded-3xl bg-white" />}>
            <CourseExplorer universities={universities} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
