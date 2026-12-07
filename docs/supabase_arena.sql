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

-- Listas del juego (personajes, habilidades, huecos, nivel máximo…): las crea docs/supabase_arena_listas.sql (tools/actualizar_servidor.js).
-- 3) ¿Es posible esta foto de equipo? Devuelve null si vale, o el motivo. Piezas comprobadas con market_keys.
create or replace function public.arena_valida(u uuid, f jsonb) returns text language plpgsql stable security definer set search_path = public as $$
declare c jsonb; e jsonb; k public.market_keys; ids int[] := '{}'; sl text[]; i int; lv int; pw bigint; n int; x text; ls jsonb := public.arena_lista();
begin
  if f is null or jsonb_typeof(f) <> 'object' or length(f::text) > 30000 then return 'foto mal formada'; end if;
  if jsonb_typeof(f->'cs') <> 'array' or jsonb_array_length(f->'cs') not between 1 and 3 then return 'número de personajes imposible'; end if;
  for c in select * from jsonb_array_elements(f->'cs') loop
    begin
      i := (c->>'id')::int; lv := (c->>'lv')::int;
      if not (ls->'ids') @> to_jsonb(i) or i = any(ids) then return 'personaje imposible'; end if;
      ids := ids || i;
      if lv < 1 or lv > (ls->>'lvmax')::int then return 'nivel imposible'; end if;
      foreach x in array array['a','h','d','v','c','p','sa'] loop
        if jsonb_typeof(c->'s'->x) <> 'number' or (c->'s'->>x)::numeric < 0 or (c->'s'->>x)::numeric > 1e9 then return 'estadística imposible'; end if;
      end loop;
      if (c->'s'->>'v')::numeric not between 40 and 200 or (c->'s'->>'p')::numeric > 100 or (c->'s'->>'h')::numeric < 1 then return 'estadística imposible'; end if;
      if (c->>'ym')::numeric not between 1 and 3 then return 'barra imposible'; end if;
      if jsonb_typeof(c->'sk') <> 'array' or jsonb_array_length(c->'sk') > (ls->>'tr')::int then return 'habilidades imposibles'; end if;
      for x in select jsonb_array_elements_text(c->'sk') loop
        if not (ls->'sk') ? x then return 'habilidad que no existe'; end if;
      end loop;
      if jsonb_typeof(c->'mg') <> 'array' or jsonb_array_length(c->'mg') > (ls->>'gems')::int then return 'magias imposibles'; end if;
      for x in select jsonb_array_elements_text(c->'mg') loop
        if not exists (select 1 from public.market_keys where kind = 'gem' and key = x) then return 'magia que no existe'; end if;
      end loop;
      if jsonb_typeof(c->'eq') <> 'array' or jsonb_array_length(c->'eq') > 10 then return 'equipo imposible'; end if;
      sl := '{}';
      for e in select * from jsonb_array_elements(c->'eq') loop
        if not (ls->'slots') ? (e->>'s') or e->>'s' = any(sl) then return 'hueco de equipo imposible'; end if;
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

-- ============ ETAPA 3: rivales, ataque, puntos y repetición ============
-- El combate lo hace la función del servidor `arena-combate` (supabase/functions/arena-combate, misma copia de arena_sim.js):
-- arena_preparar (como el jugador) → simula → arena_cerrar (solo el servidor) → devuelve resultado y repetición.
alter table public.arena_combates add column if not exists log jsonb;
alter table public.arena_combates add column if not exists res jsonb;
alter table public.arena_combates add column if not exists cuenta boolean not null default true;  -- da puntos (máx. 2 veces al día el mismo rival)
alter table public.arena_combates alter column k drop not null;

-- Números: Elo con K=32, amigos ×0,5, el defensor gana o pierde la mitad, 5 ataques (1 cada 4 h), mismo rival 2 veces al día con puntos.
create or replace function public.arena_n(k text) returns numeric language sql immutable as $$
  select case k when 'K' then 32 when 'AMIGO' then .5 when 'DEF' then .5 when 'MAXI' then 5 when 'RECH' then 4 when 'REP' then 2 end
