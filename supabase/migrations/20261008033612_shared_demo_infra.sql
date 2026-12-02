create extension if not exists vector with schema extensions;
create extension if not exists pg_cron;

create table public.demo_signups (
  id bigint generated always as identity primary key,
  ip text not null,
  app text not null,
  created_at timestamptz not null default now()
);
alter table public.demo_signups enable row level security;
create index demo_signups_ip_created_idx on public.demo_signups (ip, created_at);
