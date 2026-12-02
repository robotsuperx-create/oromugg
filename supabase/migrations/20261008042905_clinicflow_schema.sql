create extension if not exists btree_gist with schema extensions;

create table public.cf_clinics (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  currency text not null default 'USD' check (currency in ('USD','EUR','GBP','CAD')),
  timezone text not null default 'America/New_York',
  opens_at smallint not null default 8 check (opens_at between 0 and 23),
  closes_at smallint not null default 18 check (closes_at between 1 and 24),
  created_at timestamptz not null default now()
);

create table public.cf_members (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null references public.cf_clinics(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  name text not null,
  title text,
  role text not null check (role in ('owner','practitioner','front_desk')),
  color text not null default '#3b82f6',
  is_bookable boolean not null default true,
  created_at timestamptz not null default now(),
  unique (clinic_id, user_id)
);
create index cf_members_user_idx on public.cf_members(user_id);
create index cf_members_clinic_idx on public.cf_members(clinic_id);

create table public.cf_patients (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null references public.cf_clinics(id) on delete cascade,
  first_name text not null check (char_length(first_name) between 1 and 80),
  last_name text not null check (char_length(last_name) between 1 and 80),
  email text check (email is null or email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text,
  date_of_birth date,
  admin_note text check (char_length(admin_note) <= 2000),
  created_at timestamptz not null default now()
);
create index cf_patients_clinic_idx on public.cf_patients(clinic_id, last_name);

create table public.cf_services (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null references public.cf_clinics(id) on delete cascade,
  name text not null,
  duration_min smallint not null check (duration_min between 5 and 480),
  price_cents integer not null check (price_cents >= 0),
  color text not null default '#64748b',
  active boolean not null default true
);
create index cf_services_clinic_idx on public.cf_services(clinic_id);

create table public.cf_appointments (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null references public.cf_clinics(id) on delete cascade,
  patient_id uuid not null references public.cf_patients(id) on delete cascade,
  practitioner_id uuid not null references public.cf_members(id) on delete cascade,
  service_id uuid not null references public.cf_services(id),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status text not null default 'booked' check (status in ('booked','confirmed','arrived','completed','no_show','cancelled')),
  note text check (char_length(note) <= 1000),
  created_at timestamptz not null default now(),
  check (ends_at > starts_at),
  constraint cf_no_double_booking exclude using gist (
    practitioner_id with =, tstzrange(starts_at, ends_at) with &&
  ) where (status not in ('cancelled','no_show'))
);
create index cf_appts_clinic_time_idx on public.cf_appointments(clinic_id, starts_at);
create index cf_appts_patient_idx on public.cf_appointments(patient_id);
create index cf_appts_service_idx on public.cf_appointments(service_id);

create table public.cf_clinical_notes (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null references public.cf_clinics(id) on delete cascade,
  patient_id uuid not null references public.cf_patients(id) on delete cascade,
  appointment_id uuid references public.cf_appointments(id) on delete set null,
  author_id uuid references public.cf_members(id) on delete set null,
  body text not null check (char_length(body) between 1 and 8000),
  created_at timestamptz not null default now()
);
create index cf_notes_patient_idx on public.cf_clinical_notes(patient_id, created_at desc);
create index cf_notes_clinic_idx on public.cf_clinical_notes(clinic_id);
create index cf_notes_appt_idx on public.cf_clinical_notes(appointment_id);
create index cf_notes_author_idx on public.cf_clinical_notes(author_id);

create table public.cf_invoices (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null references public.cf_clinics(id) on delete cascade,
  patient_id uuid not null references public.cf_patients(id) on delete cascade,
  appointment_id uuid references public.cf_appointments(id) on delete set null,
  number text not null,
  status text not null default 'draft' check (status in ('draft','sent','paid','void')),
  issued_at date not null default current_date,
  due_at date not null default (current_date + 14),
  paid_at timestamptz,
  total_cents integer not null default 0,
  created_at timestamptz not null default now(),
  unique (clinic_id, number)
);
create index cf_invoices_clinic_idx on public.cf_invoices(clinic_id, issued_at desc);
create index cf_invoices_patient_idx on public.cf_invoices(patient_id);
create index cf_invoices_appt_idx on public.cf_invoices(appointment_id);

create table public.cf_invoice_items (
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid not null references public.cf_invoices(id) on delete cascade,
  clinic_id uuid not null references public.cf_clinics(id) on delete cascade,
  description text not null check (char_length(description) between 1 and 200),
  quantity numeric(8,2) not null default 1 check (quantity > 0),
  unit_cents integer not null check (unit_cents >= 0)
);
create index cf_items_invoice_idx on public.cf_invoice_items(invoice_id);
create index cf_items_clinic_idx on public.cf_invoice_items(clinic_id);

-- role of the current user in a clinic (null when not a member)
create or replace function private.cf_role(c uuid)
returns text language sql stable security definer set search_path = '' as $$
  select m.role from public.cf_members m where m.clinic_id = c and m.user_id = (select auth.uid()) limit 1;
$$;
revoke execute on function private.cf_role(uuid) from public, anon;
grant execute on function private.cf_role(uuid) to authenticated;

-- invoice number + total maintenance
create or replace function public.cf_invoice_number()
returns trigger language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  if new.number is null or new.number = '' then
    select coalesce(max(nullif(regexp_replace(number, '\D', '', 'g'), '')::bigint % 100000), 0) + 1 into n
      from public.cf_invoices where clinic_id = new.clinic_id and number like 'INV-' || to_char(new.issued_at, 'YYYY') || '-%';
    new.number := 'INV-' || to_char(new.issued_at, 'YYYY') || '-' || lpad(n::text, 4, '0');
  end if;
  return new;
end $$;
revoke execute on function public.cf_invoice_number() from public, anon, authenticated;
create trigger cf_invoices_number before insert on public.cf_invoices for each row execute function public.cf_invoice_number();

create or replace function public.cf_invoice_total()
returns trigger language plpgsql security definer set search_path = '' as $$
declare inv uuid := coalesce(new.invoice_id, old.invoice_id);
begin
  update public.cf_invoices set total_cents = coalesce((select round(sum(quantity * unit_cents))::int from public.cf_invoice_items where invoice_id = inv), 0) where id = inv;
  return null;
end $$;
revoke execute on function public.cf_invoice_total() from public, anon, authenticated;
create trigger cf_items_total after insert or update or delete on public.cf_invoice_items for each row execute function public.cf_invoice_total();

-- RLS
alter table public.cf_clinics enable row level security;
alter table public.cf_members enable row level security;
alter table public.cf_patients enable row level security;
alter table public.cf_services enable row level security;
alter table public.cf_appointments enable row level security;
alter table public.cf_clinical_notes enable row level security;
alter table public.cf_invoices enable row level security;
alter table public.cf_invoice_items enable row level security;

create policy cf_clinics_select on public.cf_clinics for select to authenticated using ((select private.cf_role(id)) is not null);
create policy cf_clinics_update on public.cf_clinics for update to authenticated using ((select private.cf_role(id)) = 'owner') with check ((select private.cf_role(id)) = 'owner');

create policy cf_members_select on public.cf_members for select to authenticated using ((select private.cf_role(clinic_id)) is not null);
create policy cf_members_write on public.cf_members for all to authenticated using ((select private.cf_role(clinic_id)) = 'owner') with check ((select private.cf_role(clinic_id)) = 'owner');

create policy cf_patients_all on public.cf_patients for all to authenticated using ((select private.cf_role(clinic_id)) is not null) with check ((select private.cf_role(clinic_id)) is not null);
create policy cf_services_select on public.cf_services for select to authenticated using ((select private.cf_role(clinic_id)) is not null);
create policy cf_services_write on public.cf_services for all to authenticated using ((select private.cf_role(clinic_id)) = 'owner') with check ((select private.cf_role(clinic_id)) = 'owner');
create policy cf_appts_all on public.cf_appointments for all to authenticated using ((select private.cf_role(clinic_id)) is not null) with check ((select private.cf_role(clinic_id)) is not null);
create policy cf_invoices_all on public.cf_invoices for all to authenticated using ((select private.cf_role(clinic_id)) is not null) with check ((select private.cf_role(clinic_id)) is not null);
create policy cf_items_all on public.cf_invoice_items for all to authenticated using ((select private.cf_role(clinic_id)) is not null) with check ((select private.cf_role(clinic_id)) is not null);
-- clinical notes: clinicians only (front desk cannot read them)
create policy cf_notes_clinicians on public.cf_clinical_notes for all to authenticated
  using ((select private.cf_role(clinic_id)) in ('owner','practitioner'))
  with check ((select private.cf_role(clinic_id)) in ('owner','practitioner'));

-- revenue report: owners only
create or replace function public.cf_revenue(c uuid, from_date date, to_date date)
returns table (day date, practitioner_id uuid, service_id uuid, paid_cents bigint, invoices bigint)
language plpgsql stable security invoker set search_path = '' as $$
begin
  if (select private.cf_role(c)) is distinct from 'owner' then
    raise exception 'Only clinic owners can view revenue' using errcode = '42501';
  end if;
  return query
    select (i.paid_at at time zone 'UTC')::date, a.practitioner_id, a.service_id, sum(i.total_cents)::bigint, count(*)::bigint
    from public.cf_invoices i left join public.cf_appointments a on a.id = i.appointment_id
    where i.clinic_id = c and i.status = 'paid' and i.paid_at::date between from_date and to_date
    group by 1, 2, 3;
end $$;
revoke execute on function public.cf_revenue(uuid, date, date) from public, anon;
grant execute on function public.cf_revenue(uuid, date, date) to authenticated;

-- demo only: let a demo user preview the app as another role (enforced by the policies above)
create or replace function public.cf_demo_switch_role(c uuid, new_role text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if new_role not in ('owner','practitioner','front_desk') then raise exception 'invalid role'; end if;
  if not exists (select 1 from auth.users u where u.id = (select auth.uid()) and coalesce(u.raw_user_meta_data->>'demo','') = 'true') then
    raise exception 'Role preview is only available in demo workspaces' using errcode = '42501';
  end if;
  update public.cf_members set role = new_role where clinic_id = c and user_id = (select auth.uid());
end $$;
revoke execute on function public.cf_demo_switch_role(uuid, text) from public, anon;
grant execute on function public.cf_demo_switch_role(uuid, text) to authenticated;

alter publication supabase_realtime add table public.cf_appointments;
