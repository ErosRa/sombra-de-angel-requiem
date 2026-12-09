-- CONTADOR DE VISITAS ANÓNIMO. Ya ejecutado en Supabase. Se puede ejecutar más de una vez.
create table if not exists public.visitas (
  id text primary key check (char_length(id) between 8 and 40),
  primera timestamptz not null default now(),
  ultima timestamptz not null default now(),
  veces int not null default 1
);
alter table public.visitas enable row level security;

create or replace function public.registrar_visita(p_id text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_id is null or char_length(p_id) < 8 or char_length(p_id) > 40 then return; end if;
  insert into public.visitas(id) values (p_id)
  on conflict (id) do update set ultima = now(), veces = public.visitas.veces + 1;
end;
$$;
revoke all on function public.registrar_visita(text) from public;
grant execute on function public.registrar_visita(text) to anon, authenticated;

-- VISTA PARA VERLA SIN ESCRIBIR SQL: Table Editor > v_visitas (siempre al día; los jugadores no pueden verla).
create or replace view public.v_visitas as
select dia, nuevos, activos from (
  select 0 as o, 'TOTAL'::text as dia, count(*)::int as nuevos, count(*)::int as activos from public.visitas
  union all
  select 1 + (current_date - d.dia)::int, to_char(d.dia, 'DD/MM/YYYY'), coalesce(n.c, 0)::int, coalesce(a.c, 0)::int
  from generate_series(current_date - 29, current_date, interval '1 day') as g(x)
  cross join lateral (select g.x::date as dia) d
  left join (select (primera at time zone 'Europe/Madrid')::date as dia, count(*) c from public.visitas group by 1) n on n.dia = d.dia
  left join (select (ultima at time zone 'Europe/Madrid')::date as dia, count(*) c from public.visitas group by 1) a on a.dia = d.dia
) t order by o;
revoke all on public.v_visitas from public, anon, authenticated;
