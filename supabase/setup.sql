create table if not exists public.tickets (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default now(),
  description text not null,
  category text,
  sentiment text,
  processed boolean not null default false
);

alter table public.tickets enable row level security;

create policy "Allow public read"
on public.tickets
for select
using (true);

create policy "Allow public insert"
on public.tickets
for insert
with check (true);

create policy "Allow public update"
on public.tickets
for update
using (true);