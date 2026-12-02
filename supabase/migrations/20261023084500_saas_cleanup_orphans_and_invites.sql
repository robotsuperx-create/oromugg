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
