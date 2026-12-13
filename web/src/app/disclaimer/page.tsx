import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      updated="13 December 2026"
      intro="Important information about the content on this website."
      sections={[
        {
          heading: "Institution listings",
          body: [
            "Institution options shown on this website are illustrative. Courses, eligibility, seats, fees and any management-quota route depend on current official rules and availability, and are decided by the institutions themselves.",
            "Fee figures are approximate and indicative only. Always confirm the latest official fee structure with the institution.",
          ],
        },
        {
          heading: "No admission guarantee",
          body: ["Admisphere provides guidance and assistance. Admission is not guaranteed and remains the decision of the respective institution."],
        },
        {
          heading: "Jobs and internships",
          body: ["Employer listings and openings may change. Selection is subject to the employer's process. There is no job or placement guarantee."],
        },
        {
          heading: "Trademarks",
          body: [
            "Names of universities, colleges and companies belong to their respective owners and are used only to identify them. Their mention does not imply endorsement of, or affiliation with, Admisphere unless stated.",
          ],
        },
      ]}
    />
  );
}
