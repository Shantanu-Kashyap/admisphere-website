# Admisphere — Education Advisory Website

Marketing + lead-generation site for **Admisphere Education Advisory** (Patna): university & course discovery, enquiry forms, student registration, institution partnerships and a jobs & internships board with CV upload.

## Stack

- **Next.js 16** (App Router, Cache Components, TypeScript) + **Tailwind CSS v4**
- **motion** for animations, **lucide-react** icons
- **react-hook-form + zod**: the same schemas validate in the browser and in `/api/leads`
- **Resend** to email every form submission (with CV attached) to the team

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in keys (optional for local dev)
npm run dev                  # http://localhost:3000
```

Without `RESEND_API_KEY`, submissions are logged to the server console instead of emailed.

## Where things live

| Path | What |
| --- | --- |
| `src/lib/site.ts` | Phone numbers, email, WhatsApp number, nav & footer links |
| `src/lib/data/universities.ts` | Institution listings (fees are indicative) |
| `src/lib/data/courses.ts` | Course catalogue |
| `src/lib/data/jobs.ts` | Job/internship openings + employer spotlight |
| `src/lib/data/content.ts` | Services, steps, FAQs, form options |
| `src/lib/validation.ts` | Zod schemas for every form |
| `src/app/api/leads/route.ts` | Single endpoint for all forms |
| `src/lib/server/notify.ts` | Email template + Resend delivery |

## Roadmap

- [x] Phase 1: UI, all pages, forms, email pipeline
- [ ] Phase 2: Supabase (leads stored in DB, universities/jobs managed from `/admin`)
- [ ] Phase 3: Resend live + Cloudflare Turnstile spam protection
- [ ] Phase 5: Deploy to Netlify + custom domain