$$;
-- puntos que gana el atacante si gana (g) y que pierde si pierde (p)
create or replace function public.arena_pts(ra int, rd int, amigo boolean, out g int, out p int) language plpgsql immutable as $$
declare e numeric := 1 / (1 + power(10, (rd - ra) / 400.0)); m numeric := case when amigo then public.arena_n('AMIGO') else 1 end;
begin
  g := greatest(1, round(public.arena_n('K') * (1 - e) * m)); p := greatest(1, round(public.arena_n('K') * e * m));
end $$;
create or replace function public.es_amigo(ua uuid, ub uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.friends f where f.status = 'ok' and ((f.a = ua and f.b = ub) or (f.a = ub and f.b = ua)))
$$;
-- recarga de ataques: devuelve la fila al día
create or replace function public.arena_recarga(u uuid) returns public.arena_puntos language plpgsql security definer set search_path = public as $$
declare r public.arena_puntos; h numeric := public.arena_n('RECH'); mx int := public.arena_n('MAXI'); n int;
begin
  insert into public.arena_puntos (user_id) values (u) on conflict (user_id) do nothing;
  select * into r from public.arena_puntos where user_id = u for update;
  n := floor(extract(epoch from now() - r.int_at) / (h * 3600));
  if r.intentos + n >= mx then r.intentos := mx; r.int_at := now();
  elsif n > 0 then r.intentos := r.intentos + n; r.int_at := r.int_at + make_interval(hours => (n * h)::int); end if;
  update public.arena_puntos set intentos = r.intentos, int_at = r.int_at where user_id = u;
  return r;
end $$;
-- combates de hoy (24 h) contra ese rival que dieron puntos
create or replace function public.arena_veces(a uuid, d uuid) returns int language sql stable security definer set search_path = public as $$
  select count(*)::int from public.arena_combates where atk = a and def = d and cuenta and created_at > now() - interval '24 hours'
$$;

-- RIVALES: 3 de tu zona de puntos (más fácil, parecido, más difícil; si hay pocos, los que haya) y tus amigos con defensa.
create or replace function public.arena_rivales() returns jsonb language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); why text; r public.arena_puntos; mp int; ids uuid[] := '{}'; x uuid; riv jsonb; ami jsonb;
begin
  if me is null then raise exception 'Entra con tu cuenta'; end if;
  why := public.arena_puede(me);
  if why is not null then return jsonb_build_object('error', why); end if;
  r := public.arena_recarga(me); mp := r.pts;
  -- más fácil, parecido y más difícil (al azar, con algo de preferencia por los más cercanos)
  select e.user_id into x from public.arena_equipos e join public.arena_puntos p using (user_id) join public.profiles f using (user_id)
    where e.user_id <> me and not f.banned and p.pts < mp - 25 order by abs(p.pts - mp) / 1000.0 + random() limit 1;
  if x is not null then ids := ids || x; end if; x := null;
  select e.user_id into x from public.arena_equipos e join public.arena_puntos p using (user_id) join public.profiles f using (user_id)
    where e.user_id <> me and not f.banned and not e.user_id = any(ids) order by abs(p.pts - mp) + random() * 40 limit 1;
  if x is not null then ids := ids || x; end if; x := null;
  select e.user_id into x from public.arena_equipos e join public.arena_puntos p using (user_id) join public.profiles f using (user_id)
    where e.user_id <> me and not f.banned and not e.user_id = any(ids) and p.pts > mp + 25 order by abs(p.pts - mp) / 1000.0 + random() limit 1;
  if x is not null then ids := ids || x; end if;
  -- relleno con quien haya
  ids := ids || array(select e.user_id from public.arena_equipos e join public.profiles f using (user_id)
    where e.user_id <> me and not f.banned and not e.user_id = any(ids) order by random() limit greatest(0, 3 - coalesce(array_length(ids, 1), 0)));
  select coalesce(jsonb_agg(public.arena_ficha(me, mp, u) order by (public.arena_ficha(me, mp, u)->>'pts')::int), '[]') into riv from unnest(ids) u;
  select coalesce(jsonb_agg(public.arena_ficha(me, mp, e.user_id) order by f.nick), '[]') into ami from public.arena_equipos e join public.profiles f using (user_id)
    where e.user_id <> me and not f.banned and public.es_amigo(me, e.user_id);
  return jsonb_build_object('pts', mp, 'intentos', r.intentos, 'prox', case when r.intentos < public.arena_n('MAXI') then r.int_at + make_interval(hours => public.arena_n('RECH')::int) end,
    'rivales', riv, 'amigos', ami);
