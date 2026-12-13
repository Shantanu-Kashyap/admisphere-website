-- Admisphere — table privileges for the Data API.
-- Newer Supabase projects don't auto-grant access on tables created via SQL,
-- so without this every API call fails with "permission denied for table".
-- RLS (from 0001) still decides which ROWS each role can see.

grant usage on schema public to anon, authenticated, service_role;

-- Website visitors (publishable key): read-only listings. RLS limits this to published rows.
grant select on public.universities, public.jobs, public.exams to anon, authenticated;

-- Server (secret key): full access, including leads.
grant select, insert, update, delete on public.universities, public.jobs, public.exams, public.leads to service_role;
