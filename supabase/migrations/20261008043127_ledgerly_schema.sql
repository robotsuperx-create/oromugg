create table public.lg_workspaces (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 120),
  currency text not null default 'USD' check (currency in ('USD','EUR','GBP','CAD')),
  default_rate_cents integer not null default 9500 check (default_rate_cents >= 0),
  payment_terms_days smallint not null default 14 check (payment_terms_days between 0 and 120),
  reminders_enabled boolean not null default true,
  reminder_days smallint[] not null default '{3,10,21}',
  created_at timestamptz not null default now()
);
create index lg_ws_owner_idx on public.lg_workspaces(owner_id);

create table public.lg_clients (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.lg_workspaces(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 120),
  contact_name text,
  email text check (email is null or email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  country text,
  created_at timestamptz not null default now()
);
create index lg_clients_ws_idx on public.lg_clients(workspace_id);

create table public.lg_deals (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.lg_workspaces(id) on delete cascade,
  client_id uuid references public.lg_clients(id) on delete set null,
  title text not null check (char_length(title) between 1 and 160),
  value_cents integer not null default 0 check (value_cents >= 0),
  stage text not null default 'lead' check (stage in ('lead','qualified','proposal','won','lost')),
  position double precision not null default 0,
  expected_close date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index lg_deals_ws_idx on public.lg_deals(workspace_id, stage, position);
create index lg_deals_client_idx on public.lg_deals(client_id);

create table public.lg_projects (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.lg_workspaces(id) on delete cascade,
  client_id uuid not null references public.lg_clients(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 160),
  status text not null default 'active' check (status in ('active','paused','done')),
  hourly_rate_cents integer not null check (hourly_rate_cents >= 0),
  budget_hours numeric(7,2),
  created_at timestamptz not null default now()
);
create index lg_projects_ws_idx on public.lg_projects(workspace_id);
create index lg_projects_client_idx on public.lg_projects(client_id);

create table public.lg_invoices (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.lg_workspaces(id) on delete cascade,
  client_id uuid not null references public.lg_clients(id) on delete restrict,
  number text not null default '',
  status text not null default 'draft' check (status in ('draft','sent','paid','void')),
  issued_at date not null default current_date,
  due_at date not null default (current_date + 14),
  paid_at timestamptz,
  total_cents integer not null default 0,
  notes text check (char_length(notes) <= 2000),
  created_at timestamptz not null default now(),
  unique (workspace_id, number)
);
create index lg_invoices_ws_idx on public.lg_invoices(workspace_id, issued_at desc);
create index lg_invoices_client_idx on public.lg_invoices(client_id);

create table public.lg_time_entries (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.lg_workspaces(id) on delete cascade,
  project_id uuid not null references public.lg_projects(id) on delete cascade,
  description text not null check (char_length(description) between 1 and 300),
  started_at timestamptz not null default now(),
  minutes integer not null check (minutes between 1 and 1440),
  billable boolean not null default true,
  invoice_id uuid references public.lg_invoices(id) on delete set null,
  created_at timestamptz not null default now()
);
create index lg_time_ws_idx on public.lg_time_entries(workspace_id, started_at desc);
create index lg_time_project_idx on public.lg_time_entries(project_id);
create index lg_time_invoice_idx on public.lg_time_entries(invoice_id);

create table public.lg_invoice_lines (
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid not null references public.lg_invoices(id) on delete cascade,
  workspace_id uuid not null references public.lg_workspaces(id) on delete cascade,
  description text not null check (char_length(description) between 1 and 300),
  quantity numeric(9,2) not null default 1 check (quantity > 0),
  unit_cents integer not null check (unit_cents >= 0),
  position smallint not null default 0
);
create index lg_lines_invoice_idx on public.lg_invoice_lines(invoice_id);
create index lg_lines_ws_idx on public.lg_invoice_lines(workspace_id);

create table public.lg_reminders (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.lg_workspaces(id) on delete cascade,
  invoice_id uuid not null references public.lg_invoices(id) on delete cascade,
  step smallint not null,
  tone text not null check (tone in ('gentle','firm','final')),
  to_email text,
  subject text not null,
  body text not null,
  sent_at timestamptz not null default now(),
  unique (invoice_id, step)
);
create index lg_reminders_ws_idx on public.lg_reminders(workspace_id, sent_at desc);

create or replace function private.lg_is_owner(ws uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.lg_workspaces w where w.id = ws and w.owner_id = (select auth.uid()));
$$;
revoke execute on function private.lg_is_owner(uuid) from public, anon;
grant execute on function private.lg_is_owner(uuid) to authenticated;

alter table public.lg_workspaces enable row level security;
alter table public.lg_clients enable row level security;
alter table public.lg_deals enable row level security;
alter table public.lg_projects enable row level security;
alter table public.lg_invoices enable row level security;
alter table public.lg_time_entries enable row level security;
alter table public.lg_invoice_lines enable row level security;
alter table public.lg_reminders enable row level security;

create policy lg_ws_owner on public.lg_workspaces for all to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy lg_clients_owner on public.lg_clients for all to authenticated using ((select private.lg_is_owner(workspace_id))) with check ((select private.lg_is_owner(workspace_id)));
create policy lg_deals_owner on public.lg_deals for all to authenticated using ((select private.lg_is_owner(workspace_id))) with check ((select private.lg_is_owner(workspace_id)));
create policy lg_projects_owner on public.lg_projects for all to authenticated using ((select private.lg_is_owner(workspace_id))) with check ((select private.lg_is_owner(workspace_id)));
create policy lg_invoices_owner on public.lg_invoices for all to authenticated using ((select private.lg_is_owner(workspace_id))) with check ((select private.lg_is_owner(workspace_id)));
create policy lg_time_owner on public.lg_time_entries for all to authenticated using ((select private.lg_is_owner(workspace_id))) with check ((select private.lg_is_owner(workspace_id)));
create policy lg_lines_owner on public.lg_invoice_lines for all to authenticated using ((select private.lg_is_owner(workspace_id))) with check ((select private.lg_is_owner(workspace_id)));
create policy lg_reminders_read on public.lg_reminders for select to authenticated using ((select private.lg_is_owner(workspace_id)));

-- numbering + totals
create or replace function public.lg_invoice_number()
returns trigger language plpgsql security definer set search_path = '' as $$
declare n int; prefix text := to_char(new.issued_at, 'YYYY') || '-';
begin
  if new.number is null or new.number = '' then
    perform pg_advisory_xact_lock(hashtext(new.workspace_id::text || prefix));
    select coalesce(max(nullif(split_part(number, '-', 2), '')::int), 0) + 1 into n
      from public.lg_invoices where workspace_id = new.workspace_id and number like prefix || '%';
    new.number := prefix || lpad(n::text, 3, '0');
  end if;
  return new;
end $$;
revoke execute on function public.lg_invoice_number() from public, anon, authenticated;
create trigger lg_invoices_number before insert on public.lg_invoices for each row execute function public.lg_invoice_number();

create or replace function public.lg_invoice_total()
returns trigger language plpgsql security definer set search_path = '' as $$
declare inv uuid := coalesce(new.invoice_id, old.invoice_id);
begin
  update public.lg_invoices set total_cents = coalesce((select round(sum(quantity * unit_cents))::int from public.lg_invoice_lines where invoice_id = inv), 0) where id = inv;
  return null;
end $$;
revoke execute on function public.lg_invoice_total() from public, anon, authenticated;
create trigger lg_lines_total after insert or update or delete on public.lg_invoice_lines for each row execute function public.lg_invoice_total();

create or replace function public.lg_touch_deal()
returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at := now(); return new; end $$;
revoke execute on function public.lg_touch_deal() from public, anon, authenticated;
create trigger lg_deals_touch before update on public.lg_deals for each row execute function public.lg_touch_deal();

-- turn unbilled billable time into a draft invoice (runs as the caller → RLS applies)
create or replace function public.lg_invoice_from_time(p_project uuid)
returns uuid language plpgsql security invoker set search_path = '' as $$
declare pr record; inv uuid; terms int; n int;
begin
  select p.*, w.payment_terms_days into pr from public.lg_projects p join public.lg_workspaces w on w.id = p.workspace_id where p.id = p_project;
  if pr.id is null then raise exception 'Project not found' using errcode = 'P0002'; end if;
  select count(*) into n from public.lg_time_entries where project_id = p_project and billable and invoice_id is null;
  if n = 0 then raise exception 'There is no unbilled time on this project' using errcode = 'P0001'; end if;
  insert into public.lg_invoices (workspace_id, client_id, status, issued_at, due_at)
  values (pr.workspace_id, pr.client_id, 'draft', current_date, current_date + pr.payment_terms_days) returning id into inv;
  insert into public.lg_invoice_lines (invoice_id, workspace_id, description, quantity, unit_cents, position)
  select inv, pr.workspace_id, pr.name || ': ' || string_agg(distinct t.description, ', '), round(sum(t.minutes) / 60.0, 2), pr.hourly_rate_cents, 0
  from public.lg_time_entries t where t.project_id = p_project and t.billable and t.invoice_id is null;
  update public.lg_time_entries set invoice_id = inv where project_id = p_project and billable and invoice_id is null;
  return inv;
end $$;
revoke execute on function public.lg_invoice_from_time(uuid) from public, anon;
grant execute on function public.lg_invoice_from_time(uuid) to authenticated;

-- overdue reminders (emails are simulated: rows are logged, nothing is sent)
create or replace function public.lg_queue_reminders(only_ws uuid default null)
returns integer language plpgsql security definer set search_path = '' as $$
declare r record; n int := 0; step int; days_over int; tone text; subj text; body text;
begin
  for r in
    select i.*, w.reminder_days, w.name as ws_name, w.currency, c.name as client_name, c.contact_name, c.email
    from public.lg_invoices i
    join public.lg_workspaces w on w.id = i.workspace_id
    join public.lg_clients c on c.id = i.client_id
    where i.status = 'sent' and i.due_at < current_date and w.reminders_enabled
      and (only_ws is null or i.workspace_id = only_ws)
  loop
    days_over := current_date - r.due_at;
    step := (select count(*) from unnest(r.reminder_days) d where d <= days_over);
    continue when step = 0 or exists (select 1 from public.lg_reminders x where x.invoice_id = r.id and x.step = step);
    tone := case when step >= 3 then 'final' when step = 2 then 'firm' else 'gentle' end;
    subj := case tone when 'gentle' then 'Friendly reminder: invoice ' || r.number
                      when 'firm' then 'Invoice ' || r.number || ' is ' || days_over || ' days overdue'
                      else 'Final notice: invoice ' || r.number end;
    body := 'Hi ' || coalesce(split_part(r.contact_name, ' ', 1), r.client_name) || E',\n\n' ||
      case tone
        when 'gentle' then 'A quick note that invoice ' || r.number || ' for ' || to_char(r.total_cents / 100.0, 'FM999G999D00') || ' ' || r.currency || ' was due on ' || to_char(r.due_at, 'Mon DD') || '. If it is already on its way, thank you and please ignore this.'
        when 'firm' then 'Invoice ' || r.number || ' (' || to_char(r.total_cents / 100.0, 'FM999G999D00') || ' ' || r.currency || ') is now ' || days_over || ' days past its due date. Could you let me know when payment is scheduled?'
        else 'Invoice ' || r.number || ' is ' || days_over || ' days overdue. Please arrange payment within 7 days, or reply so we can agree on a plan.' end ||
      E'\n\nThank you,\n' || r.ws_name;
    insert into public.lg_reminders (workspace_id, invoice_id, step, tone, to_email, subject, body)
    values (r.workspace_id, r.id, step, tone, r.email, subj, body);
    n := n + 1;
  end loop;
  return n;
end $$;
revoke execute on function public.lg_queue_reminders(uuid) from public, anon, authenticated;

-- owner can trigger their own run from the UI
create or replace function public.lg_run_reminders(ws uuid)
returns integer language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.lg_workspaces w where w.id = ws and w.owner_id = (select auth.uid())) then
    raise exception 'Not allowed' using errcode = '42501';
  end if;
  return public.lg_queue_reminders(ws);
end $$;
revoke execute on function public.lg_run_reminders(uuid) from public, anon;
grant execute on function public.lg_run_reminders(uuid) to authenticated;

select cron.schedule('ledgerly-overdue-reminders', '5 8 * * *', $$select public.lg_queue_reminders()$$);
