// Fields of study. `id` is used in URLs (/universities?stream=engineering).
export const streams = [
  { id: "engineering", name: "Engineering & Technology", short: "B.Tech / M.Tech", icon: "Cpu", tone: "navy" },
  { id: "management", name: "Management", short: "MBA / PGDM / BBA", icon: "TrendingUp", tone: "gold" },
  { id: "medical", name: "Medical & Health Sciences", short: "MBBS / BDS", icon: "Stethoscope", tone: "rose" },
  { id: "pharmacy", name: "Pharmacy", short: "B.Pharm / M.Pharm", icon: "Pill", tone: "sea" },
  { id: "law", name: "Law", short: "BA LLB / LLB / LLM", icon: "Scale", tone: "violet" },
  { id: "design", name: "Design & Architecture", short: "B.Des / B.Arch", icon: "Palette", tone: "pink" },
  { id: "commerce", name: "Commerce & Computer Appl.", short: "B.Com / BCA / BBA", icon: "Laptop", tone: "sky" },
  { id: "science-arts", name: "Science & Arts", short: "B.Sc / BA / MA", icon: "FlaskConical", tone: "emerald" },
  { id: "agriculture", name: "Agriculture", short: "B.Sc / M.Sc (Agri)", icon: "Sprout", tone: "lime" },
  { id: "hotel", name: "Hotel Management", short: "BHM / Diploma", icon: "ConciergeBell", tone: "orange" },
  { id: "nursing", name: "Nursing & Paramedical", short: "B.Sc Nursing / GNM", icon: "HeartPulse", tone: "red" },
  { id: "education", name: "Education", short: "B.Ed / M.Ed", icon: "GraduationCap", tone: "indigo" },
] as const;

export type StreamId = (typeof streams)[number]["id"];
export type Stream = (typeof streams)[number];

export const streamById = (id: string) => streams.find((s) => s.id === id);

// Tailwind classes per tone. Written out in full so Tailwind can see them.
export const toneClasses: Record<Stream["tone"], { chip: string; icon: string; grad: string }> = {
  navy: { chip: "bg-navy-50 text-navy-700", icon: "bg-navy-50 text-navy-600", grad: "from-navy-700 to-navy-500" },
  gold: { chip: "bg-gold-50 text-gold-700", icon: "bg-gold-50 text-gold-600", grad: "from-gold-600 to-gold-400" },
  rose: { chip: "bg-rose-50 text-rose-700", icon: "bg-rose-50 text-rose-600", grad: "from-rose-600 to-rose-400" },
  sea: { chip: "bg-sea-50 text-sea-700", icon: "bg-sea-50 text-sea-600", grad: "from-sea-700 to-sea-400" },
  violet: { chip: "bg-violet-50 text-violet-700", icon: "bg-violet-50 text-violet-600", grad: "from-violet-700 to-violet-400" },
  pink: { chip: "bg-pink-50 text-pink-700", icon: "bg-pink-50 text-pink-600", grad: "from-pink-600 to-fuchsia-400" },
  sky: { chip: "bg-sky-50 text-sky-700", icon: "bg-sky-50 text-sky-600", grad: "from-sky-700 to-sky-400" },
  emerald: { chip: "bg-emerald-50 text-emerald-700", icon: "bg-emerald-50 text-emerald-600", grad: "from-emerald-700 to-emerald-400" },
  lime: { chip: "bg-lime-50 text-lime-700", icon: "bg-lime-50 text-lime-700", grad: "from-lime-700 to-lime-500" },
  orange: { chip: "bg-orange-50 text-orange-700", icon: "bg-orange-50 text-orange-600", grad: "from-orange-600 to-amber-400" },
  red: { chip: "bg-red-50 text-red-700", icon: "bg-red-50 text-red-600", grad: "from-red-600 to-rose-400" },
  indigo: { chip: "bg-indigo-50 text-indigo-700", icon: "bg-indigo-50 text-indigo-600", grad: "from-indigo-700 to-indigo-400" },
};
