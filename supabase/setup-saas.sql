-- OROM UGG: database for the three SaaS examples (Supportly, ClinicFlow, Ledgerly).
-- Run once in Supabase → SQL Editor on project rnaapworgmvbgvkskczt, or `supabase db push` from this repo.
-- Same content as supabase/migrations/*, in order. Does not touch public.leads.


-- ───────── 20261008033612_shared_demo_infra.sql ─────────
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


-- ───────── 20261008033642_supportly_schema.sql ─────────
create table public.sp_workspaces (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  name text not null,
  bot_name text not null default 'Ava',
  greeting text not null default 'Hi! How can I help you today?',
  tone text not null default 'friendly' check (tone in ('friendly','concise','formal')),
  brand_color text not null default '#6D5EF5',
  handoff_threshold real not null default 0.80 check (handoff_threshold between 0 and 1),
  created_at timestamptz not null default now()
);
create index sp_workspaces_owner_idx on public.sp_workspaces(owner_id);

create table public.sp_documents (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.sp_workspaces(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  source_type text not null default 'text' check (source_type in ('text','faq','url')),
  content text not null check (char_length(content) <= 60000),
  status text not null default 'processing' check (status in ('processing','ready','error')),
  chunk_count int not null default 0,
  created_at timestamptz not null default now()
);
create index sp_documents_ws_idx on public.sp_documents(workspace_id);

create table public.sp_chunks (
  id bigint generated always as identity primary key,
  workspace_id uuid not null references public.sp_workspaces(id) on delete cascade,
  document_id uuid not null references public.sp_documents(id) on delete cascade,
  idx int not null,
  content text not null,
  embedding extensions.vector(384) not null
);
create index sp_chunks_ws_idx on public.sp_chunks(workspace_id);
create index sp_chunks_doc_idx on public.sp_chunks(document_id);
create index sp_chunks_embedding_idx on public.sp_chunks using hnsw (embedding extensions.vector_ip_ops);

create table public.sp_conversations (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.sp_workspaces(id) on delete cascade,
  customer_name text not null default 'Visitor',
  customer_email text,
  channel text not null default 'widget' check (channel in ('widget','email','playground')),
  status text not null default 'bot' check (status in ('bot','needs_human','human','resolved')),
  csat int check (csat between 1 and 5),
  resolved_by text check (resolved_by in ('bot','agent')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index sp_conversations_ws_idx on public.sp_conversations(workspace_id, updated_at desc);

create table public.sp_messages (
  id bigint generated always as identity primary key,
  conversation_id uuid not null references public.sp_conversations(id) on delete cascade,
  workspace_id uuid not null references public.sp_workspaces(id) on delete cascade,
  role text not null check (role in ('customer','bot','agent','system')),
  content text not null check (char_length(content) <= 8000),
  sources jsonb not null default '[]'::jsonb,
  confidence real,
  created_at timestamptz not null default now()
);
create index sp_messages_conv_idx on public.sp_messages(conversation_id, created_at);
create index sp_messages_ws_idx on public.sp_messages(workspace_id);

-- templates for seeding demo workspaces (service role only)
create table public.sp_tpl_documents (
  id int primary key,
  title text not null,
  source_type text not null,
  content text not null
);
create table public.sp_tpl_chunks (
  id bigint generated always as identity primary key,
  tpl_document_id int not null references public.sp_tpl_documents(id) on delete cascade,
  idx int not null,
  content text not null,
  embedding extensions.vector(384) not null
);
create index sp_tpl_chunks_doc_idx on public.sp_tpl_chunks(tpl_document_id);
alter table public.sp_tpl_documents enable row level security;
alter table public.sp_tpl_chunks enable row level security;

-- membership helper
create or replace function public.sp_is_member(ws uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.sp_workspaces w where w.id = ws and w.owner_id = (select auth.uid()));
$$;
revoke execute on function public.sp_is_member(uuid) from public, anon;
grant execute on function public.sp_is_member(uuid) to authenticated;

alter table public.sp_workspaces enable row level security;
alter table public.sp_documents enable row level security;
alter table public.sp_chunks enable row level security;
alter table public.sp_conversations enable row level security;
alter table public.sp_messages enable row level security;

create policy sp_ws_select on public.sp_workspaces for select to authenticated using (owner_id = (select auth.uid()));
create policy sp_ws_insert on public.sp_workspaces for insert to authenticated with check (owner_id = (select auth.uid()));
create policy sp_ws_update on public.sp_workspaces for update to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy sp_ws_delete on public.sp_workspaces for delete to authenticated using (owner_id = (select auth.uid()));

create policy sp_docs_all on public.sp_documents for all to authenticated using ((select public.sp_is_member(workspace_id))) with check ((select public.sp_is_member(workspace_id)));
create policy sp_chunks_all on public.sp_chunks for all to authenticated using ((select public.sp_is_member(workspace_id))) with check ((select public.sp_is_member(workspace_id)));
create policy sp_conv_all on public.sp_conversations for all to authenticated using ((select public.sp_is_member(workspace_id))) with check ((select public.sp_is_member(workspace_id)));
create policy sp_msg_all on public.sp_messages for all to authenticated using ((select public.sp_is_member(workspace_id))) with check ((select public.sp_is_member(workspace_id)));

-- semantic search (invoker → RLS applies)
create or replace function public.sp_match_chunks(ws uuid, query_embedding extensions.vector(384), match_count int default 5)
returns table (id bigint, document_id uuid, title text, content text, similarity real)
language sql stable security invoker set search_path = '' as $$
  select c.id, c.document_id, d.title, c.content, (-(c.embedding operator(extensions.<#>) query_embedding))::real as similarity
  from public.sp_chunks c join public.sp_documents d on d.id = c.document_id
  where c.workspace_id = ws
  order by c.embedding operator(extensions.<#>) query_embedding
  limit least(match_count, 10);
$$;
revoke execute on function public.sp_match_chunks(uuid, extensions.vector, int) from public, anon;
grant execute on function public.sp_match_chunks(uuid, extensions.vector, int) to authenticated;

-- touch conversation on new message
create or replace function public.sp_touch_conversation()
returns trigger language plpgsql security invoker set search_path = '' as $$
begin
  update public.sp_conversations set updated_at = new.created_at where id = new.conversation_id;
  return new;
end $$;
create trigger sp_messages_touch after insert on public.sp_messages for each row execute function public.sp_touch_conversation();

-- seed a demo workspace from templates (service role only)
create or replace function public.sp_seed_workspace(uid uuid)
returns uuid language plpgsql security definer set search_path = '' as $$
declare ws uuid; d record; new_doc uuid;
begin
  insert into public.sp_workspaces (owner_id, name, bot_name, greeting)
  values (uid, 'Lumen Bikes', 'Ava', 'Hi! I''m Ava from Lumen Bikes. Ask me about orders, shipping, returns or your e-bike.')
  returning id into ws;
  for d in select * from public.sp_tpl_documents order by id loop
    insert into public.sp_documents (workspace_id, title, source_type, content, status, chunk_count, created_at)
    values (ws, d.title, d.source_type, d.content, 'ready',
            (select count(*) from public.sp_tpl_chunks t where t.tpl_document_id = d.id),
            now() - (d.id || ' days')::interval)
    returning id into new_doc;
    insert into public.sp_chunks (workspace_id, document_id, idx, content, embedding)
    select ws, new_doc, t.idx, t.content, t.embedding from public.sp_tpl_chunks t where t.tpl_document_id = d.id;
  end loop;
  return ws;
end $$;
revoke execute on function public.sp_seed_workspace(uuid) from public, anon, authenticated;
grant execute on function public.sp_seed_workspace(uuid) to service_role;


-- ───────── 20261008034156_enable_pg_net.sql ─────────
create extension if not exists pg_net;


-- ───────── 20261008041228_private_membership_helper.sql ─────────
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create or replace function private.sp_is_member(ws uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.sp_workspaces w where w.id = ws and w.owner_id = (select auth.uid()));
$$;
revoke execute on function private.sp_is_member(uuid) from public, anon;
grant execute on function private.sp_is_member(uuid) to authenticated;

alter policy sp_docs_all on public.sp_documents using ((select private.sp_is_member(workspace_id))) with check ((select private.sp_is_member(workspace_id)));
alter policy sp_chunks_all on public.sp_chunks using ((select private.sp_is_member(workspace_id))) with check ((select private.sp_is_member(workspace_id)));
alter policy sp_conv_all on public.sp_conversations using ((select private.sp_is_member(workspace_id))) with check ((select private.sp_is_member(workspace_id)));
alter policy sp_msg_all on public.sp_messages using ((select private.sp_is_member(workspace_id))) with check ((select private.sp_is_member(workspace_id)));

revoke execute on function public.sp_is_member(uuid) from authenticated, public, anon;


-- ───────── 20261008041458_supportly_realtime.sql ─────────
alter publication supabase_realtime add table public.sp_messages, public.sp_conversations;


-- ───────── 20261008042306_supportly_seed_brand_color.sql ─────────
alter table public.sp_workspaces alter column brand_color set default '#0b6e69';
create or replace function public.sp_seed_workspace(uid uuid)
returns uuid language plpgsql security definer set search_path = '' as $$
declare ws uuid; d record; new_doc uuid;
begin
  insert into public.sp_workspaces (owner_id, name, bot_name, greeting, brand_color)
  values (uid, 'Lumen Bikes', 'Ava', 'Hi! I''m Ava from Lumen Bikes. Ask me about orders, shipping, returns or your e-bike.', '#0b6e69')
  returning id into ws;
  for d in select * from public.sp_tpl_documents order by id loop
    insert into public.sp_documents (workspace_id, title, source_type, content, status, chunk_count, created_at)
    values (ws, d.title, d.source_type, d.content, 'ready',
            (select count(*) from public.sp_tpl_chunks t where t.tpl_document_id = d.id),
            now() - (d.id || ' days')::interval)
    returning id into new_doc;
    insert into public.sp_chunks (workspace_id, document_id, idx, content, embedding)
    select ws, new_doc, t.idx, t.content, t.embedding from public.sp_tpl_chunks t where t.tpl_document_id = d.id;
  end loop;
  return ws;
end $$;
revoke execute on function public.sp_seed_workspace(uuid) from public, anon, authenticated;
grant execute on function public.sp_seed_workspace(uuid) to service_role;


-- ───────── 20261008042905_clinicflow_schema.sql ─────────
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


-- ───────── 20261008042954_clinicflow_seed.sql ─────────
create or replace function public.cf_seed_clinic(uid uuid, tz text default 'America/New_York')
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  c uuid; me uuid; p2 uuid; p3 uuid;
  svc uuid[]; svc_min int[]; svc_price int[];
  pats uuid[];
  firsts text[] := array['Olivia','Liam','Emma','Noah','Ava','Ethan','Sophia','Mason','Isabella','Lucas','Mia','Henry','Amelia','James','Harper','Benjamin','Ella','Daniel','Grace','Jack','Chloe','Samuel','Lily','Owen','Zoe','Leo','Nora','Caleb','Hannah','Ryan','Aria','Nathan','Ruby','Adam','Clara','Felix','Maya','Isaac','Elena','Theo'];
  lasts text[] := array['Walker','Bennett','Hayes','Morris','Reed','Cooper','Brooks','Foster','Gray','Hughes','Price','Ward','Sullivan','Russell','Bryant','Fisher','Harper','Jordan','Kelly','Lawson','Mills','Nash','Owens','Palmer','Quinn','Ramos','Shaw','Tate','Vaughn','Weber','Young','Zimmer','Archer','Blake','Carter','Dalton','Ellis','Flynn','Garner','Hale'];
  notes text[] := array[
    'S: Lower back pain improving, 4/10 this week. O: Lumbar flexion full, mild tenderness L4-L5. A: Responding well. P: Continue core program, review in 2 weeks.',
    'S: Right knee stiff after running 10 km. O: Mild effusion, ROM 0-125. A: Patellofemoral irritation. P: Reduce mileage 30%, quad strengthening, ice after runs.',
    'S: Neck pain from desk work, headaches twice a week. O: Reduced rotation left, upper trap trigger points. A: Postural strain. P: Soft tissue, ergonomic advice, chin tucks daily.',
    'S: 6 weeks post ACL reconstruction, no swelling. O: ROM 0-120, quad lag resolved. A: On track. P: Progress to closed-chain strengthening, start stationary bike.',
    'S: Shoulder pain overhead, worse at night. O: Painful arc 80-120, positive Hawkins. A: Rotator cuff tendinopathy. P: Load management, isometrics, review in 1 week.',
    'S: Ankle sprain 10 days ago, walking without crutches. O: Swelling reduced, balance 15 s single leg. A: Grade 2 sprain, recovering. P: Proprioception drills, return-to-run plan.'];
  d date; t timestamptz; day_start timestamptz; day_end timestamptz;
  prac uuid; k int; s int; st text; a uuid; inv uuid; today date := (now() at time zone tz)::date;
  cur text;
begin
  perform setseed(0.31);
  cur := case when tz like 'Europe/London' then 'GBP' when tz like 'Europe/%' then 'EUR' when tz like 'America/Toronto' or tz like 'America/Vancouver' then 'CAD' else 'USD' end;
  insert into public.cf_clinics (name, currency, timezone, opens_at, closes_at) values ('Harbor Physio & Sports Clinic', cur, tz, 8, 18) returning id into c;

  insert into public.cf_members (clinic_id, user_id, name, title, role, color) values (c, uid, 'Dr. Alex Rivera', 'Physiotherapist, clinic owner', 'owner', '#0f766e') returning id into me;
  insert into public.cf_members (clinic_id, name, title, role, color) values (c, 'Sam Patel', 'Sports physiotherapist', 'practitioner', '#7c3aed') returning id into p2;
  insert into public.cf_members (clinic_id, name, title, role, color) values (c, 'Jordan Lee', 'Massage therapist', 'practitioner', '#d97706') returning id into p3;
  insert into public.cf_members (clinic_id, name, title, role, color, is_bookable) values (c, 'Riley Brooks', 'Front desk', 'front_desk', '#64748b', false);

  with ins as (
    insert into public.cf_services (clinic_id, name, duration_min, price_cents, color)
    values (c, 'Initial assessment', 60, 14000, '#0f766e'), (c, 'Follow-up session', 45, 9500, '#2563eb'),
           (c, 'Sports massage', 60, 11000, '#d97706'), (c, 'Dry needling', 30, 7500, '#db2777'),
           (c, 'Post-surgery rehab', 60, 13000, '#7c3aed'), (c, 'Telehealth check-in', 30, 6000, '#0891b2')
    returning id, duration_min, price_cents)
  select array_agg(id order by price_cents desc), array_agg(duration_min order by price_cents desc), array_agg(price_cents order by price_cents desc) into svc, svc_min, svc_price from ins;

  with ins as (
    insert into public.cf_patients (clinic_id, first_name, last_name, email, phone, date_of_birth, created_at)
    select c, firsts[i], lasts[i], lower(firsts[i] || '.' || lasts[i]) || '@example.com',
           '(555) 01' || lpad((i)::text, 2, '0') || '-' || lpad((1000 + i * 37)::text, 4, '0'),
           date '1958-01-01' + (random() * 20000)::int, now() - ((60 - i) || ' days')::interval
    from generate_series(1, 40) i returning id)
  select array_agg(id) into pats from ins;

  for d in select g::date from generate_series(today - 21, today + 10, interval '1 day') g loop
    continue when extract(isodow from d) > 5;
    foreach prac in array array[me, p2, p3] loop
      day_start := (d + time '09:00') at time zone tz;
      day_end := (d + time '17:00') at time zone tz;
      t := day_start;
      while t < day_end loop
        if random() < 0.32 then t := t + interval '30 minutes'; continue; end if;
        k := case when prac = p3 then (array[3,3,4])[1 + floor(random()*3)::int] else 1 + floor(random() * 6)::int end;
        exit when t + make_interval(mins => svc_min[k]) > day_end;
        st := case
          when t + make_interval(mins => svc_min[k]) < now() then (case when random() < 0.05 then 'no_show' when random() < 0.04 then 'cancelled' else 'completed' end)
          when t < now() then 'arrived'
          when random() < 0.55 then 'confirmed' else 'booked' end;
        insert into public.cf_appointments (clinic_id, patient_id, practitioner_id, service_id, starts_at, ends_at, status)
        values (c, pats[1 + floor(random() * 40)::int], prac, svc[k], t, t + make_interval(mins => svc_min[k]), st)
        returning id into a;
        if st = 'completed' then
          insert into public.cf_invoices (clinic_id, patient_id, appointment_id, number, status, issued_at, due_at, paid_at)
          select c, ap.patient_id, a, '',
                 case when t < now() - interval '5 days' and random() < 0.88 then 'paid' else 'sent' end,
                 (t at time zone tz)::date, (t at time zone tz)::date + 14, null
          from public.cf_appointments ap where ap.id = a
          returning id into inv;
          update public.cf_invoices set paid_at = t + make_interval(hours => 2 + floor(random() * 96)::int) where id = inv and status = 'paid';
          insert into public.cf_invoice_items (invoice_id, clinic_id, description, quantity, unit_cents)
          select inv, c, sv.name, 1, sv.price_cents from public.cf_services sv where sv.id = svc[k];
          if random() < 0.45 and prac <> p3 then
            insert into public.cf_clinical_notes (clinic_id, patient_id, appointment_id, author_id, body, created_at)
            select c, ap.patient_id, a, prac, notes[1 + floor(random() * 6)::int], ap.ends_at from public.cf_appointments ap where ap.id = a;
          end if;
        end if;
        t := t + make_interval(mins => svc_min[k]) + (case when random() < 0.3 then interval '15 minutes' else interval '0' end);
      end loop;
    end loop;
  end loop;
  -- a couple of invoices that went overdue
  update public.cf_invoices set status = 'sent', paid_at = null, due_at = issued_at + 14
  where id in (select id from public.cf_invoices where clinic_id = c and issued_at < today - 16 order by issued_at limit 3);
  return c;
end $$;
revoke execute on function public.cf_seed_clinic(uuid, text) from public, anon, authenticated;
grant execute on function public.cf_seed_clinic(uuid, text) to service_role;


-- ───────── 20261008043015_clinicflow_invoice_number_fix.sql ─────────
create or replace function public.cf_invoice_number()
returns trigger language plpgsql security definer set search_path = '' as $$
declare n int; prefix text := 'INV-' || to_char(new.issued_at, 'YYYY') || '-';
begin
  if new.number is null or new.number = '' then
    perform pg_advisory_xact_lock(hashtext(new.clinic_id::text || prefix));
    select coalesce(max(nullif(split_part(number, '-', 3), '')::int), 0) + 1 into n
      from public.cf_invoices where clinic_id = new.clinic_id and number like prefix || '%';
    new.number := prefix || lpad(n::text, 4, '0');
  end if;
  return new;
end $$;
revoke execute on function public.cf_invoice_number() from public, anon, authenticated;


-- ───────── 20261008043127_ledgerly_schema.sql ─────────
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


-- ───────── 20261008043210_ledgerly_seed.sql ─────────
create or replace function public.lg_seed_workspace(uid uuid, tz text default 'America/New_York')
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  ws uuid; cur text; today date := (now() at time zone tz)::date;
  cl uuid[]; pr uuid[]; rate int[]; inv uuid; i int; d date; m int; p int; mins int;
  descs text[][] := array[
    ['Homepage redesign','Design review call','Component library','Responsive fixes'],
    ['Checkout flow','Stripe integration','QA pass','Order emails'],
    ['Dashboard charts','API endpoints','Auth and roles','Bug fixes'],
    ['Brand workshop','Logo concepts','Brand guidelines','Client feedback round'],
    ['SEO audit','Content migration','Analytics setup','Performance tuning']];
begin
  perform setseed(0.27);
  cur := case when tz like 'Europe/London' then 'GBP' when tz like 'Europe/%' then 'EUR' when tz like 'America/Toronto' or tz like 'America/Vancouver' then 'CAD' else 'USD' end;
  insert into public.lg_workspaces (owner_id, name, currency, default_rate_cents, payment_terms_days)
  values (uid, 'Northlight Studio', cur, 9500, 14) returning id into ws;

  with ins as (
    insert into public.lg_clients (workspace_id, name, contact_name, email, country, created_at) values
      (ws, 'Fernwood Outdoor Co.', 'Megan Hollis', 'megan@fernwood.example', 'United States', now() - interval '200 days'),
      (ws, 'Bramble & Pine Bakery', 'Tom Whitaker', 'tom@brambleandpine.example', 'United Kingdom', now() - interval '170 days'),
      (ws, 'Kestrel Analytics', 'Priya Raman', 'priya@kestrel.example', 'Canada', now() - interval '150 days'),
      (ws, 'Maison Corail', 'Camille Laurent', 'camille@maisoncorail.example', 'France', now() - interval '120 days'),
      (ws, 'Tidewater Dental Group', 'Dr. Ben Okafor', 'ben@tidewater.example', 'United States', now() - interval '90 days'),
      (ws, 'Sundial Coffee Roasters', 'Ana Ruiz', 'ana@sundial.example', 'Spain', now() - interval '60 days'),
      (ws, 'Quarry Lane Architects', 'Henrik Dahl', 'henrik@quarrylane.example', 'Netherlands', now() - interval '30 days'),
      (ws, 'Orbit Fitness', 'Jess Moreno', 'jess@orbitfit.example', 'United States', now() - interval '12 days')
    returning id, created_at)
  select array_agg(id order by created_at) into cl from ins;

  with ins as (
    insert into public.lg_projects (workspace_id, client_id, name, status, hourly_rate_cents, budget_hours, created_at) values
      (ws, cl[1], 'Fernwood website refresh', 'active', 9500, 120, now() - interval '70 days'),
      (ws, cl[2], 'Online ordering', 'active', 9000, 80, now() - interval '50 days'),
      (ws, cl[3], 'Client dashboard', 'active', 11000, 160, now() - interval '65 days'),
      (ws, cl[4], 'Brand identity', 'done', 10500, 40, now() - interval '110 days'),
      (ws, cl[5], 'Site migration and SEO', 'paused', 9500, 60, now() - interval '40 days')
    returning id, hourly_rate_cents, created_at)
  select array_agg(id order by created_at desc), array_agg(hourly_rate_cents order by created_at desc) into pr, rate from ins;
  -- pr order: newest first -> [site migration(5), online ordering(2), client dashboard(3), website refresh(1), brand(4)]

  -- time entries over the last 8 weeks
  for d in select g::date from generate_series(today - 56, today, interval '1 day') g loop
    continue when extract(isodow from d) > 5;
    for i in 1..(1 + floor(random() * 3)::int) loop
      p := 1 + floor(random() * 4)::int; -- skip brand project (done) mostly
      if d < today - 40 and random() < 0.3 then p := 5; end if;
      mins := (array[45, 60, 90, 120, 150, 180, 240])[1 + floor(random() * 7)::int];
      insert into public.lg_time_entries (workspace_id, project_id, description, started_at, minutes, billable)
      values (ws, pr[p], descs[1 + floor(random() * 5)::int][1 + floor(random() * 4)::int],
              (d + time '09:00' + make_interval(mins => i * 150)) at time zone tz, mins, random() > 0.1);
    end loop;
  end loop;

  -- invoices for the previous 6 months (billing older time)
  for m in 1..6 loop
    for p in 1..array_length(pr, 1) loop
      continue when random() < 0.35;
      insert into public.lg_invoices (workspace_id, client_id, status, issued_at, due_at, paid_at)
      select ws, pj.client_id,
             case when m = 1 then 'sent' else 'paid' end,
             (date_trunc('month', today) - make_interval(months => m - 1))::date + 2,
             (date_trunc('month', today) - make_interval(months => m - 1))::date + 16,
             case when m = 1 then null else ((date_trunc('month', today) - make_interval(months => m - 1))::date + 6 + floor(random() * 14)::int)::timestamptz end
      from public.lg_projects pj where pj.id = pr[p]
      returning id into inv;
      insert into public.lg_invoice_lines (invoice_id, workspace_id, description, quantity, unit_cents, position)
      select inv, ws, pj.name || ': ' || to_char(date_trunc('month', today) - make_interval(months => m), 'FMMonth') || ' work',
             (10 + floor(random() * 30))::numeric, pj.hourly_rate_cents, 0
      from public.lg_projects pj where pj.id = pr[p];
    end loop;
  end loop;
  -- bill time older than the start of the month, so this month's time stays unbilled
  update public.lg_time_entries t set invoice_id = (select i2.id from public.lg_invoices i2 join public.lg_projects pj on pj.client_id = i2.client_id where pj.id = t.project_id and i2.workspace_id = ws order by i2.issued_at desc limit 1)
  where t.workspace_id = ws and t.started_at < date_trunc('month', today) and t.billable;

  -- make the overdue story concrete: two invoices from last month still unpaid
  update public.lg_invoices set status = 'sent', paid_at = null
  where id in (select id from public.lg_invoices where workspace_id = ws and issued_at < date_trunc('month', today) order by issued_at desc limit 2);
  -- one draft ready to send
  insert into public.lg_invoices (workspace_id, client_id, status, issued_at, due_at) values (ws, cl[6], 'draft', today, today + 14) returning id into inv;
  insert into public.lg_invoice_lines (invoice_id, workspace_id, description, quantity, unit_cents, position) values
    (inv, ws, 'Packaging label design', 1, 120000, 0), (inv, ws, 'Print-ready files and proofs', 6, 9500, 1);

  insert into public.lg_deals (workspace_id, client_id, title, value_cents, stage, position, expected_close) values
    (ws, cl[8], 'Member app MVP', 1800000, 'proposal', 1, today + 12),
    (ws, cl[7], 'Portfolio site and CMS', 950000, 'qualified', 1, today + 25),
    (ws, cl[6], 'Wholesale ordering portal', 1400000, 'lead', 1, today + 45),
    (ws, cl[3], 'Dashboard phase 2', 2200000, 'proposal', 2, today + 9),
    (ws, cl[1], 'Retainer: monthly updates', 480000, 'won', 1, today - 5),
    (ws, cl[5], 'Online booking widget', 650000, 'qualified', 2, today + 18),
    (ws, null, 'Inbound: museum exhibition site', 1200000, 'lead', 2, today + 60),
    (ws, cl[2], 'Loyalty program pages', 300000, 'lost', 1, today - 20),
    (ws, cl[4], 'E-commerce launch', 1600000, 'won', 2, today - 30),
    (ws, null, 'Referral: law firm intranet', 900000, 'lead', 3, today + 50);

  perform public.lg_queue_reminders(ws);
  return ws;
end $$;
revoke execute on function public.lg_seed_workspace(uuid, text) from public, anon, authenticated;
grant execute on function public.lg_seed_workspace(uuid, text) to service_role;


-- ───────── 20261008043243_ledgerly_reminders_fix.sql ─────────
create or replace function public.lg_queue_reminders(only_ws uuid default null)
returns integer language plpgsql security definer set search_path = '' as $$
declare r record; n int := 0; v_step int; days_over int; v_tone text; subj text; v_body text; amount text;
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
    v_step := (select count(*) from unnest(r.reminder_days) d where d <= days_over);
    continue when v_step = 0 or exists (select 1 from public.lg_reminders x where x.invoice_id = r.id and x.step = v_step);
    v_tone := case when v_step >= 3 then 'final' when v_step = 2 then 'firm' else 'gentle' end;
    amount := to_char(r.total_cents / 100.0, 'FM999,999,990.00') || ' ' || r.currency;
    subj := case v_tone when 'gentle' then 'Friendly reminder: invoice ' || r.number
                        when 'firm' then 'Invoice ' || r.number || ' is ' || days_over || ' days overdue'
                        else 'Final notice: invoice ' || r.number end;
    v_body := 'Hi ' || coalesce(nullif(split_part(r.contact_name, ' ', 1), ''), r.client_name) || E',\n\n' ||
      case v_tone
        when 'gentle' then 'A quick note that invoice ' || r.number || ' for ' || amount || ' was due on ' || to_char(r.due_at, 'FMMonth FMDD') || '. If payment is already on its way, thank you, and please ignore this email.'
        when 'firm' then 'Invoice ' || r.number || ' for ' || amount || ' is now ' || days_over || ' days past its due date. Could you let me know when payment is scheduled?'
        else 'Invoice ' || r.number || ' for ' || amount || ' is ' || days_over || ' days overdue. Please arrange payment within 7 days, or reply so we can agree on a plan.' end ||
      E'\n\nThank you,\n' || r.ws_name;
    insert into public.lg_reminders (workspace_id, invoice_id, step, tone, to_email, subject, body)
    values (r.workspace_id, r.id, v_step, v_tone, r.email, subj, v_body);
    n := n + 1;
  end loop;
  return n;
end $$;
revoke execute on function public.lg_queue_reminders(uuid) from public, anon, authenticated;


-- ───────── 20261008043312_ledgerly_reminders_as_of.sql ─────────
create or replace function public.lg_queue_reminders_at(as_of date, only_ws uuid default null)
returns integer language plpgsql security definer set search_path = '' as $$
declare r record; n int := 0; v_step int; days_over int; v_tone text; subj text; v_body text; amount text;
begin
  for r in
    select i.*, w.reminder_days, w.name as ws_name, w.currency, c.name as client_name, c.contact_name, c.email
    from public.lg_invoices i
    join public.lg_workspaces w on w.id = i.workspace_id
    join public.lg_clients c on c.id = i.client_id
    where i.status = 'sent' and i.due_at < as_of and w.reminders_enabled
      and (only_ws is null or i.workspace_id = only_ws)
  loop
    days_over := as_of - r.due_at;
    v_step := (select count(*) from unnest(r.reminder_days) d where d <= days_over);
    continue when v_step = 0 or exists (select 1 from public.lg_reminders x where x.invoice_id = r.id and x.step = v_step);
    v_tone := case when v_step >= 3 then 'final' when v_step = 2 then 'firm' else 'gentle' end;
    amount := to_char(r.total_cents / 100.0, 'FM999,999,990.00') || ' ' || r.currency;
    subj := case v_tone when 'gentle' then 'Friendly reminder: invoice ' || r.number
                        when 'firm' then 'Invoice ' || r.number || ' is ' || days_over || ' days overdue'
                        else 'Final notice: invoice ' || r.number end;
    v_body := 'Hi ' || coalesce(nullif(split_part(r.contact_name, ' ', 1), ''), r.client_name) || E',\n\n' ||
      case v_tone
        when 'gentle' then 'A quick note that invoice ' || r.number || ' for ' || amount || ' was due on ' || to_char(r.due_at, 'FMMonth FMDD') || '. If payment is already on its way, thank you, and please ignore this email.'
        when 'firm' then 'Invoice ' || r.number || ' for ' || amount || ' is now ' || days_over || ' days past its due date. Could you let me know when payment is scheduled?'
        else 'Invoice ' || r.number || ' for ' || amount || ' is ' || days_over || ' days overdue. Please arrange payment within 7 days, or reply so we can agree on a plan.' end ||
      E'\n\nThank you,\n' || r.ws_name;
    insert into public.lg_reminders (workspace_id, invoice_id, step, tone, to_email, subject, body, sent_at)
    values (r.workspace_id, r.id, v_step, v_tone, r.email, subj, v_body,
            case when as_of = current_date then now() else (as_of + time '08:05')::timestamptz end);
    n := n + 1;
  end loop;
  return n;
end $$;
revoke execute on function public.lg_queue_reminders_at(date, uuid) from public, anon, authenticated;

create or replace function public.lg_queue_reminders(only_ws uuid default null)
returns integer language sql security definer set search_path = '' as $$
  select public.lg_queue_reminders_at(current_date, only_ws);
$$;
revoke execute on function public.lg_queue_reminders(uuid) from public, anon, authenticated;


-- ───────── 20261008043352_ledgerly_seed_order_and_history.sql ─────────
do $mig$
declare src text;
begin
  src := pg_get_functiondef('public.lg_seed_workspace(uuid,text)'::regprocedure);
  src := replace(src, 'for m in 1..6 loop', 'for m in reverse 6..1 loop');
  src := replace(src, '  perform public.lg_queue_reminders(ws);',
    '  for d in select g::date from generate_series(today - 45, today, interval ''1 day'') g loop' || chr(10) ||
    '    perform public.lg_queue_reminders_at(d, ws);' || chr(10) ||
    '  end loop;');
  execute src;
end $mig$;
revoke execute on function public.lg_seed_workspace(uuid, text) from public, anon, authenticated;
grant execute on function public.lg_seed_workspace(uuid, text) to service_role;


-- ───────── 20261008063912_ledgerly_seed_no_future_time.sql ─────────
do $mig$
declare src text;
begin
  src := pg_get_functiondef('public.lg_seed_workspace(uuid,text)'::regprocedure);
  if position('series(today - 56, today, interval' in src) = 0 then
    raise exception 'seed pattern not found';
  end if;
  src := replace(src, 'series(today - 56, today, interval', 'series(today - 56, today - 1, interval');
  execute src;
end $mig$;
revoke execute on function public.lg_seed_workspace(uuid, text) from public, anon, authenticated;


-- ───────── 20261023065755_saas_plans_and_clinic_details.sql ─────────
-- Plans live in the database instead of the visitor's browser.
alter table public.sp_workspaces
  add column if not exists plan text not null default 'growth' constraint sp_workspaces_plan_check check (plan in ('starter', 'growth', 'scale'));
alter table public.lg_workspaces
  add column if not exists plan text not null default 'pro' constraint lg_workspaces_plan_check check (plan in ('free', 'pro', 'studio'));

-- Clinic details the owner can edit (shown on invoices).
alter table public.cf_clinics
  add column if not exists plan text not null default 'clinic' constraint cf_clinics_plan_check check (plan in ('solo', 'clinic', 'group')),
  add column if not exists address text not null default '' constraint cf_clinics_address_len check (length(address) <= 200),
  add column if not exists phone text not null default '' constraint cf_clinics_phone_len check (length(phone) <= 40),
  add column if not exists email text not null default '' constraint cf_clinics_email_len check (length(email) <= 254),
  add column if not exists payment_terms_days smallint not null default 14 constraint cf_clinics_terms_check check (payment_terms_days between 0 and 90);

alter table public.cf_clinics add constraint cf_clinics_hours_order check (closes_at > opens_at) not valid;
alter table public.cf_services add constraint cf_services_name_len check (length(trim(name)) between 1 and 80) not valid;

-- Invoice due dates follow the clinic's payment terms, counted from the invoice date.
create or replace function public.cf_invoice_number()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare n int; prefix text := 'INV-' || to_char(new.issued_at, 'YYYY') || '-'; terms int;
begin
  if new.number is null or new.number = '' then
    perform pg_advisory_xact_lock(hashtext(new.clinic_id::text || prefix));
    select coalesce(max(nullif(split_part(number, '-', 3), '')::int), 0) + 1 into n
      from public.cf_invoices where clinic_id = new.clinic_id and number like prefix || '%';
    new.number := prefix || lpad(n::text, 4, '0');
  end if;
  if new.due_at is null then
    select c.payment_terms_days into terms from public.cf_clinics c where c.id = new.clinic_id;
    new.due_at := new.issued_at + coalesce(terms, 14);
  end if;
  return new;
end $$;
alter table public.cf_invoices alter column due_at drop default;

-- The plan only changes through the *_set_plan functions, which check usage against the new limits.
revoke update on public.sp_workspaces from anon, authenticated;
grant update (name, bot_name, greeting, tone, brand_color, handoff_threshold) on public.sp_workspaces to authenticated;
revoke update on public.cf_clinics from anon, authenticated;
grant update (name, currency, timezone, opens_at, closes_at, address, phone, email, payment_terms_days) on public.cf_clinics to authenticated;
revoke update on public.lg_workspaces from anon, authenticated;
grant update (name, currency, default_rate_cents, payment_terms_days, reminders_enabled, reminder_days) on public.lg_workspaces to authenticated;


-- ───────── 20261023070544_saas_teams_roles_and_invites.sql ─────────
-- ============================================================ shared
create or replace function private.valid_email(e text)
returns boolean language sql immutable set search_path = '' as $$
  select e is not null and length(e) <= 254 and e ~* '^[^@[:space:]]+@[^@[:space:]]+\.[a-z]{2,}$';
$$;

-- ============================================================ Supportly: teammates
create table public.sp_members (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.sp_workspaces(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (length(trim(name)) between 1 and 80),
  email text not null default '' check (length(email) <= 254),
  role text not null check (role in ('admin', 'agent')),
  created_at timestamptz not null default now(),
  unique (workspace_id, user_id)
);
create index sp_members_user_idx on public.sp_members (user_id);
alter table public.sp_members enable row level security;

create table public.sp_invites (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.sp_workspaces(id) on delete cascade,
  email text not null check (length(email) <= 254),
  role text not null check (role in ('admin', 'agent')),
  token uuid not null unique default gen_random_uuid(),
  invited_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '7 days',
  accepted_at timestamptz,
  accepted_by uuid references auth.users(id) on delete set null
);
create index sp_invites_ws_idx on public.sp_invites (workspace_id);
alter table public.sp_invites enable row level security;

create or replace function private.sp_role(ws uuid)
returns text language sql stable security definer set search_path = '' as $$
  select coalesce(
    (select 'owner'::text from public.sp_workspaces w where w.id = ws and w.owner_id = (select auth.uid())),
    (select m.role from public.sp_members m where m.workspace_id = ws and m.user_id = (select auth.uid()) limit 1));
$$;
-- Every sp_* policy calls this, so teammates now see the workspace data too.
create or replace function private.sp_is_member(ws uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select private.sp_role(ws) is not null;
$$;
create or replace function public.sp_is_member(ws uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select private.sp_role(ws) is not null;
$$;

alter policy sp_ws_select on public.sp_workspaces using ((select private.sp_is_member(id)));
alter policy sp_ws_update on public.sp_workspaces
  using (coalesce((select private.sp_role(id)), '') in ('owner', 'admin'))
  with check (coalesce((select private.sp_role(id)), '') in ('owner', 'admin'));

create policy sp_members_select on public.sp_members for select to authenticated
  using ((select private.sp_is_member(workspace_id)));
create policy sp_members_update on public.sp_members for update to authenticated
  using (coalesce((select private.sp_role(workspace_id)), '') in ('owner', 'admin'))
  with check (coalesce((select private.sp_role(workspace_id)), '') in ('owner', 'admin'));
create policy sp_members_remove on public.sp_members for delete to authenticated
  using (user_id = (select auth.uid()) or coalesce((select private.sp_role(workspace_id)), '') in ('owner', 'admin'));

create policy sp_invites_select on public.sp_invites for select to authenticated
  using (coalesce((select private.sp_role(workspace_id)), '') in ('owner', 'admin'));
create policy sp_invites_revoke on public.sp_invites for delete to authenticated
  using (coalesce((select private.sp_role(workspace_id)), '') in ('owner', 'admin'));

-- ============================================================ Ledgerly: collaborators and accountants
create table public.lg_members (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.lg_workspaces(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (length(trim(name)) between 1 and 80),
  email text not null default '' check (length(email) <= 254),
  role text not null check (role in ('collaborator', 'accountant')),
  created_at timestamptz not null default now(),
  unique (workspace_id, user_id)
);
create index lg_members_user_idx on public.lg_members (user_id);
alter table public.lg_members enable row level security;

create table public.lg_invites (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.lg_workspaces(id) on delete cascade,
  email text not null check (length(email) <= 254),
  role text not null check (role in ('collaborator', 'accountant')),
  token uuid not null unique default gen_random_uuid(),
  invited_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '7 days',
  accepted_at timestamptz,
  accepted_by uuid references auth.users(id) on delete set null
);
create index lg_invites_ws_idx on public.lg_invites (workspace_id);
alter table public.lg_invites enable row level security;

create or replace function private.lg_role(ws uuid)
returns text language sql stable security definer set search_path = '' as $$
  select coalesce(
    (select 'owner'::text from public.lg_workspaces w where w.id = ws and w.owner_id = (select auth.uid())),
    (select m.role from public.lg_members m where m.workspace_id = ws and m.user_id = (select auth.uid()) limit 1));
$$;
create or replace function private.lg_can_read(ws uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select private.lg_role(ws) is not null;
$$;
create or replace function private.lg_can_write(ws uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce(private.lg_role(ws), '') in ('owner', 'collaborator');
$$;
-- The existing lg_* write policies (FOR ALL) call lg_is_owner: it now means "may edit" (owner or collaborator).
-- Read access for accountants comes from the extra SELECT policies below.
create or replace function private.lg_is_owner(ws uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce(private.lg_role(ws), '') in ('owner', 'collaborator');
$$;

create policy lg_ws_member_select on public.lg_workspaces for select to authenticated
  using ((select private.lg_can_read(id)));
create policy lg_clients_read on public.lg_clients for select to authenticated using ((select private.lg_can_read(workspace_id)));
create policy lg_deals_read on public.lg_deals for select to authenticated using ((select private.lg_can_read(workspace_id)));
create policy lg_projects_read on public.lg_projects for select to authenticated using ((select private.lg_can_read(workspace_id)));
create policy lg_invoices_read on public.lg_invoices for select to authenticated using ((select private.lg_can_read(workspace_id)));
create policy lg_lines_read on public.lg_invoice_lines for select to authenticated using ((select private.lg_can_read(workspace_id)));
create policy lg_time_read on public.lg_time_entries for select to authenticated using ((select private.lg_can_read(workspace_id)));
alter policy lg_reminders_read on public.lg_reminders using ((select private.lg_can_read(workspace_id)));

create policy lg_members_select on public.lg_members for select to authenticated
  using ((select private.lg_can_read(workspace_id)));
create policy lg_members_update on public.lg_members for update to authenticated
  using ((select private.lg_role(workspace_id)) = 'owner') with check ((select private.lg_role(workspace_id)) = 'owner');
create policy lg_members_remove on public.lg_members for delete to authenticated
  using (user_id = (select auth.uid()) or (select private.lg_role(workspace_id)) = 'owner');

create policy lg_invites_select on public.lg_invites for select to authenticated
  using ((select private.lg_role(workspace_id)) = 'owner');
create policy lg_invites_revoke on public.lg_invites for delete to authenticated
  using ((select private.lg_role(workspace_id)) = 'owner');

-- ============================================================ ClinicFlow: sign-ins for staff
alter table public.cf_members add column if not exists email text not null default '' check (length(email) <= 254);

create table public.cf_invites (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null references public.cf_clinics(id) on delete cascade,
  member_id uuid references public.cf_members(id) on delete cascade,
  email text not null check (length(email) <= 254),
  role text not null check (role in ('practitioner', 'front_desk')),
  token uuid not null unique default gen_random_uuid(),
  invited_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '7 days',
  accepted_at timestamptz,
  accepted_by uuid references auth.users(id) on delete set null
);
create index cf_invites_clinic_idx on public.cf_invites (clinic_id);
alter table public.cf_invites enable row level security;

create policy cf_invites_select on public.cf_invites for select to authenticated
  using ((select private.cf_role(clinic_id)) = 'owner');
create policy cf_invites_revoke on public.cf_invites for delete to authenticated
  using ((select private.cf_role(clinic_id)) = 'owner');

-- ============================================================ invitations (seat limits checked here; expired ones no longer count)
create or replace function public.sp_invite(ws uuid, p_email text, p_role text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare em text := lower(trim(coalesce(p_email, ''))); lim int; used int; tok uuid;
begin
  if coalesce(private.sp_role(ws), '') not in ('owner', 'admin') then
    raise exception 'Only the owner or an admin can invite people.' using errcode = '42501';
  end if;
  if coalesce(p_role, '') not in ('admin', 'agent') then raise exception 'Pick a role for this person.' using errcode = '22023'; end if;
  if not private.valid_email(em) then raise exception 'Enter a valid email address.' using errcode = '22023'; end if;
  if exists (select 1 from public.sp_members m where m.workspace_id = ws and lower(m.email) = em)
     or exists (select 1 from public.sp_workspaces w join auth.users u on u.id = w.owner_id where w.id = ws and lower(u.email) = em) then
    raise exception 'This person is already on the team.' using errcode = '23505';
  end if;
  if exists (select 1 from public.sp_invites i where i.workspace_id = ws and lower(i.email) = em and i.accepted_at is null and i.expires_at > now()) then
    raise exception 'This person already has an invitation.' using errcode = '23505';
  end if;
  select case w.plan when 'starter' then 1 when 'growth' then 5 end into lim from public.sp_workspaces w where w.id = ws;
  used := 1 + (select count(*) from public.sp_members m where m.workspace_id = ws)
            + (select count(*) from public.sp_invites i where i.workspace_id = ws and i.accepted_at is null and i.expires_at > now());
  if lim is not null and used >= lim then
    raise exception 'Every seat on your plan is in use. Change plan to invite more people.' using errcode = 'P0001';
  end if;
  insert into public.sp_invites (workspace_id, email, role, invited_by) values (ws, em, p_role, (select auth.uid())) returning token into tok;
  return tok;
end $$;

create or replace function public.lg_invite(ws uuid, p_email text, p_role text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare em text := lower(trim(coalesce(p_email, ''))); lim int; used int; tok uuid;
begin
  if private.lg_role(ws) is distinct from 'owner' then
    raise exception 'Only the owner can invite people.' using errcode = '42501';
  end if;
  if coalesce(p_role, '') not in ('collaborator', 'accountant') then raise exception 'Pick a role for this person.' using errcode = '22023'; end if;
  if not private.valid_email(em) then raise exception 'Enter a valid email address.' using errcode = '22023'; end if;
  if exists (select 1 from public.lg_members m where m.workspace_id = ws and lower(m.email) = em)
     or exists (select 1 from public.lg_workspaces w join auth.users u on u.id = w.owner_id where w.id = ws and lower(u.email) = em) then
    raise exception 'This person is already on the team.' using errcode = '23505';
  end if;
  if exists (select 1 from public.lg_invites i where i.workspace_id = ws and lower(i.email) = em and i.accepted_at is null and i.expires_at > now()) then
    raise exception 'This person already has an invitation.' using errcode = '23505';
  end if;
  select case w.plan when 'studio' then 5 else 1 end into lim from public.lg_workspaces w where w.id = ws;
  used := 1 + (select count(*) from public.lg_members m where m.workspace_id = ws)
            + (select count(*) from public.lg_invites i where i.workspace_id = ws and i.accepted_at is null and i.expires_at > now());
  if used >= lim then
    raise exception 'Every seat on your plan is in use. Change plan to invite more people.' using errcode = 'P0001';
  end if;
  insert into public.lg_invites (workspace_id, email, role, invited_by) values (ws, em, p_role, (select auth.uid())) returning token into tok;
  return tok;
end $$;

create or replace function public.cf_invite(c uuid, p_email text, p_role text, p_member uuid default null)
returns uuid language plpgsql security definer set search_path = '' as $$
declare em text := lower(trim(coalesce(p_email, ''))); pl text; staff_lim int; prac_lim int; staff int; prac int; tok uuid;
begin
  if private.cf_role(c) is distinct from 'owner' then
    raise exception 'Only the clinic owner can invite people.' using errcode = '42501';
  end if;
  if coalesce(p_role, '') not in ('practitioner', 'front_desk') then raise exception 'Pick a role for this person.' using errcode = '22023'; end if;
  if not private.valid_email(em) then raise exception 'Enter a valid email address.' using errcode = '22023'; end if;
  if exists (select 1 from public.cf_members m where m.clinic_id = c and m.user_id is not null and lower(m.email) = em) then
    raise exception 'This person already has a sign-in for the clinic.' using errcode = '23505';
  end if;
  if p_member is not null and not exists (select 1 from public.cf_members m where m.id = p_member and m.clinic_id = c and m.user_id is null) then
    raise exception 'That team member already has a sign-in.' using errcode = '22023';
  end if;
  if exists (select 1 from public.cf_invites i where i.clinic_id = c and i.accepted_at is null and i.expires_at > now()
             and (lower(i.email) = em or (p_member is not null and i.member_id = p_member))) then
    raise exception 'This person already has an invitation.' using errcode = '23505';
  end if;
  if p_member is null then
    select cl.plan into pl from public.cf_clinics cl where cl.id = c;
    staff_lim := case pl when 'solo' then 2 when 'clinic' then 10 end;
    prac_lim := case pl when 'solo' then 1 when 'clinic' then 5 else 20 end;
    staff := (select count(*) from public.cf_members m where m.clinic_id = c)
           + (select count(*) from public.cf_invites i where i.clinic_id = c and i.member_id is null and i.accepted_at is null and i.expires_at > now());
    if staff_lim is not null and staff >= staff_lim then
      raise exception 'Every seat on your plan is in use. Change plan to add more people.' using errcode = 'P0001';
    end if;
    if p_role = 'practitioner' then
      prac := (select count(*) from public.cf_members m where m.clinic_id = c and m.is_bookable)
            + (select count(*) from public.cf_invites i where i.clinic_id = c and i.member_id is null and i.role = 'practitioner' and i.accepted_at is null and i.expires_at > now());
      if prac >= prac_lim then
        raise exception 'Your plan has no room for another bookable practitioner. Change plan first.' using errcode = 'P0001';
      end if;
    end if;
  end if;
  insert into public.cf_invites (clinic_id, member_id, email, role, invited_by) values (c, p_member, em, p_role, (select auth.uid())) returning token into tok;
  return tok;
end $$;

-- ============================================================ plan changes (usage checked against the new limits)
create or replace function public.sp_set_plan(ws uuid, p_plan text)
returns void language plpgsql security definer set search_path = '' as $$
declare seats int; articles int; answers int; l_seats int; l_articles int; l_answers int; label text;
begin
  if coalesce(private.sp_role(ws), '') not in ('owner', 'admin') then
    raise exception 'Only the owner or an admin can change the plan.' using errcode = '42501';
  end if;
  if coalesce(p_plan, '') not in ('starter', 'growth', 'scale') then raise exception 'Unknown plan.' using errcode = '22023'; end if;
  label := initcap(p_plan);
  l_seats := case p_plan when 'starter' then 1 when 'growth' then 5 end;
  l_articles := case p_plan when 'starter' then 10 when 'growth' then 200 end;
  l_answers := case p_plan when 'starter' then 100 when 'growth' then 2000 else 10000 end;
  seats := 1 + (select count(*) from public.sp_members m where m.workspace_id = ws)
             + (select count(*) from public.sp_invites i where i.workspace_id = ws and i.accepted_at is null and i.expires_at > now());
  articles := (select count(*) from public.sp_documents d where d.workspace_id = ws);
  answers := (select count(*) from public.sp_messages m where m.workspace_id = ws and m.role = 'bot' and m.created_at >= date_trunc('month', now()));
  if l_seats is not null and seats > l_seats then
    raise exception 'The % plan allows % teammate(s) and you have % (including invitations).', label, l_seats, seats using errcode = 'P0001';
  end if;
  if l_articles is not null and articles > l_articles then
    raise exception 'The % plan allows % help articles and you have %.', label, l_articles, articles using errcode = 'P0001';
  end if;
  if answers > l_answers then
    raise exception 'The % plan allows % AI answers a month and % have been used this month.', label, l_answers, answers using errcode = 'P0001';
  end if;
  update public.sp_workspaces set plan = p_plan where id = ws;
end $$;

create or replace function public.cf_set_plan(c uuid, p_plan text)
returns void language plpgsql security definer set search_path = '' as $$
declare staff int; prac int; l_staff int; l_prac int; label text;
begin
  if private.cf_role(c) is distinct from 'owner' then
    raise exception 'Only the clinic owner can change the plan.' using errcode = '42501';
  end if;
  if coalesce(p_plan, '') not in ('solo', 'clinic', 'group') then raise exception 'Unknown plan.' using errcode = '22023'; end if;
  label := initcap(p_plan);
  l_staff := case p_plan when 'solo' then 2 when 'clinic' then 10 end;
  l_prac := case p_plan when 'solo' then 1 when 'clinic' then 5 else 20 end;
  staff := (select count(*) from public.cf_members m where m.clinic_id = c)
         + (select count(*) from public.cf_invites i where i.clinic_id = c and i.member_id is null and i.accepted_at is null and i.expires_at > now());
  prac := (select count(*) from public.cf_members m where m.clinic_id = c and m.is_bookable);
  if l_staff is not null and staff > l_staff then
    raise exception 'The % plan allows % team members and you have % (including invitations).', label, l_staff, staff using errcode = 'P0001';
  end if;
  if prac > l_prac then
    raise exception 'The % plan allows % bookable practitioner(s) and you have %.', label, l_prac, prac using errcode = 'P0001';
  end if;
  update public.cf_clinics set plan = p_plan where id = c;
end $$;

create or replace function public.lg_set_plan(ws uuid, p_plan text)
returns void language plpgsql security definer set search_path = '' as $$
declare seats int; clients int; l_seats int; l_clients int; label text;
begin
  if private.lg_role(ws) is distinct from 'owner' then
    raise exception 'Only the owner can change the plan.' using errcode = '42501';
  end if;
  if coalesce(p_plan, '') not in ('free', 'pro', 'studio') then raise exception 'Unknown plan.' using errcode = '22023'; end if;
  label := initcap(p_plan);
  l_seats := case p_plan when 'studio' then 5 else 1 end;
  l_clients := case p_plan when 'free' then 3 end;
  seats := 1 + (select count(*) from public.lg_members m where m.workspace_id = ws)
             + (select count(*) from public.lg_invites i where i.workspace_id = ws and i.accepted_at is null and i.expires_at > now());
  clients := (select count(*) from public.lg_clients cl where cl.workspace_id = ws);
  if seats > l_seats then
    raise exception 'The % plan allows % team member(s) and you have % (including invitations).', label, l_seats, seats using errcode = 'P0001';
  end if;
  if l_clients is not null and clients > l_clients then
    raise exception 'The % plan allows % clients and you have %.', label, l_clients, clients using errcode = 'P0001';
  end if;
  update public.lg_workspaces set plan = p_plan where id = ws;
end $$;

revoke execute on function public.sp_invite(uuid, text, text), public.lg_invite(uuid, text, text), public.cf_invite(uuid, text, text, uuid),
  public.sp_set_plan(uuid, text), public.cf_set_plan(uuid, text), public.lg_set_plan(uuid, text) from public, anon;
grant execute on function public.sp_invite(uuid, text, text), public.lg_invite(uuid, text, text), public.cf_invite(uuid, text, text, uuid),
  public.sp_set_plan(uuid, text), public.cf_set_plan(uuid, text), public.lg_set_plan(uuid, text) to authenticated;


-- ───────── 20261023070702_cf_clinic_owner_cascade.sql ─────────
-- A clinic now belongs to the account that created it: when that account goes (demo expiry or
-- "delete my account"), the clinic and everything in it go too, instead of being left behind.
alter table public.cf_clinics add column if not exists owner_id uuid references auth.users(id) on delete cascade;
create index if not exists cf_clinics_owner_idx on public.cf_clinics (owner_id);

create or replace function private.cf_set_clinic_owner()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.role = 'owner' and new.user_id is not null then
    update public.cf_clinics set owner_id = new.user_id where id = new.clinic_id and owner_id is null;
  end if;
  return new;
end $$;

create trigger cf_members_set_owner after insert on public.cf_members
  for each row execute function private.cf_set_clinic_owner();

update public.cf_clinics c set owner_id = m.user_id
  from public.cf_members m
  where m.clinic_id = c.id and m.role = 'owner' and m.user_id is not null and c.owner_id is null;


-- ───────── 20261023072205_saas_team_integrity.sql ─────────
-- Team integrity for the three Studio SaaS apps.
-- Sign-ins are linked to a workspace only through invitations (account edge function, service role),
-- a clinic always keeps its one owner, and plan limits also apply when someone is made bookable.

-- 1. Team, invitation and workspace rows: browsers can only change what the settings screens edit.
revoke insert, update on public.cf_members from authenticated;
grant update (name, title, role, color, is_bookable) on public.cf_members to authenticated;

revoke insert, update on public.sp_members, public.lg_members from authenticated;
grant update (role) on public.sp_members, public.lg_members to authenticated;

revoke insert, update on public.sp_invites, public.lg_invites, public.cf_invites from authenticated;
revoke insert on public.sp_workspaces, public.lg_workspaces, public.cf_clinics from authenticated;

-- 2. Clinic staff guard (direct edits only; account set-up, invitations and demo role previews run as other roles).
create or replace function private.cf_member_guard() returns trigger
language plpgsql set search_path = '' as $$
declare pl text; lim int; n int;
begin
  if current_user::text <> 'authenticated' then
    return coalesce(new, old);
  end if;
  if tg_op = 'DELETE' then
    if old.role = 'owner' then
      raise exception 'The clinic owner can''t be removed.' using errcode = '22023';
    end if;
    return old;
  end if;
  if old.role = 'owner' and new.role <> 'owner' then
    raise exception 'The clinic owner''s role can''t be changed.' using errcode = '22023';
  end if;
  if new.role = 'owner' and old.role <> 'owner' then
    raise exception 'A clinic has one owner.' using errcode = '22023';
  end if;
  if new.is_bookable and not old.is_bookable then
    select c.plan into pl from public.cf_clinics c where c.id = new.clinic_id;
    lim := case pl when 'solo' then 1 when 'clinic' then 5 else 20 end;
    select count(*) into n from public.cf_members m where m.clinic_id = new.clinic_id and m.is_bookable and m.id <> new.id;
    if n >= lim then
      raise exception 'Your plan has no room for another bookable practitioner. Change plan first.' using errcode = 'P0001';
    end if;
  end if;
  return new;
end $$;

create trigger cf_members_guard before update or delete on public.cf_members
  for each row execute function private.cf_member_guard();

-- 3. Remove someone's sign-in from a clinic. Their staff record and appointments stay.
create or replace function public.cf_revoke_access(m uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare v_clinic uuid; v_role text;
begin
  select mm.clinic_id, mm.role into v_clinic, v_role from public.cf_members mm where mm.id = m;
  if v_clinic is null or private.cf_role(v_clinic) is distinct from 'owner' then
    raise exception 'Only the clinic owner can change team access.' using errcode = '42501';
  end if;
  if v_role = 'owner' then
    raise exception 'The clinic owner can''t be removed.' using errcode = '22023';
  end if;
  update public.cf_members set user_id = null, email = '' where id = m;
end $$;
revoke all on function public.cf_revoke_access(uuid) from public, anon;
grant execute on function public.cf_revoke_access(uuid) to authenticated;

-- 4. Supportly: owners and admins edit the knowledge base, every teammate can read it.
alter policy sp_docs_all on public.sp_documents
  using (coalesce((select private.sp_role(workspace_id)), '') in ('owner', 'admin'))
  with check (coalesce((select private.sp_role(workspace_id)), '') in ('owner', 'admin'));
create policy sp_docs_read on public.sp_documents for select to authenticated
  using ((select private.sp_is_member(workspace_id)));

alter policy sp_chunks_all on public.sp_chunks
  using (coalesce((select private.sp_role(workspace_id)), '') in ('owner', 'admin'))
  with check (coalesce((select private.sp_role(workspace_id)), '') in ('owner', 'admin'));
create policy sp_chunks_read on public.sp_chunks for select to authenticated
  using ((select private.sp_is_member(workspace_id)));


-- ───────── 20261023072458_saas_team_directory.sql ─────────
-- Team lists and identity sync for the three Studio SaaS apps.

-- 1. Names and sign-in emails on team records follow the account (profile renames, saved demo accounts).
create or replace function private.sync_member_identity() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  nm text := left(nullif(trim(new.raw_user_meta_data->>'full_name'), ''), 80);
  em text := case when new.email is null or new.email like '%.invalid' then null else new.email end;
begin
  if nm is distinct from left(nullif(trim(old.raw_user_meta_data->>'full_name'), ''), 80) or new.email is distinct from old.email then
    update public.cf_members set name = coalesce(nm, name), email = coalesce(em, email) where user_id = new.id;
    update public.sp_members set name = coalesce(nm, name), email = coalesce(em, email) where user_id = new.id;
    update public.lg_members set name = coalesce(nm, name), email = coalesce(em, email) where user_id = new.id;
  end if;
  return new;
end $$;

create trigger on_auth_user_identity after update of raw_user_meta_data, email on auth.users
  for each row execute function private.sync_member_identity();

-- 2. Team lists: the owner (who has no member row) plus everyone who joined. Visible to the workspace's own team.
create or replace function public.sp_team(ws uuid)
returns table (user_id uuid, name text, email text, role text, joined_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select t.* from (
    select u.id, coalesce(nullif(trim(u.raw_user_meta_data->>'full_name'), ''), 'Owner'),
           case when u.email like '%.invalid' then '' else coalesce(u.email, '') end, 'owner'::text, w.created_at
      from public.sp_workspaces w join auth.users u on u.id = w.owner_id where w.id = ws
    union all
    select m.user_id, m.name, m.email, m.role, m.created_at from public.sp_members m where m.workspace_id = ws
  ) t where private.sp_is_member(ws)
  order by 5;
$$;

create or replace function public.lg_team(ws uuid)
returns table (user_id uuid, name text, email text, role text, joined_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select t.* from (
    select u.id, coalesce(nullif(trim(u.raw_user_meta_data->>'full_name'), ''), 'Owner'),
           case when u.email like '%.invalid' then '' else coalesce(u.email, '') end, 'owner'::text, w.created_at
      from public.lg_workspaces w join auth.users u on u.id = w.owner_id where w.id = ws
    union all
    select m.user_id, m.name, m.email, m.role, m.created_at from public.lg_members m where m.workspace_id = ws
  ) t where private.lg_can_read(ws)
  order by 5;
$$;

revoke all on function public.sp_team(uuid), public.lg_team(uuid) from public, anon;
grant execute on function public.sp_team(uuid), public.lg_team(uuid) to authenticated;

-- 3. Collaborators can send invoice reminders too (they already manage invoices).
create or replace function public.lg_run_reminders(ws uuid) returns integer
language plpgsql security definer set search_path = '' as $$
begin
  if not private.lg_can_write(ws) then
    raise exception 'Only the owner or a collaborator can send reminders.' using errcode = '42501';
  end if;
  return public.lg_queue_reminders(ws);
end $$;


-- ───────── 20261023074911_saas_plan_limits_and_invoice_details.sql ─────────
-- Plan limits that apply when records are added, not only when switching plans,
-- plus the business details Ledgerly prints on invoices.

-- 1. Ledgerly: business details under the name on invoices (address, email, tax or bank details).
alter table public.lg_workspaces add column if not exists invoice_details text not null default '';
alter table public.lg_workspaces add constraint lg_workspaces_invoice_details_len check (length(invoice_details) <= 300);
grant update (invoice_details) on public.lg_workspaces to authenticated;

-- 2. Supportly: sensible lengths for what customers see in the chat window.
alter table public.sp_workspaces add constraint sp_workspaces_name_len check (char_length(trim(name)) between 1 and 120) not valid;
alter table public.sp_workspaces add constraint sp_workspaces_text_len check (char_length(bot_name) <= 40 and char_length(greeting) <= 240) not valid;

-- 3. Supportly: help articles per plan (Starter 10, Growth 200, Scale unlimited).
create or replace function private.sp_article_limit() returns trigger
language plpgsql security definer set search_path = '' as $$
declare pl text; lim int; n int;
begin
  select w.plan into pl from public.sp_workspaces w where w.id = new.workspace_id;
  lim := case pl when 'starter' then 10 when 'growth' then 200 end;
  if lim is null then return new; end if;
  select count(*) into n from public.sp_documents d where d.workspace_id = new.workspace_id;
  if n >= lim then
    raise exception 'The % plan allows % help articles. Change plan to add more.', initcap(pl), lim using errcode = 'P0001';
  end if;
  return new;
end $$;
create trigger sp_documents_plan_limit before insert on public.sp_documents
  for each row execute function private.sp_article_limit();

-- 4. Ledgerly: clients per plan (Free 3, Pro and Studio unlimited).
create or replace function private.lg_client_limit() returns trigger
language plpgsql security definer set search_path = '' as $$
declare pl text; n int;
begin
  select w.plan into pl from public.lg_workspaces w where w.id = new.workspace_id;
  if pl is distinct from 'free' then return new; end if;
  select count(*) into n from public.lg_clients c where c.workspace_id = new.workspace_id;
  if n >= 3 then
    raise exception 'The Free plan allows 3 clients. Upgrade to Pro for unlimited clients.' using errcode = 'P0001';
  end if;
  return new;
end $$;
create trigger lg_clients_plan_limit before insert on public.lg_clients
  for each row execute function private.lg_client_limit();


-- ───────── 20261023084500_saas_cleanup_orphans_and_invites.sql ─────────
-- Nightly cleanup also removes clinics whose owner's sign-in is gone and invitations long past their expiry.
-- Not yet applied to studio-saas (the MCP tool refuses statements containing DELETE): run it once in the SQL editor.
create or replace function public.cleanup_demo_users() returns integer
language plpgsql security definer set search_path = '' as $$
declare n integer;
begin
  delete from auth.users
  where coalesce(raw_user_meta_data->>'demo', '') = 'true'
    and created_at < now() - interval '24 hours';
  get diagnostics n = row_count;
  -- clinics left behind before owner_id existed, or whose owner row vanished
  delete from public.cf_clinics c
  where c.owner_id is null
    and not exists (select 1 from public.cf_members m where m.clinic_id = c.id and m.user_id is not null);
  -- invitations nobody can use any more (30 days after expiry, so owners still see "expired" for a while)
  delete from public.sp_invites where expires_at < now() - interval '30 days';
  delete from public.lg_invites where expires_at < now() - interval '30 days';
  delete from public.cf_invites where expires_at < now() - interval '30 days';
  delete from public.demo_signups where created_at < now() - interval '2 days';
  delete from net._http_response where created < now() - interval '1 day';
  return n;
end $$;

select public.cleanup_demo_users();
