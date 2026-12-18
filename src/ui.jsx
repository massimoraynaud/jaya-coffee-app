import { signal } from '@preact/signals';
import { useState } from 'preact/hooks';
import { t } from './lib/i18n.js';

// ---------- Navegación por hash (#/guia, #/diario…) ----------
export const ruta = signal(location.hash.slice(1) || '/');
addEventListener('hashchange', () => { ruta.value = location.hash.slice(1) || '/'; window.scrollTo(0, 0); });
export const ir = (r) => { location.hash = r; };
export const atras = () => (history.length > 1 ? history.back() : ir('/'));

// ---------- Iconos (trazo, heredan el color) ----------
const P = {
  inicio: 'M3 11l9-7 9 7v9h-6v-6H9v6H3z',
  guia: 'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z',
  diario: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11',
  preparar: 'M6 8h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM17 9h1.5a2.5 2.5 0 0 1 0 5H17M8 3v2M11 3v2M14 3v2',
  perfil: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  scan: 'M4 8V5h3M17 5h3v3M20 16v3h-3M7 19H4v-3M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  mas: 'M12 5v14M5 12h14',
  atras: 'M15 5l-7 7 7 7',
  check: 'M5 12l5 5 9-10',
  pin: 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  ext: 'M7 17L17 7M9 7h8v8',
  estrella: 'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z',
  basura: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
  play: 'M7 5l12 7-12 7z',
  pausa: 'M8 5v14M16 5v14',
  reloj: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  globo: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
};
export function Icono({ n, size = 22, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
      stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" {...rest}>
      <path d={P[n]} />
    </svg>
  );
}

export function Cabecera({ titulo, volver = true, children }) {
  return (
    <header class="cabecera">
      {volver && <button class="icono-btn" aria-label={t('volver')} onClick={atras}><Icono n="atras" /></button>}
      <h1>{titulo}</h1>
      <div class="cabecera-extra">{children}</div>
    </header>
  );
}

export function Chip({ activo, onClick, children }) {
  return <button type="button" class={'chip' + (activo ? ' activo' : '')} aria-pressed={!!activo} onClick={onClick}>{children}</button>;
}

export function Vacio({ texto, children }) {
  return <div class="vacio"><p>{texto}</p>{children}</div>;
}

export function Escala({ label, value, onInput }) {
  return (
    <label class="escala">
      <span>{label}</span>
      <div class="puntos" role="radiogroup" aria-label={label}>
        {[1, 2, 3, 4, 5].map((v) => (
          <button type="button" role="radio" aria-checked={value === v} aria-label={`${label} ${v}`}
            class={value >= v ? 'on' : ''} onClick={() => onInput(v)} />
        ))}
      </div>
    </label>
  );
}

export function Campo({ label, children }) {
  return <label class="campo"><span>{label}</span>{children}</label>;
}

// Borrar en dos toques (sin ventanas emergentes, que algunos navegadores bloquean)
export function BotonBorrar({ alBorrar }) {
  const [seguro, setSeguro] = useState(false);
  return (
    <button class="enlace peligro" onClick={() => (seguro ? alBorrar() : setSeguro(true))} onBlur={() => setSeguro(false)}>
      <Icono n="basura" size={16} />{seguro ? t('confirmar_borrar') : t('borrar')}
    </button>
  );
}
