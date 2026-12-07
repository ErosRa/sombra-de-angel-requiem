-- LISTAS DE LA ARENA (generado por tools/actualizar_servidor.js; NO editar a mano). Las usa arena_valida (docs/supabase_arena.sql).
create or replace function public.arena_lista() returns jsonb language sql immutable as $$ select '{"ids":[26,24,25],"sk":["bleed","venom","shadow","ult","cross","quake","bless","prov","rev","heal"],"slots":["casco","peto","piernas","botas","guantes","anillo1","anillo2","colgante","pendientes","arma"],"lvmax":40,"tr":4,"gems":2}'::jsonb $$;
revoke execute on function public.arena_lista() from public, anon, authenticated;
