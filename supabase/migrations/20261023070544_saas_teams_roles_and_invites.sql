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
