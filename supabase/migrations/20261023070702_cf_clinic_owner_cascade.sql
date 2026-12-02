-- A clinic now belongs to the account that created it: when that account goes (demo expiry or
-- "delete my account"), the clinic and everything in it go too, instead of being left behind.
alter table public.cf_clinics add column if not exists owner_id uuid references auth.users(id) on delete cascade;
create index if not exists cf_clinics_owner_idx on public.cf_clinics (owner_id);

create or replace function private.cf_set_clinic_owner()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.role = 'owner' and new.user_id is not null then
    update public.cf_clinics set owner_id = new.user_id where id = new.clinic_id and owner_id is null;
  end if;
  return new;
end $$;

create trigger cf_members_set_owner after insert on public.cf_members
  for each row execute function private.cf_set_clinic_owner();

update public.cf_clinics c set owner_id = m.user_id
  from public.cf_members m
  where m.clinic_id = c.id and m.role = 'owner' and m.user_id is not null and c.owner_id is null;
