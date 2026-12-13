-- Admisphere — initial schema.
-- Run once in Supabase: Dashboard → SQL Editor → New query → paste → Run.

-- ───────────────────────── helpers ─────────────────────────
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- ───────────────────────── universities ─────────────────────────
create table if not exists public.universities (
  id           uuid primary key default gen_random_uuid(),
  slug         text unique not null check (slug ~ '^[a-z0-9-]+$'),
  name         text not null,
  short_name   text not null,
  city         text not null,
  state        text not null,
  type         text not null,
  established  int,
  streams      text[] not null default '{}',
  programs     text[] not null default '{}',
  exams        text[] not null default '{}',
  fee_amount   text,
  fee_basis    text,
  highlights   text[] not null default '{}',
  about        text not null default '',
  featured     boolean not null default false,
  published    boolean not null default true,
  sort_order   int not null default 100,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create trigger universities_updated before update on public.universities
  for each row execute function public.set_updated_at();

-- ───────────────────────── jobs ─────────────────────────
create table if not exists public.jobs (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null check (slug ~ '^[a-z0-9-]+$'),
  title       text not null,
  category    text not null,
  kind        text not null check (kind in ('Job', 'Internship')),
  employer    text,
  location    text not null default 'Patna',
  mode        text not null default 'On-site' check (mode in ('On-site', 'Hybrid', 'Remote')),
  experience  text not null default 'Freshers',
  skills      text[] not null default '{}',
  summary     text not null default '',
  published   boolean not null default true,
  sort_order  int not null default 100,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create trigger jobs_updated before update on public.jobs
  for each row execute function public.set_updated_at();

-- ───────────────────────── exams ─────────────────────────
create table if not exists public.exams (
  id              uuid primary key default gen_random_uuid(),
  slug            text unique not null check (slug ~ '^[a-z0-9-]+$'),
  name            text not null,
  full_name       text not null default '',
  stream          text not null,
  level           text not null default 'UG',
  conducted_by    text,
  deadline        date,
  deadline_note   text,
  exam_dates      text,
  status          text not null default 'upcoming'
                  check (status in ('open', 'closing-soon', 'closed', 'upcoming', 'tba')),
  website         text,
  notes           text,
  published       boolean not null default true,
  sort_order      int not null default 100,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create trigger exams_updated before update on public.exams
  for each row execute function public.set_updated_at();

-- ───────────────────────── leads ─────────────────────────
create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  type        text not null check (type in ('enquiry', 'registration', 'partner', 'contact', 'career')),
  status      text not null default 'new'
              check (status in ('new', 'contacted', 'in-progress', 'converted', 'closed')),
  name        text not null,
  phone       text not null,
  email       text,
  interest    text,
  university  text,
  data        jsonb not null default '{}',
  page        text,
  cv_path     text,
  notes       text,
  emailed     boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists leads_created_idx on public.leads (created_at desc);
create index if not exists leads_type_status_idx on public.leads (type, status);
create trigger leads_updated before update on public.leads
  for each row execute function public.set_updated_at();

-- ───────────────────────── security ─────────────────────────
-- RLS on everywhere. The public (publishable key) can only READ published
-- listings. Leads are never readable publicly — only the server (secret key)
-- touches them, after the admin's login is verified.
alter table public.universities enable row level security;
alter table public.jobs enable row level security;
alter table public.exams enable row level security;
alter table public.leads enable row level security;

create policy "public reads published universities" on public.universities
  for select using (published);
create policy "public reads published jobs" on public.jobs
  for select using (published);
create policy "public reads published exams" on public.exams
  for select using (published);

-- ───────────────────────── storage (CVs) ─────────────────────────
-- Private bucket: files are only reachable through short-lived signed URLs.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('cvs', 'cvs', false, 5242880, array[
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/octet-stream'
])
on conflict (id) do nothing;
