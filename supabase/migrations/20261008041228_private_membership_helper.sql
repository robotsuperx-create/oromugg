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
