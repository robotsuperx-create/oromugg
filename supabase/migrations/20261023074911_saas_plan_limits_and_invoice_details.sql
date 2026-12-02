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
