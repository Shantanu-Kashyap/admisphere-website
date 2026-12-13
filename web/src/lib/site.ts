// Single source of truth for brand + contact details used across the site.
export const site = {
  name: "Admisphere",
  legalName: "Admisphere Education Advisory",
  tagline: "Your Ambition. Our Guidance. Your Future.",
  slogan: "One Sphere. Endless Possibilities.",
  motto: "Explore More. Choose Better. Grow Further.",
  description:
    "Admisphere is an education advisory and university admission guidance platform helping students explore universities, discover courses and get expert, personalised guidance — plus jobs & internships in Patna.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phones: ["9031076891", "9031076892"],
  whatsapp: "919031076891",
  email: "admisphere.careers@gmail.com",
  city: "Patna, Bihar",
  hours: "Mon – Sat, 10:00 AM – 7:00 PM",
  year: 2026,
  linkedin: "https://www.linkedin.com/in/admisphere-educational-advisory-58b205456",
  instagram: "https://www.instagram.com/admisphere.careers/",
  instagramHandle: "@admisphere.careers",
} as const;

export const whatsappLink = (text = "Hi Admisphere, I'd like guidance on admissions.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { label: "Universities", href: "/universities" },
  { label: "Courses", href: "/courses" },
  { label: "Exams", href: "/exams" },
  { label: "Jobs & Internships", href: "/careers" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerLinks = {
  "Quick Links": [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Explore Universities", href: "/universities" },
    { label: "Explore Courses", href: "/courses" },
    { label: "Entrance Exams", href: "/exams" },
    { label: "Our Services", href: "/services" },
    { label: "Jobs & Internships", href: "/careers" },
    { label: "Partner With Us", href: "/partner" },
    { label: "Contact Us", href: "/contact" },
  ],
  "Student Support": [
    { label: "Career Guidance", href: "/register" },
    { label: "Admission Assistance", href: "/services#admission-assistance" },
    { label: "Scholarship Guidance", href: "/services#scholarship-guidance" },
    { label: "PhD Guidance", href: "/services#phd-admission-guidance" },
    { label: "FAQs", href: "/contact#faq" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Disclaimer", href: "/disclaimer" },
  ],
} as const;
