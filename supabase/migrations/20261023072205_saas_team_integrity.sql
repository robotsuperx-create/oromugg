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