end $$;
-- ficha de un rival: apodo, puntos, poder, foto de defensa y puntos que ganarías/perderías
create or replace function public.arena_ficha(me uuid, mp int, u uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare e public.arena_equipos; p int; nk text; am boolean := public.es_amigo(me, u); x record; v int := public.arena_veces(me, u);
begin
  select * into e from public.arena_equipos where user_id = u;
  select coalesce(q.pts, 1000) into p from (select 1) d left join public.arena_puntos q on q.user_id = u;
  select nick into nk from public.profiles where user_id = u;
  select * into x from public.arena_pts(mp, p, am);
  return jsonb_build_object('id', u, 'nick', nk, 'pts', p, 'pw', e.pw, 'def', e.def, 'amigo', am, 'veces', v,
    'gana', case when v < public.arena_n('REP') then x.g else 0 end, 'pierde', case when v < public.arena_n('REP') then x.p else 0 end);
end $$;

-- ATACAR (paso 1, lo llama la función del servidor con tu sesión): comprueba todo, gasta un ataque y guarda las dos fotos y la semilla.
create or replace function public.arena_preparar(p_def uuid, p_foto jsonb) returns jsonb language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); why text; r public.arena_puntos; d public.arena_equipos; nid bigint; sd int := floor(random() * 2000000000)::int + 1;
begin
  if me is null then raise exception 'Entra con tu cuenta'; end if;
  why := public.arena_puede(me);
  if why is not null then return jsonb_build_object('error', why); end if;
  if p_def = me then return jsonb_build_object('error', 'No puedes atacarte a ti mismo'); end if;
  select * into d from public.arena_equipos where user_id = p_def;
  if not found or exists (select 1 from public.profiles where user_id = p_def and banned) then return jsonb_build_object('error', 'Ese rival ya no está en la Arena'); end if;
  why := public.arena_valida(me, p_foto);
  if why is not null then
    perform public.market_intento(me, 'arena: ' || why, jsonb_build_object('atk', left(p_foto::text, 3000)), why not in ('poder imposible', 'magia que no existe', 'pieza que no existe'));
    return jsonb_build_object('error', 'Equipo no válido (' || why || '). Si acabas de actualizar el juego, recarga.');
  end if;
  r := public.arena_recarga(me);
  if r.intentos < 1 then return jsonb_build_object('error', 'Sin ataques', 'prox', r.int_at + make_interval(hours => public.arena_n('RECH')::int)); end if;
  update public.arena_puntos set intentos = intentos - 1, int_at = case when intentos >= public.arena_n('MAXI') then now() else int_at end where user_id = me;
  insert into public.arena_puntos (user_id) values (p_def) on conflict (user_id) do nothing;
  insert into public.arena_combates (atk, def, a_foto, d_foto, seed, amigo, cuenta)
    values (me, p_def, p_foto, d.def, sd, public.es_amigo(me, p_def), public.arena_veces(me, p_def) < public.arena_n('REP')) returning id into nid;
  return jsonb_build_object('id', nid, 'seed', sd, 'a_foto', p_foto, 'd_foto', d.def);
end $$;

