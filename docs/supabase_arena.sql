-- ARENA (PvP asíncrono, combates automáticos). Ejecutar DESPUÉS de antitrampas y ranking. Nota: docs/progresion/arena.md.
-- Los jugadores NO escriben en las tablas: todo pasa por funciones del servidor que comprueban lo que llega.

-- 1) TABLAS
create table if not exists public.arena_equipos (
  user_id uuid primary key references public.profiles(user_id) on delete cascade,
  def jsonb not null,            -- foto del equipo de defensa (arnSnap del juego)
  pw int not null default 0,     -- poder de esa foto
  updated_at timestamptz not null default now()
);
create table if not exists public.arena_puntos (
  user_id uuid primary key references public.profiles(user_id) on delete cascade,
  pts int not null default 1000,
  gana int not null default 0, pierde int not null default 0,       -- atacando
  dgana int not null default 0, dpierde int not null default 0,     -- defendiendo
  intentos int not null default 5, int_at timestamptz not null default now(),  -- ataques que quedan y desde cuándo se recargan
  updated_at timestamptz not null default now()
);
create table if not exists public.arena_combates (
  id bigserial primary key,
  atk uuid not null references public.profiles(user_id) on delete cascade,
  def uuid not null references public.profiles(user_id) on delete cascade,
  a_foto jsonb not null, d_foto jsonb not null, k jsonb not null, seed int not null,
  win int, fin text, pts_a int, pts_d int, amigo boolean not null default false, visto boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists arena_combates_def on public.arena_combates (def, created_at desc);
create index if not exists arena_combates_atk on public.arena_combates (atk, created_at desc);
alter table public.arena_equipos enable row level security;
alter table public.arena_puntos enable row level security;
alter table public.arena_combates enable row level security;
revoke all on public.arena_equipos, public.arena_puntos, public.arena_combates from anon, authenticated;

-- 2) ¿Puedes entrar en la Arena? (como el mercado: etapa 30, no bloqueada, cuenta nueva espera 24 h)
create or replace function public.arena_puede(u uuid) returns text language plpgsql stable security definer set search_path = public as $$
declare p public.profiles;
begin
  select * into p from public.profiles where user_id = u;
  if not found then return 'Necesitas un apodo (pestaña Amigos)'; end if;
  if p.banned then return 'Tu cuenta está bloqueada'; end if;
  if coalesce(p.best, 0) < 30 then return 'La Arena se abre al superar al jefe de la etapa 30'; end if;
  if not p.exento and p.created_at > now() - interval '24 hours' then return 'Tu cuenta es nueva: la Arena se abre 24 horas después de crearla'; end if;
  return null;
end $$;

