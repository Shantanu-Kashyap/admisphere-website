import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { universities } from "@/lib/data/universities";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/universities", "/courses", "/careers", "/services", "/about", "/register", "/partner", "/contact", "/privacy", "/terms", "/disclaimer"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...universities.map((u) => ({ url: `${site.url}/universities/${u.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
