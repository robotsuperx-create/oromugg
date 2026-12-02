do $mig$
declare src text;
begin
  src := pg_get_functiondef('public.lg_seed_workspace(uuid,text)'::regprocedure);
  if position('series(today - 56, today, interval' in src) = 0 then
    raise exception 'seed pattern not found';
  end if;
  src := replace(src, 'series(today - 56, today, interval', 'series(today - 56, today - 1, interval');
  execute src;
end $mig$;
revoke execute on function public.lg_seed_workspace(uuid, text) from public, anon, authenticated;
