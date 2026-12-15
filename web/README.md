# Admisphere — Education Advisory Website

Marketing + lead-generation site for **Admisphere Education Advisory** (Patna): university & course discovery, enquiry forms, student registration, institution partnerships and a jobs & internships board with CV upload.

## Stack

- **Next.js 16** (App Router, Cache Components, TypeScript) + **Tailwind CSS v4**
- **motion** for animations, **lucide-react** icons
- **react-hook-form + zod**: the same schemas validate in the browser and in `/api/leads`
- **Supabase**: Postgres (listings + leads), Storage (CVs, private bucket), Auth (admin login)
- **Resend** to email every form submission (with CV attached) to the team

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in keys (optional for local dev)
npm run dev                  # http://localhost:3000
```

Without Supabase keys the site serves the bundled seed data from `src/lib/data/`. Without `RESEND_API_KEY`, submissions are logged to the server console instead of emailed.

## Database setup (one time)

1. Supabase → SQL Editor → run `supabase/migrations/0001_init.sql`, then `0002_grants.sql` and `0003_logos.sql`
2. Then run `supabase/seed.sql` (regenerate with `npx tsx scripts/generate-seed.ts`)
3. Authentication → Users → **Add user** for each admin (and list them in `ADMIN_EMAILS`)
4. Authentication → Sign In / Providers → turn **off** "Allow new users to sign up"

Admin panel: `/admin` (leads, CSV export, CV downloads, universities, jobs, exams).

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
| `src/lib/server/leads.ts` | Saves leads + CVs to Supabase |
| `src/lib/db/content.ts` | Cached public reads (universities, jobs, exams) |
| `src/lib/admin/actions.ts` | Admin server actions (auth-checked) |
| `src/app/admin/` | Admin panel |

## Roadmap

- [x] Phase 1: UI, all pages, forms, email pipeline
- [x] Phase 2: Supabase (leads in DB, CVs in storage, `/admin` panel, Exams page)
- [ ] Phase 3: Resend live + Cloudflare Turnstile spam protection
- [ ] Phase 5: Deploy to Netlify + custom domain
