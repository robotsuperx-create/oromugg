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
