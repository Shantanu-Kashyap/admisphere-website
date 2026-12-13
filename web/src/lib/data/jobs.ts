/*
 * Jobs & internships (Patna).
 * The employer spotlight list comes from the client's poster. Openings below are
 * starter listings by category — the client should confirm or replace them
 * (Phase 2 moves them to Supabase so they can be managed from /admin).
 */

export const jobCategories = [
  { id: "hr", name: "HR & Recruitment", icon: "Users" },
  { id: "sales", name: "Sales & Business Development", icon: "Handshake" },
  { id: "marketing", name: "Digital Marketing", icon: "Megaphone" },
  { id: "content", name: "Social Media & Content", icon: "Clapperboard" },
  { id: "design", name: "Graphic Design & Video Editing", icon: "PenTool" },
  { id: "it", name: "IT & Software", icon: "Code2" },
  { id: "support", name: "Customer Support & BPO", icon: "Headset" },
  { id: "finance", name: "Accounts & Finance", icon: "ChartNoAxesCombined" },
  { id: "operations", name: "Operations & Admin", icon: "Settings" },
] as const;

export type JobCategoryId = (typeof jobCategories)[number]["id"];

export const employers = [
  "CS Groups",
  "Scinext Skills & Technology",
  "AgroKisan",
  "FirstBit Digital Technologies",
  "Saproh Private Limited",
  "Info Era Software Services",
];

export type Job = {
  id: string;
  title: string;
  category: JobCategoryId;
  kind: "Job" | "Internship";
  employer?: string;
  location: string;
  mode: "On-site" | "Hybrid" | "Remote";
  experience: string;
  skills: string[];
  summary: string;
};

export const jobs: Job[] = [
  {
    id: "hr-recruiter-intern",
    title: "HR & Talent Acquisition Intern",
    category: "hr",
    kind: "Internship",
    location: "Patna",
    mode: "On-site",
    experience: "Freshers",
    skills: ["Communication", "MS Excel", "Sourcing"],
    summary: "Support hiring drives — screen CVs, schedule interviews and coordinate with candidates.",
  },
  {
    id: "bde",
    title: "Business Development Executive",
    category: "sales",
    kind: "Job",
    location: "Patna",
    mode: "On-site",
    experience: "0 – 2 years",
    skills: ["Sales", "Negotiation", "Client handling"],
    summary: "Generate leads, meet clients and help grow partnerships across Patna.",
  },
  {
    id: "digital-marketing-intern",
    title: "Digital Marketing Intern",
    category: "marketing",
    kind: "Internship",
    location: "Patna",
    mode: "Hybrid",
    experience: "Freshers",
    skills: ["SEO", "Meta Ads", "Google Analytics"],
    summary: "Plan and run campaigns, track performance and learn performance marketing hands-on.",
  },
  {
    id: "social-media-executive",
    title: "Social Media & Content Executive",
    category: "content",
    kind: "Job",
    location: "Patna",
    mode: "Hybrid",
    experience: "0 – 1 year",
    skills: ["Instagram", "Copywriting", "Reels"],
    summary: "Create posts, reels and captions; manage brand pages and community engagement.",
  },
  {
    id: "graphic-video-intern",
    title: "Graphic Designer & Video Editor",
    category: "design",
    kind: "Internship",
    location: "Patna",
    mode: "On-site",
    experience: "Freshers",
    skills: ["Canva / Photoshop", "Premiere Pro", "Motion basics"],
    summary: "Design creatives and edit short-form videos for social media and campaigns.",
  },
  {
    id: "web-developer",
    title: "Junior Web Developer",
    category: "it",
    kind: "Job",
    location: "Patna",
    mode: "Hybrid",
    experience: "0 – 2 years",
    skills: ["HTML/CSS", "JavaScript", "React"],
    summary: "Build and maintain websites and internal tools with a small product team.",
  },
  {
    id: "software-intern",
    title: "Software Development Intern",
    category: "it",
    kind: "Internship",
    location: "Patna",
    mode: "Remote",
    experience: "Students / Freshers",
    skills: ["Any programming language", "Git", "Problem solving"],
    summary: "Work on real features under mentorship — great for BCA/B.Tech/MCA students.",
  },
  {
    id: "customer-support",
    title: "Customer Support Associate",
    category: "support",
    kind: "Job",
    location: "Patna",
    mode: "On-site",
    experience: "Freshers",
    skills: ["Hindi & English", "Patience", "Basic computer"],
    summary: "Handle calls, chats and emails; resolve customer queries with care.",
  },
  {
    id: "accounts-assistant",
    title: "Accounts Assistant",
    category: "finance",
    kind: "Job",
    location: "Patna",
    mode: "On-site",
    experience: "0 – 2 years",
    skills: ["Tally", "GST basics", "MS Excel"],
    summary: "Maintain books, prepare invoices and support month-end reporting.",
  },
  {
    id: "operations-executive",
    title: "Operations & Admin Executive",
    category: "operations",
    kind: "Job",
    location: "Patna",
    mode: "On-site",
    experience: "0 – 2 years",
    skills: ["Coordination", "MS Office", "Documentation"],
    summary: "Coordinate daily operations, vendors, records and office administration.",
  },
];
