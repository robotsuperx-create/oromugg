do $mig$
declare src text;
begin
  src := pg_get_functiondef('public.lg_seed_workspace(uuid,text)'::regprocedure);
  src := replace(src, 'for m in 1..6 loop', 'for m in reverse 6..1 loop');
  src := replace(src, '  perform public.lg_queue_reminders(ws);',
    '  for d in select g::date from generate_series(today - 45, today, interval ''1 day'') g loop' || chr(10) ||
    '    perform public.lg_queue_reminders_at(d, ws);' || chr(10) ||
    '  end loop;');
  execute src;
end $mig$;
revoke execute on function public.lg_seed_workspace(uuid, text) from public, anon, authenticated;
grant execute on function public.lg_seed_workspace(uuid, text) to service_role;
