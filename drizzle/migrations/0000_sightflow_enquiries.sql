create table public.leads (id uuid primary key default gen_random_uuid(), name text not null, practice text not null, town text not null, branches integer not null default 1, patients_per_month integer not null default 0, phone text not null, email text not null, slot text, source_page text, utm_source text, utm_medium text, utm_campaign text, utm_term text, utm_content text, created_at timestamptz not null default now());
create table public.roi_reports (id uuid primary key default gen_random_uuid(), email text not null, name text, inputs jsonb not null, result jsonb not null, source_page text, utm_source text, utm_medium text, utm_campaign text, utm_term text, utm_content text, created_at timestamptz not null default now());
alter table public.leads enable row level security;
alter table public.roi_reports enable row level security;
revoke all on public.leads, public.roi_reports from anon, authenticated;
grant insert on public.leads, public.roi_reports to anon, authenticated;
create policy "public can insert leads" on public.leads for insert to anon, authenticated with check (true);
create policy "public can insert roi reports" on public.roi_reports for insert to anon, authenticated with check (true);