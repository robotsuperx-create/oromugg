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
