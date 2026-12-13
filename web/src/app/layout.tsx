import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@/lib/site";

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.legalName,
  url: site.url,
  logo: `${site.url}/brand/admisphere-logo.png`,
  slogan: site.tagline,
  email: site.email,
  telephone: `+91${site.phones[0]}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.line1}, ${site.address.line2}`,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.pin,
    addressCountry: "IN",
  },
  sameAs: [site.facebook, site.instagram, site.linkedin],
};
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], weight: ["600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Admisphere — Find Your Dream University. Shape Your Future.",
    template: "%s | Admisphere Education Advisory",
  },
  description: site.description,
  keywords: [
    "university admission guidance",
    "career counselling Patna",
    "college admission Bihar",
    "MBA admission",
    "B.Tech admission",
    "education advisory",
    "jobs and internships Patna",
  ],
  openGraph: {
    type: "website",
    siteName: site.legalName,
    title: "Admisphere — Find Your Dream University. Shape Your Future.",
    description: site.description,
    images: [{ url: "/brand/admisphere-logo.png", width: 900, height: 565, alt: "Admisphere Education Advisory" }],
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d1e44",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} ${bricolage.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
