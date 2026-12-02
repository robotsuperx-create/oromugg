create or replace function public.cf_seed_clinic(uid uuid, tz text default 'America/New_York')
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  c uuid; me uuid; p2 uuid; p3 uuid;
  svc uuid[]; svc_min int[]; svc_price int[];
  pats uuid[];
  firsts text[] := array['Olivia','Liam','Emma','Noah','Ava','Ethan','Sophia','Mason','Isabella','Lucas','Mia','Henry','Amelia','James','Harper','Benjamin','Ella','Daniel','Grace','Jack','Chloe','Samuel','Lily','Owen','Zoe','Leo','Nora','Caleb','Hannah','Ryan','Aria','Nathan','Ruby','Adam','Clara','Felix','Maya','Isaac','Elena','Theo'];
  lasts text[] := array['Walker','Bennett','Hayes','Morris','Reed','Cooper','Brooks','Foster','Gray','Hughes','Price','Ward','Sullivan','Russell','Bryant','Fisher','Harper','Jordan','Kelly','Lawson','Mills','Nash','Owens','Palmer','Quinn','Ramos','Shaw','Tate','Vaughn','Weber','Young','Zimmer','Archer','Blake','Carter','Dalton','Ellis','Flynn','Garner','Hale'];
  notes text[] := array[
    'S: Lower back pain improving, 4/10 this week. O: Lumbar flexion full, mild tenderness L4-L5. A: Responding well. P: Continue core program, review in 2 weeks.',
    'S: Right knee stiff after running 10 km. O: Mild effusion, ROM 0-125. A: Patellofemoral irritation. P: Reduce mileage 30%, quad strengthening, ice after runs.',
    'S: Neck pain from desk work, headaches twice a week. O: Reduced rotation left, upper trap trigger points. A: Postural strain. P: Soft tissue, ergonomic advice, chin tucks daily.',
    'S: 6 weeks post ACL reconstruction, no swelling. O: ROM 0-120, quad lag resolved. A: On track. P: Progress to closed-chain strengthening, start stationary bike.',
    'S: Shoulder pain overhead, worse at night. O: Painful arc 80-120, positive Hawkins. A: Rotator cuff tendinopathy. P: Load management, isometrics, review in 1 week.',
    'S: Ankle sprain 10 days ago, walking without crutches. O: Swelling reduced, balance 15 s single leg. A: Grade 2 sprain, recovering. P: Proprioception drills, return-to-run plan.'];
  d date; t timestamptz; day_start timestamptz; day_end timestamptz;
  prac uuid; k int; s int; st text; a uuid; inv uuid; today date := (now() at time zone tz)::date;
  cur text;
