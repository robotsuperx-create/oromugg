create or replace function public.lg_seed_workspace(uid uuid, tz text default 'America/New_York')
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  ws uuid; cur text; today date := (now() at time zone tz)::date;
  cl uuid[]; pr uuid[]; rate int[]; inv uuid; i int; d date; m int; p int; mins int;
  descs text[][] := array[
    ['Homepage redesign','Design review call','Component library','Responsive fixes'],
    ['Checkout flow','Stripe integration','QA pass','Order emails'],
    ['Dashboard charts','API endpoints','Auth and roles','Bug fixes'],
    ['Brand workshop','Logo concepts','Brand guidelines','Client feedback round'],
    ['SEO audit','Content migration','Analytics setup','Performance tuning']];
begin
  perform setseed(0.27);
  cur := case when tz like 'Europe/London' then 'GBP' when tz like 'Europe/%' then 'EUR' when tz like 'America/Toronto' or tz like 'America/Vancouver' then 'CAD' else 'USD' end;
  insert into public.lg_workspaces (owner_id, name, currency, default_rate_cents, payment_terms_days)
  values (uid, 'Northlight Studio', cur, 9500, 14) returning id into ws;

  with ins as (
    insert into public.lg_clients (workspace_id, name, contact_name, email, country, created_at) values
      (ws, 'Fernwood Outdoor Co.', 'Megan Hollis', 'megan@fernwood.example', 'United States', now() - interval '200 days'),
      (ws, 'Bramble & Pine Bakery', 'Tom Whitaker', 'tom@brambleandpine.example', 'United Kingdom', now() - interval '170 days'),
      (ws, 'Kestrel Analytics', 'Priya Raman', 'priya@kestrel.example', 'Canada', now() - interval '150 days'),
      (ws, 'Maison Corail', 'Camille Laurent', 'camille@maisoncorail.example', 'France', now() - interval '120 days'),
      (ws, 'Tidewater Dental Group', 'Dr. Ben Okafor', 'ben@tidewater.example', 'United States', now() - interval '90 days'),
      (ws, 'Sundial Coffee Roasters', 'Ana Ruiz', 'ana@sundial.example', 'Spain', now() - interval '60 days'),
      (ws, 'Quarry Lane Architects', 'Henrik Dahl', 'henrik@quarrylane.example', 'Netherlands', now() - interval '30 days'),
      (ws, 'Orbit Fitness', 'Jess Moreno', 'jess@orbitfit.example', 'United States', now() - interval '12 days')
    returning id, created_at)
  select array_agg(id order by created_at) into cl from ins;

  with ins as (
    insert into public.lg_projects (workspace_id, client_id, name, status, hourly_rate_cents, budget_hours, created_at) values
      (ws, cl[1], 'Fernwood website refresh', 'active', 9500, 120, now() - interval '70 days'),
      (ws, cl[2], 'Online ordering', 'active', 9000, 80, now() - interval '50 days'),
      (ws, cl[3], 'Client dashboard', 'active', 11000, 160, now() - interval '65 days'),
      (ws, cl[4], 'Brand identity', 'done', 10500, 40, now() - interval '110 days'),
      (ws, cl[5], 'Site migration and SEO', 'paused', 9500, 60, now() - interval '40 days')
    returning id, hourly_rate_cents, created_at)
  select array_agg(id order by created_at desc), array_agg(hourly_rate_cents order by created_at desc) into pr, rate from ins;
  -- pr order: newest first -> [site migration(5), online ordering(2), client dashboard(3), website refresh(1), brand(4)]

  -- time entries over the last 8 weeks
  for d in select g::date from generate_series(today - 56, today, interval '1 day') g loop
    continue when extract(isodow from d) > 5;
    for i in 1..(1 + floor(random() * 3)::int) loop
      p := 1 + floor(random() * 4)::int; -- skip brand project (done) mostly
      if d < today - 40 and random() < 0.3 then p := 5; end if;
      mins := (array[45, 60, 90, 120, 150, 180, 240])[1 + floor(random() * 7)::int];
      insert into public.lg_time_entries (workspace_id, project_id, description, started_at, minutes, billable)
      values (ws, pr[p], descs[1 + floor(random() * 5)::int][1 + floor(random() * 4)::int],
              (d + time '09:00' + make_interval(mins => i * 150)) at time zone tz, mins, random() > 0.1);
    end loop;
  end loop;

  -- invoices for the previous 6 months (billing older time)
  for m in 1..6 loop
    for p in 1..array_length(pr, 1) loop
      continue when random() < 0.35;
      insert into public.lg_invoices (workspace_id, client_id, status, issued_at, due_at, paid_at)
      select ws, pj.client_id,
             case when m = 1 then 'sent' else 'paid' end,
             (date_trunc('month', today) - make_interval(months => m - 1))::date + 2,
             (date_trunc('month', today) - make_interval(months => m - 1))::date + 16,
             case when m = 1 then null else ((date_trunc('month', today) - make_interval(months => m - 1))::date + 6 + floor(random() * 14)::int)::timestamptz end
      from public.lg_projects pj where pj.id = pr[p]
      returning id into inv;
      insert into public.lg_invoice_lines (invoice_id, workspace_id, description, quantity, unit_cents, position)
      select inv, ws, pj.name || ': ' || to_char(date_trunc('month', today) - make_interval(months => m), 'FMMonth') || ' work',
             (10 + floor(random() * 30))::numeric, pj.hourly_rate_cents, 0
      from public.lg_projects pj where pj.id = pr[p];
    end loop;
  end loop;
  -- bill time older than the start of the month, so this month's time stays unbilled
  update public.lg_time_entries t set invoice_id = (select i2.id from public.lg_invoices i2 join public.lg_projects pj on pj.client_id = i2.client_id where pj.id = t.project_id and i2.workspace_id = ws order by i2.issued_at desc limit 1)
  where t.workspace_id = ws and t.started_at < date_trunc('month', today) and t.billable;

  -- make the overdue story concrete: two invoices from last month still unpaid
  update public.lg_invoices set status = 'sent', paid_at = null
  where id in (select id from public.lg_invoices where workspace_id = ws and issued_at < date_trunc('month', today) order by issued_at desc limit 2);
  -- one draft ready to send
  insert into public.lg_invoices (workspace_id, client_id, status, issued_at, due_at) values (ws, cl[6], 'draft', today, today + 14) returning id into inv;
  insert into public.lg_invoice_lines (invoice_id, workspace_id, description, quantity, unit_cents, position) values
    (inv, ws, 'Packaging label design', 1, 120000, 0), (inv, ws, 'Print-ready files and proofs', 6, 9500, 1);

  insert into public.lg_deals (workspace_id, client_id, title, value_cents, stage, position, expected_close) values
    (ws, cl[8], 'Member app MVP', 1800000, 'proposal', 1, today + 12),
    (ws, cl[7], 'Portfolio site and CMS', 950000, 'qualified', 1, today + 25),
    (ws, cl[6], 'Wholesale ordering portal', 1400000, 'lead', 1, today + 45),
    (ws, cl[3], 'Dashboard phase 2', 2200000, 'proposal', 2, today + 9),
    (ws, cl[1], 'Retainer: monthly updates', 480000, 'won', 1, today - 5),
    (ws, cl[5], 'Online booking widget', 650000, 'qualified', 2, today + 18),
    (ws, null, 'Inbound: museum exhibition site', 1200000, 'lead', 2, today + 60),
    (ws, cl[2], 'Loyalty program pages', 300000, 'lost', 1, today - 20),
    (ws, cl[4], 'E-commerce launch', 1600000, 'won', 2, today - 30),
    (ws, null, 'Referral: law firm intranet', 900000, 'lead', 3, today + 50);

  perform public.lg_queue_reminders(ws);
  return ws;
end $$;
revoke execute on function public.lg_seed_workspace(uuid, text) from public, anon, authenticated;
grant execute on function public.lg_seed_workspace(uuid, text) to service_role;
