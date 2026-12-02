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
