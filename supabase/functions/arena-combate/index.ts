// ARENA: combate oficial en el SERVIDOR (el teléfono solo pide «atacar a X» con su foto de ataque).
// 1) arena_preparar con la sesión del jugador (comprueba todo, gasta un ataque, guarda las fotos y la semilla)
// 2) arnSim (copia de src/js/arena_sim.js, la genera tools/arena_servidor.js)
// 3) arena_cerrar con la llave del servidor (guarda resultado y repetición, reparte puntos). Nota: docs/progresion/arena.md.
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import { arnSim } from "./sim.js";
import K from "./k.js";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const url = Deno.env.get("SUPABASE_URL")!;
    const yo = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: req.headers.get("Authorization") || "" } } });
    const b = await req.json();
    const p = await yo.rpc("arena_preparar", { p_def: b.rival, p_foto: b.foto });
    if (p.error) return out({ error: p.error.message });
    if (p.data.error) return out(p.data);
    // deno-lint-ignore no-explicit-any
    const r: any = arnSim(p.data.a_foto, p.data.d_foto, K, p.data.seed);
    const res = { win: r.win, t: r.t, n: r.n, hp: r.hp, fin: r.fin };
    const srv = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const c = await srv.rpc("arena_cerrar", { p_id: p.data.id, p_res: res, p_log: r.log, p_k: K });
    if (c.error) return out({ error: c.error.message });
    return out({ id: p.data.id, res, log: r.log, k: K, seed: p.data.seed, a_foto: p.data.a_foto, d_foto: p.data.d_foto, pts: c.data });
  } catch (e) {
    return out({ error: "Error del servidor: " + String(e) }, 500);
  }
});
