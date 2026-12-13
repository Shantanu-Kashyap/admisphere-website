import type { Metadata } from "next";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="13 December 2026"
      intro="How Admisphere collects, uses and protects the information you share with us."
      sections={[
        {
          heading: "Information we collect",
          body: [
            "When you fill a form on this website we collect the details you provide, such as your name, mobile number, email address, city, state, qualification, course preferences, budget, messages and — for job applications — your CV.",
            "We may also collect basic, anonymous usage data (such as pages visited) to improve the website.",
          ],
        },
        {
          heading: "How we use your information",
          body: [
            "We use your details only to respond to your enquiry, provide education counselling and admission guidance, share relevant opportunities and, for job applications, to consider your profile for openings.",
            "We may contact you by phone, SMS, email or WhatsApp about your enquiry.",
          ],
        },
        {
          heading: "Sharing of information",
          body: [
            "With your consent, we may share relevant details with institutions or employers you are interested in, so they can process your application.",
            "We do not sell your personal information.",
          ],
        },
        {
          heading: "Data security and retention",
          body: [
            "We use reasonable technical and organisational measures to protect your data. Information is kept only as long as needed for the purposes above or as required by law.",
          ],
        },
        {
          heading: "Your choices",
          body: [`You can ask us to update or delete your information, or to stop contacting you, by writing to ${site.email}.`],
        },
        { heading: "Contact", body: [`For any privacy question, email ${site.email} or call +91 ${site.phones[0]}.`] },
      ]}
    />
  );
}
