create or replace function public.lg_queue_reminders_at(as_of date, only_ws uuid default null)
returns integer language plpgsql security definer set search_path = '' as $$
declare r record; n int := 0; v_step int; days_over int; v_tone text; subj text; v_body text; amount text;
begin
  for r in
    select i.*, w.reminder_days, w.name as ws_name, w.currency, c.name as client_name, c.contact_name, c.email
    from public.lg_invoices i
    join public.lg_workspaces w on w.id = i.workspace_id
    join public.lg_clients c on c.id = i.client_id
    where i.status = 'sent' and i.due_at < as_of and w.reminders_enabled
      and (only_ws is null or i.workspace_id = only_ws)
  loop
    days_over := as_of - r.due_at;
    v_step := (select count(*) from unnest(r.reminder_days) d where d <= days_over);
    continue when v_step = 0 or exists (select 1 from public.lg_reminders x where x.invoice_id = r.id and x.step = v_step);
    v_tone := case when v_step >= 3 then 'final' when v_step = 2 then 'firm' else 'gentle' end;
    amount := to_char(r.total_cents / 100.0, 'FM999,999,990.00') || ' ' || r.currency;
    subj := case v_tone when 'gentle' then 'Friendly reminder: invoice ' || r.number
                        when 'firm' then 'Invoice ' || r.number || ' is ' || days_over || ' days overdue'
                        else 'Final notice: invoice ' || r.number end;
    v_body := 'Hi ' || coalesce(nullif(split_part(r.contact_name, ' ', 1), ''), r.client_name) || E',\n\n' ||
      case v_tone
        when 'gentle' then 'A quick note that invoice ' || r.number || ' for ' || amount || ' was due on ' || to_char(r.due_at, 'FMMonth FMDD') || '. If payment is already on its way, thank you, and please ignore this email.'
        when 'firm' then 'Invoice ' || r.number || ' for ' || amount || ' is now ' || days_over || ' days past its due date. Could you let me know when payment is scheduled?'
        else 'Invoice ' || r.number || ' for ' || amount || ' is ' || days_over || ' days overdue. Please arrange payment within 7 days, or reply so we can agree on a plan.' end ||
      E'\n\nThank you,\n' || r.ws_name;
    insert into public.lg_reminders (workspace_id, invoice_id, step, tone, to_email, subject, body, sent_at)
    values (r.workspace_id, r.id, v_step, v_tone, r.email, subj, v_body,
            case when as_of = current_date then now() else (as_of + time '08:05')::timestamptz end);
    n := n + 1;
  end loop;
  return n;
end $$;
revoke execute on function public.lg_queue_reminders_at(date, uuid) from public, anon, authenticated;

create or replace function public.lg_queue_reminders(only_ws uuid default null)
returns integer language sql security definer set search_path = '' as $$
  select public.lg_queue_reminders_at(current_date, only_ws);
$$;
revoke execute on function public.lg_queue_reminders(uuid) from public, anon, authenticated;
