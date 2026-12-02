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
