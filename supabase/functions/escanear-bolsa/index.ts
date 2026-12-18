// Supabase Edge Function: lee la foto de una bolsa de café con Claude y devuelve sus datos.
// Necesita el secreto ANTHROPIC_API_KEY (Supabase > Edge Functions > Secrets).
import Anthropic from "npm:@anthropic-ai/sdk";
import { zodOutputFormat } from "npm:@anthropic-ai/sdk/helpers/zod";
import { z } from "npm:zod";
import { createClient } from "npm:@supabase/supabase-js@2";

const LIMITE_DIARIO = 20; // fotos por usuario y día: protege tu coste
const MODELO = "claude-haiku-5-5"; // el modelo más económico de Claude

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

const Bolsa = z.object({
  tostador_texto: z.string().nullable(),
  nombre_cafe: z.string().nullable(),
  pais_origen: z.string().nullable(),
  proceso: z.string().nullable(),
  variedad: z.string().nullable(),
  notas_cata: z.array(z.string()),
  peso_g: z.number().int().nullable(),
  fecha_tueste: z.string().nullable(),
});

const PROMPT = `Esta es la foto de una bolsa de café de especialidad. Extrae lo que aparezca en la etiqueta:
tostador, nombre del café, país de origen, proceso (lavado, natural, honey, anaeróbico…), variedad,
notas de cata, peso en gramos y fecha de tueste en formato AAAA-MM-DD.
Escribe los textos tal como aparecen en la etiqueta. Si un dato no aparece o no se lee con claridad, devuelve null
(o una lista vacía para las notas). No inventes nada.`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });

  // Solo usuarios registrados
  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } },
  });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return json({ error: "no_autorizado" }, 401);

  // Límite diario por usuario
  const desde = new Date();
  desde.setUTCHours(0, 0, 0, 0);
  const { count } = await supabase.from("escaneos").select("id", { count: "exact", head: true })
    .gte("created_at", desde.toISOString());
  if ((count ?? 0) >= LIMITE_DIARIO) return json({ error: "limite_diario" }, 429);

  const { imagen } = await req.json().catch(() => ({}));
  if (typeof imagen !== "string" || imagen.length < 100 || imagen.length > 3_000_000) {
    return json({ error: "imagen_no_valida" }, 400);
  }
  await supabase.from("escaneos").insert({});

  try {
    const client = new Anthropic(); // lee ANTHROPIC_API_KEY
    const respuesta = await client.messages.parse({
      model: MODELO,
      max_tokens: 2048,
      output_config: { effort: "low", format: zodOutputFormat(Bolsa) },
      messages: [{
        role: "user",
        content: [
          { type: "image", source: { type: "base64", media_type: "image/jpeg", data: imagen } },
          { type: "text", text: PROMPT },
        ],
      }],
    });
    if (respuesta.stop_reason === "refusal" || !respuesta.parsed_output) return json({ error: "no_leido" }, 422);
    return json(respuesta.parsed_output);
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) return json({ error: "ocupado" }, 429);
    if (e instanceof Anthropic.APIError) return json({ error: "ia_no_disponible" }, 502);
    return json({ error: "error" }, 500);
  }
});