begin
  perform setseed(0.31);
  cur := case when tz like 'Europe/London' then 'GBP' when tz like 'Europe/%' then 'EUR' when tz like 'America/Toronto' or tz like 'America/Vancouver' then 'CAD' else 'USD' end;
  insert into public.cf_clinics (name, currency, timezone, opens_at, closes_at) values ('Harbor Physio & Sports Clinic', cur, tz, 8, 18) returning id into c;

  insert into public.cf_members (clinic_id, user_id, name, title, role, color) values (c, uid, 'Dr. Alex Rivera', 'Physiotherapist, clinic owner', 'owner', '#0f766e') returning id into me;
  insert into public.cf_members (clinic_id, name, title, role, color) values (c, 'Sam Patel', 'Sports physiotherapist', 'practitioner', '#7c3aed') returning id into p2;
  insert into public.cf_members (clinic_id, name, title, role, color) values (c, 'Jordan Lee', 'Massage therapist', 'practitioner', '#d97706') returning id into p3;
  insert into public.cf_members (clinic_id, name, title, role, color, is_bookable) values (c, 'Riley Brooks', 'Front desk', 'front_desk', '#64748b', false);

  with ins as (
    insert into public.cf_services (clinic_id, name, duration_min, price_cents, color)
    values (c, 'Initial assessment', 60, 14000, '#0f766e'), (c, 'Follow-up session', 45, 9500, '#2563eb'),
           (c, 'Sports massage', 60, 11000, '#d97706'), (c, 'Dry needling', 30, 7500, '#db2777'),
           (c, 'Post-surgery rehab', 60, 13000, '#7c3aed'), (c, 'Telehealth check-in', 30, 6000, '#0891b2')
    returning id, duration_min, price_cents)
  select array_agg(id order by price_cents desc), array_agg(duration_min order by price_cents desc), array_agg(price_cents order by price_cents desc) into svc, svc_min, svc_price from ins;

  with ins as (
    insert into public.cf_patients (clinic_id, first_name, last_name, email, phone, date_of_birth, created_at)
    select c, firsts[i], lasts[i], lower(firsts[i] || '.' || lasts[i]) || '@example.com',
           '(555) 01' || lpad((i)::text, 2, '0') || '-' || lpad((1000 + i * 37)::text, 4, '0'),
           date '1958-01-01' + (random() * 20000)::int, now() - ((60 - i) || ' days')::interval
    from generate_series(1, 40) i returning id)
  select array_agg(id) into pats from ins;

  for d in select g::date from generate_series(today - 21, today + 10, interval '1 day') g loop
    continue when extract(isodow from d) > 5;
    foreach prac in array array[me, p2, p3] loop
      day_start := (d + time '09:00') at time zone tz;
      day_end := (d + time '17:00') at time zone tz;
      t := day_start;
      while t < day_end loop
        if random() < 0.32 then t := t + interval '30 minutes'; continue; end if;
        k := case when prac = p3 then (array[3,3,4])[1 + floor(random()*3)::int] else 1 + floor(random() * 6)::int end;
        exit when t + make_interval(mins => svc_min[k]) > day_end;
        st := case
          when t + make_interval(mins => svc_min[k]) < now() then (case when random() < 0.05 then 'no_show' when random() < 0.04 then 'cancelled' else 'completed' end)
          when t < now() then 'arrived'
          when random() < 0.55 then 'confirmed' else 'booked' end;
        insert into public.cf_appointments (clinic_id, patient_id, practitioner_id, service_id, starts_at, ends_at, status)
        values (c, pats[1 + floor(random() * 40)::int], prac, svc[k], t, t + make_interval(mins => svc_min[k]), st)
        returning id into a;
        if st = 'completed' then
          insert into public.cf_invoices (clinic_id, patient_id, appointment_id, number, status, issued_at, due_at, paid_at)
          select c, ap.patient_id, a, '',
                 case when t < now() - interval '5 days' and random() < 0.88 then 'paid' else 'sent' end,
                 (t at time zone tz)::date, (t at time zone tz)::date + 14, null
          from public.cf_appointments ap where ap.id = a
          returning id into inv;
          update public.cf_invoices set paid_at = t + make_interval(hours => 2 + floor(random() * 96)::int) where id = inv and status = 'paid';
          insert into public.cf_invoice_items (invoice_id, clinic_id, description, quantity, unit_cents)
          select inv, c, sv.name, 1, sv.price_cents from public.cf_services sv where sv.id = svc[k];
          if random() < 0.45 and prac <> p3 then
            insert into public.cf_clinical_notes (clinic_id, patient_id, appointment_id, author_id, body, created_at)
            select c, ap.patient_id, a, prac, notes[1 + floor(random() * 6)::int], ap.ends_at from public.cf_appointments ap where ap.id = a;
          end if;
        end if;
        t := t + make_interval(mins => svc_min[k]) + (case when random() < 0.3 then interval '15 minutes' else interval '0' end);
      end loop;
    end loop;
  end loop;
  -- a couple of invoices that went overdue
  update public.cf_invoices set status = 'sent', paid_at = null, due_at = issued_at + 14
  where id in (select id from public.cf_invoices where clinic_id = c and issued_at < today - 16 order by issued_at limit 3);
  return c;
end $$;
revoke execute on function public.cf_seed_clinic(uuid, text) from public, anon, authenticated;
grant execute on function public.cf_seed_clinic(uuid, text) to service_role;