-- ATACAR (paso 2, SOLO el servidor): guarda el resultado y reparte los puntos. res = {win, t, n, hp, fin}; win 0 = gana el atacante.
create or replace function public.arena_cerrar(p_id bigint, p_res jsonb, p_log jsonb, p_k jsonb) returns jsonb language plpgsql security definer set search_path = public as $$
declare c public.arena_combates; pa int; pd int; x record; w int := (p_res->>'win')::int; da int := 0; dd int := 0;
begin
  select * into c from public.arena_combates where id = p_id for update;
  if not found or c.win is not null then return jsonb_build_object('error', 'Combate ya cerrado'); end if;
  select pts into pa from public.arena_puntos where user_id = c.atk for update;
  select pts into pd from public.arena_puntos where user_id = c.def for update;
  select * into x from public.arena_pts(pa, pd, c.amigo);
  if c.cuenta then
    if w = 0 then da := x.g; dd := -round(x.g * public.arena_n('DEF')); else da := -x.p; dd := round(x.p * public.arena_n('DEF')); end if;
  end if;
  update public.arena_puntos set pts = greatest(0, pts + da), gana = gana + (w = 0)::int, pierde = pierde + (w <> 0)::int, updated_at = now() where user_id = c.atk;
  update public.arena_puntos set pts = greatest(0, pts + dd), dgana = dgana + (w <> 0)::int, dpierde = dpierde + (w = 0)::int, updated_at = now() where user_id = c.def;
  update public.arena_combates set win = w, fin = p_res->>'fin', res = p_res, log = p_log, k = p_k, pts_a = da, pts_d = dd where id = p_id;
  return jsonb_build_object('pts_a', da, 'pts_d', dd, 'pts', greatest(0, pa + da));
end $$;

-- REPETICIÓN de un combate tuyo (como atacante o defensor)
create or replace function public.arena_combate(p_id bigint) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare me uuid := auth.uid(); c public.arena_combates;
begin
  select * into c from public.arena_combates where id = p_id and (atk = me or def = me) and win is not null;
  if not found then return null; end if;
  return jsonb_build_object('id', c.id, 'yo', case when c.atk = me then 0 else 1 end, 'a_nick', (select nick from public.profiles where user_id = c.atk),
    'd_nick', (select nick from public.profiles where user_id = c.def), 'a_foto', c.a_foto, 'd_foto', c.d_foto, 'k', c.k, 'seed', c.seed,
    'res', c.res, 'log', c.log, 'pts_a', c.pts_a, 'pts_d', c.pts_d, 'at', c.created_at);
end $$;
-- HISTORIAL: tus últimos 20 combates (sin fotos) y cuántas defensas no has visto
create or replace function public.arena_historial() returns jsonb language plpgsql stable security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'Entra con tu cuenta'; end if;
  return jsonb_build_object('nuevos', (select count(*) from public.arena_combates where def = me and not visto and win is not null),
    'l', coalesce((select jsonb_agg(z order by z.at desc) from (select c.id, c.created_at as at, case when c.atk = me then 0 else 1 end as yo,
      (select nick from public.profiles where user_id = case when c.atk = me then c.def else c.atk end) as nick, c.win, c.amigo,
      case when c.atk = me then c.pts_a else c.pts_d end as pts, c.visto or c.atk = me as visto
      from public.arena_combates c where (c.atk = me or c.def = me) and c.win is not null order by c.created_at desc limit 20) z), '[]'));
end $$;
create or replace function public.arena_visto() returns void language sql security definer set search_path = public as $$
  update public.arena_combates set visto = true where def = auth.uid() and not visto
$$;

revoke execute on function public.arena_recarga(uuid), public.arena_veces(uuid, uuid), public.arena_ficha(uuid, int, uuid), public.es_amigo(uuid, uuid),
  public.arena_cerrar(bigint, jsonb, jsonb, jsonb) from public, anon, authenticated;
revoke execute on function public.arena_rivales(), public.arena_preparar(uuid, jsonb), public.arena_combate(bigint), public.arena_historial(), public.arena_visto() from public, anon;
grant execute on function public.arena_rivales(), public.arena_preparar(uuid, jsonb), public.arena_combate(bigint), public.arena_historial(), public.arena_visto() to authenticated;
grant execute on function public.arena_cerrar(bigint, jsonb, jsonb, jsonb) to service_role;
