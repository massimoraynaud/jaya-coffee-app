import { createClient } from '@supabase/supabase-js';
import { signal } from '@preact/signals';
import { CAFETERIAS_DEMO, GUIAS } from '../data/contenido.js';

// Si existen estas dos variables (archivo .env), la app usa Supabase.
// Si no, funciona en MODO DEMO y guarda los datos en el propio dispositivo.
const URL = import.meta.env.VITE_SUPABASE_URL;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabase = URL && KEY ? createClient(URL, KEY) : null;
export const DEMO = !supabase;

// ---------- Estado global ----------
export const sesion = signal(null);
export const perfil = signal(null);
export const bolsas = signal([]);
export const recetas = signal([]);
export const cafeterias = signal([]);
export const guias = signal(GUIAS);
export const cargando = signal(true);

// ---------- Almacenamiento local (modo demo) ----------
const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const escribir = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()));
const ratioDe = (r) => (r.dosis_g && r.agua_g ? Math.round((r.agua_g / r.dosis_g) * 10) / 10 : null);

function ok({ data, error }) { if (error) throw error; return data; }

// ---------- Arranque ----------
export async function iniciar() {
  cargando.value = true;
  try {
    if (DEMO) {
      sesion.value = { demo: true };
      perfil.value = leer('jaya_perfil', null);
      bolsas.value = leer('jaya_bolsas', []);
      recetas.value = leer('jaya_recetas', []);
      cafeterias.value = CAFETERIAS_DEMO;
    } else {
      const { data } = await supabase.auth.getSession();
      sesion.value = data.session;
      supabase.auth.onAuthStateChange((_e, s) => {
        const antes = sesion.value?.user?.id;
        sesion.value = s;
        if (s?.user?.id !== antes) cargarUsuario();
      });
      await Promise.all([cargarContenido(), cargarUsuario()]);
    }
  } finally {
    cargando.value = false;
  }
}

async function cargarContenido() {
  const [c, g] = await Promise.all([
    supabase.from('cafeterias').select('*').order('nombre'),
    supabase.from('guias_preparacion').select('*').order('orden'),
  ]);
  cafeterias.value = c.data || [];
  if (g.data?.length) guias.value = g.data;
}

async function cargarUsuario() {
  const user = sesion.value?.user;
  if (!user) { perfil.value = null; bolsas.value = []; recetas.value = []; return; }
  const [p, b, r] = await Promise.all([
    supabase.from('perfiles').select('*').eq('id', user.id).maybeSingle(),
    supabase.from('bolsas').select('*').order('fecha_apertura', { ascending: false }),
    supabase.from('recetas').select('*').order('created_at', { ascending: false }),
  ]);
  perfil.value = p.data;
  bolsas.value = b.data || [];
  recetas.value = r.data || [];
}

// ---------- Acceso ----------
export async function enviarEnlace(email) {
  ok(await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: location.href.split('#')[0] } }));
}
export async function cerrarSesion() {
  if (DEMO) { localStorage.clear(); location.reload(); return; }
  await supabase.auth.signOut();
}

// ---------- Perfil ----------
export async function guardarPerfil(datos) {
  const nuevo = { ...(perfil.value || {}), ...datos, test_hecho: true };
  if (DEMO) { escribir('jaya_perfil', nuevo); perfil.value = nuevo; return; }
  const { test_hecho, ...fila } = nuevo;
  fila.id = sesion.value.user.id;
  perfil.value = ok(await supabase.from('perfiles').upsert(fila).select().single());
}
export const testHecho = (p) => !!(p && (p.test_hecho || p.nivel));

// ---------- Bolsas ----------
export async function crearBolsa(b) {
  if (DEMO) {
    const fila = { id: uid(), fecha_apertura: hoy(), created_at: new Date().toISOString(), ...b };
    bolsas.value = [fila, ...bolsas.value]; escribir('jaya_bolsas', bolsas.value); return fila;
  }
  const fila = ok(await supabase.from('bolsas').insert(b).select().single());
  bolsas.value = [fila, ...bolsas.value]; return fila;
}
export async function editarBolsa(id, cambios) {
  if (!DEMO) ok(await supabase.from('bolsas').update(cambios).eq('id', id));
  bolsas.value = bolsas.value.map((b) => (b.id === id ? { ...b, ...cambios } : b));
  if (DEMO) escribir('jaya_bolsas', bolsas.value);
}
export async function borrarBolsa(id) {
  if (!DEMO) ok(await supabase.from('bolsas').delete().eq('id', id));
  bolsas.value = bolsas.value.filter((b) => b.id !== id);
  if (DEMO) escribir('jaya_bolsas', bolsas.value);
}

// ---------- Recetas ----------
export async function crearReceta(r) {
  if (DEMO) {
    const fila = { id: uid(), created_at: new Date().toISOString(), ...r, ratio: ratioDe(r) };
    recetas.value = [fila, ...recetas.value]; escribir('jaya_recetas', recetas.value); return fila;
  }
  const fila = ok(await supabase.from('recetas').insert(r).select().single());
  recetas.value = [fila, ...recetas.value]; return fila;
}
export async function borrarReceta(id) {
  if (!DEMO) ok(await supabase.from('recetas').delete().eq('id', id));
  recetas.value = recetas.value.filter((r) => r.id !== id);
  if (DEMO) escribir('jaya_recetas', recetas.value);
}

// ---------- Escáner con IA (Supabase Edge Function) ----------
export async function leerEtiqueta(base64) {
  if (DEMO) return null;
  const { data, error } = await supabase.functions.invoke('escanear-bolsa', { body: { imagen: base64, media_type: 'image/jpeg' } });
  if (error) throw error;
  return data;
}

export function hoy() { return new Date().toISOString().slice(0, 10); }
