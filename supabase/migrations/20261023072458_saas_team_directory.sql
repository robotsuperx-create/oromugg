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
