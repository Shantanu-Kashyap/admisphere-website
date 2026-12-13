import type { Metadata } from "next";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="13 December 2026"
      intro="Please read these terms carefully before using the Admisphere website and services."
      sections={[
        {
          heading: "Our services",
          body: [
            "Admisphere provides education advisory, counselling and admission guidance, and shares job and internship opportunities. We are not a university, an admitting authority or an employer.",
          ],
        },
        {
          heading: "No guarantee",
          body: [
            "Admission decisions are made solely by the respective universities and institutions, and hiring decisions solely by employers. Admisphere does not guarantee admission, scholarships, jobs or placements.",
          ],
        },
        {
          heading: "Accuracy of information",
          body: [
            "Information about institutions, courses, eligibility, fees and openings is provided for guidance and may change without notice. Please verify the latest details with the institution or employer before making decisions or payments.",
          ],
        },
        {
          heading: "Your responsibilities",
          body: ["You agree to provide accurate information and to use this website lawfully. Do not submit another person's details without their consent."],
        },
        {
          heading: "Fees and payments",
          body: [
            "Any fees for premium counselling services will be communicated clearly in advance. Fees payable to institutions are governed by those institutions' own policies.",
          ],
        },
        { heading: "Changes and contact", body: [`We may update these terms from time to time. Questions? Write to ${site.email}.`] },
      ]}
    />
  );
}
