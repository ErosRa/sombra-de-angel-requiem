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

-- Consultas (solo desde el panel de Supabase):
--   nuevos por día: select primera::date d, count(*) from public.visitas group by 1 order by 1 desc;
--   total: select count(*) from public.visitas;