-- 3) ¿Es posible esta foto de equipo? Devuelve null si vale, o el motivo. Piezas comprobadas con market_keys.
create or replace function public.arena_valida(u uuid, f jsonb) returns text language plpgsql stable security definer set search_path = public as $$
declare c jsonb; e jsonb; k public.market_keys; ids int[] := '{}'; sl text[]; i int; lv int; pw bigint; n int; x text;
begin
  if f is null or jsonb_typeof(f) <> 'object' or length(f::text) > 30000 then return 'foto mal formada'; end if;
  if jsonb_typeof(f->'cs') <> 'array' or jsonb_array_length(f->'cs') not between 1 and 3 then return 'número de personajes imposible'; end if;
  for c in select * from jsonb_array_elements(f->'cs') loop
    begin
      i := (c->>'id')::int; lv := (c->>'lv')::int;
      if i not in (24, 25, 26) or i = any(ids) then return 'personaje imposible'; end if;
      ids := ids || i;
      if lv not between 1 and 50 then return 'nivel imposible'; end if;
      foreach x in array array['a','h','d','v','c','p','sa'] loop
        if jsonb_typeof(c->'s'->x) <> 'number' or (c->'s'->>x)::numeric < 0 or (c->'s'->>x)::numeric > 1e9 then return 'estadística imposible'; end if;
      end loop;
      if (c->'s'->>'v')::numeric not between 40 and 200 or (c->'s'->>'p')::numeric > 100 or (c->'s'->>'h')::numeric < 1 then return 'estadística imposible'; end if;
      if (c->>'ym')::numeric not between 1 and 3 then return 'barra imposible'; end if;
      if jsonb_typeof(c->'sk') <> 'array' or jsonb_array_length(c->'sk') > 4 then return 'habilidades imposibles'; end if;
      for x in select jsonb_array_elements_text(c->'sk') loop
        if x not in ('bleed','venom','shadow','ult','cross','quake','bless','prov','heal','rev') then return 'habilidad que no existe'; end if;
      end loop;
      if jsonb_typeof(c->'mg') <> 'array' or jsonb_array_length(c->'mg') > 2 then return 'magias imposibles'; end if;
      for x in select jsonb_array_elements_text(c->'mg') loop
        if not exists (select 1 from public.market_keys where kind = 'gem' and key = x) then return 'magia que no existe'; end if;
      end loop;
      if jsonb_typeof(c->'eq') <> 'array' or jsonb_array_length(c->'eq') > 10 then return 'equipo imposible'; end if;
      sl := '{}';
      for e in select * from jsonb_array_elements(c->'eq') loop
        if e->>'s' not in ('casco','peto','piernas','botas','guantes','anillo1','anillo2','colgante','pendientes','arma') or e->>'s' = any(sl) then return 'hueco de equipo imposible'; end if;
        sl := sl || (e->>'s');
        select * into k from public.market_keys where kind = 'eq' and key = e->>'t';
        if not found then return 'pieza que no existe'; end if;
        n := round((e->>'l')::numeric)::int;
        if n < k.lmin or n > k.lmax then return 'nivel de pieza imposible'; end if;
        if jsonb_typeof(e->'x') <> 'array' or jsonb_array_length(e->'x') > k.nst then return 'demasiadas estadísticas en una pieza'; end if;
      end loop;
    exception when others then return 'foto mal formada';
    end;
  end loop;
  if f->'pet' is not null and jsonb_typeof(f->'pet') <> 'null' then
    if jsonb_typeof(f->'pet') <> 'object' or coalesce((f->'pet'->>'r')::numeric, 0) > 1 or coalesce((f->'pet'->>'t')::numeric, 0) > 1 then return 'mascota imposible'; end if;
  end if;
  -- el poder no puede pasar mucho del que ya tienes en el ranking (profiles.power, vigilado por profiles_guard)
  select coalesce(power, 0) into pw from public.profiles where user_id = u;
  if coalesce((f->>'pw')::numeric, 0) > greatest(pw, 1) * 1.3 + 50 then return 'poder imposible'; end if;
  return null;
exception when others then return 'foto mal formada';
end $$;

-- 4) GUARDAR TU DEFENSA. Devuelve {ok} o {error}. Lo imposible se apunta en market_intentos (5 graves en 24 h = bloqueo automático).
create or replace function public.arena_guardar(p_def jsonb) returns jsonb language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); why text;
begin
  if me is null then raise exception 'Entra con tu cuenta'; end if;
  why := public.arena_puede(me);
  if why is not null then return jsonb_build_object('error', why); end if;
  why := public.arena_valida(me, p_def);
  if why is not null then
    perform public.market_intento(me, 'arena: ' || why, jsonb_build_object('def', left(p_def::text, 3000)), why not in ('poder imposible', 'magia que no existe', 'pieza que no existe'));
    return jsonb_build_object('error', 'Equipo no válido (' || why || '). Si acabas de actualizar el juego, recarga.');
  end if;
  insert into public.arena_equipos (user_id, def, pw, updated_at) values (me, p_def, coalesce((p_def->>'pw')::numeric, 0)::int, now())
    on conflict (user_id) do update set def = excluded.def, pw = excluded.pw, updated_at = now();
  insert into public.arena_puntos (user_id) values (me) on conflict (user_id) do nothing;
  return jsonb_build_object('ok', true);
end $$;

-- 5) TUS DATOS: puntos, victorias y derrotas, y cuándo subiste la defensa (null si aún no puedes o no tienes)
create or replace function public.arena_mia() returns jsonb language plpgsql stable security definer set search_path = public as $$
declare me uuid := auth.uid(); p public.arena_puntos; e public.arena_equipos;
begin
  if me is null then raise exception 'Entra con tu cuenta'; end if;
  select * into p from public.arena_puntos where user_id = me;
  select * into e from public.arena_equipos where user_id = me;
  return jsonb_build_object('puede', public.arena_puede(me), 'pts', coalesce(p.pts, 1000), 'gana', coalesce(p.gana, 0), 'pierde', coalesce(p.pierde, 0),
    'dgana', coalesce(p.dgana, 0), 'dpierde', coalesce(p.dpierde, 0), 'def_at', e.updated_at, 'def_pw', e.pw);
end $$;

-- Permisos: solo jugadores con cuenta; arena_valida y arena_puede solo las usa el servidor
revoke execute on function public.arena_puede(uuid), public.arena_valida(uuid, jsonb) from public, anon, authenticated;
revoke execute on function public.arena_guardar(jsonb), public.arena_mia() from public, anon;
grant execute on function public.arena_guardar(jsonb), public.arena_mia() to authenticated;
