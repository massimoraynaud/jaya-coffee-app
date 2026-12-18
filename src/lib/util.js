import { t } from './i18n.js';
import { TIEMPO_IDEAL } from '../data/contenido.js';

export const diasDesde = (fecha) => (fecha ? Math.floor((Date.now() - new Date(fecha).getTime()) / 86400000) : null);

// Frescura según días desde el tueste
export function frescura(fecha) {
  const d = diasDesde(fecha);
  if (d == null) return null;
  if (d < 7) return { d, estado: 'reposando' };
  if (d <= 45) return { d, estado: 'optimo' };
  return { d, estado: 'pasado' };
}

export const mmss = (s) => (s == null ? '' : `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`);
export function aSegundos(txt) {
  if (!txt) return null;
  const [m, s] = String(txt).split(':');
  return s === undefined ? Number(m) || null : Number(m) * 60 + Number(s);
}

export function fechaCorta(f, lang) {
  if (!f) return '';
  return new Date(f).toLocaleDateString(lang, { day: 'numeric', month: 'short', year: 'numeric' });
}

// Distancia en km entre dos puntos
export function km(a, b) {
  const R = 6371, r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

// Sugerencia gratuita (sin IA) a partir de las sensaciones de la receta
export function sugerir(r) {
  const out = [];
  const { acidez = 3, dulzor = 3, cuerpo = 3, amargor = 3 } = r;
  if (amargor >= 4 && amargor > acidez) out.push(t('s_amarga'));
  else if (acidez >= 4 && dulzor <= 2) out.push(t('s_acida'));
  if (cuerpo <= 2) out.push(t('s_aguada'));
  const rango = TIEMPO_IDEAL[r.metodo];
  if (rango && r.tiempo_s) {
    if (r.tiempo_s < rango[0]) out.push(t('s_rapida'));
    else if (r.tiempo_s > rango[1]) out.push(t('s_lenta'));
  }
  return out.length ? out.join(' ') : t('s_ok');
}

// Reduce una foto a JPEG pequeño (para enviar a la IA) y a miniatura (para guardar)
export async function prepararFoto(file) {
  const img = await new Promise((res, rej) => {
    const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(file);
  });
  const reducir = (max, calidad) => {
    const k = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement('canvas');
    c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', calidad);
  };
  return { ia: reducir(1024, 0.8).split(',')[1], miniatura: reducir(160, 0.6) };
}
