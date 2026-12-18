import { useEffect, useState } from 'preact/hooks';
import { t, tr } from '../lib/i18n.js';
import { perfil, bolsas, recetas, cafeterias, DEMO } from '../lib/db.js';
import { frescura, km } from '../lib/util.js';
import { Icono, ir } from '../ui.jsx';
import { TarjetaCafeteria } from './Guia.jsx';

export function useUbicacion() {
  const [pos, setPos] = useState(null);
  useEffect(() => {
    navigator.geolocation?.getCurrentPosition(
      (p) => setPos({ lat: p.coords.latitude, lng: p.coords.longitude }),
      () => {}, { maximumAge: 600000, timeout: 8000 });
  }, []);
  return pos;
}

export function ordenarCercanas(lista, pos) {
  if (!pos) return lista;
  return lista.map((c) => ({ ...c, dist: c.lat != null ? km(pos, c) : null }))
    .sort((a, b) => (a.dist ?? 1e9) - (b.dist ?? 1e9));
}

function saludo() {
  const h = new Date().getHours();
  return h < 13 ? t('hola_m') : h < 20 ? t('hola_t') : t('hola_n');
}

export function Inicio() {
  const pos = useUbicacion();
  const abierta = bolsas.value.find((b) => !b.fecha_terminada);
  const f = abierta && frescura(abierta.fecha_tueste);
  const usados = abierta ? recetas.value.filter((r) => r.bolsa_id === abierta.id).reduce((s, r) => s + (Number(r.dosis_g) || 0), 0) : 0;
  const quedan = abierta?.peso_g ? Math.max(0, Math.round(abierta.peso_g - usados)) : null;
  const cercanas = ordenarCercanas(cafeterias.value, pos).slice(0, 3);
  const nombre = perfil.value?.nombre;

  return (
    <div class="pantalla">
      <div class="saludo">
        <p class="sub">{new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        <h1>{saludo()}{nombre ? `, ${nombre}` : ''}</h1>
      </div>

      {abierta ? (
        <button class="tarjeta-cafe" onClick={() => ir('/bolsa/' + abierta.id)}>
          <span class="eti">{t('tu_cafe_hoy')}</span>
          <span class="nombre">{[abierta.pais_origen, abierta.nombre_cafe].filter(Boolean).join(' · ') || abierta.tostador_texto}</span>
          {abierta.notas_cata?.length > 0 && <span class="notas">{abierta.notas_cata.join(', ')}</span>}
          <span class="pills">
            {f && <span class={'pill ' + f.estado}>{t('dias_tueste', { n: f.d })} · {t(f.estado)}</span>}
            {quedan != null && <span class="pill naranja">{t('quedan_g', { n: quedan })}</span>}
          </span>
        </button>
      ) : (
        <div class="tarjeta-cafe vacia">
          <span class="nombre">{t('sin_cafe')}</span>
          <span class="notas">{t('sin_cafe_sub')}</span>
        </div>
      )}

      <div class="rejilla2">
        <button class="accion" onClick={() => ir('/escanear')}><Icono n="scan" /><b>{t('escanear')}</b><small>{t('escanear_sub')}</small></button>
        <button class="accion" onClick={() => ir('/receta/nueva')}><Icono n="mas" /><b>{t('nueva_receta')}</b><small>{t('nueva_receta_sub')}</small></button>
        <button class="accion ancha" onClick={() => ir('/preparar')}><Icono n="reloj" /><b>{t('guias_prep')}</b><small>{t('guias_prep_sub')}</small></button>
      </div>

      <div class="fila-titulo">
        <h2>{t('guia_cerca')}</h2>
        <a href="#/guia" class="enlace">{t('ver_todo')}</a>
      </div>
      {cercanas.length ? cercanas.map((c) => <TarjetaCafeteria c={c} />) : <p class="sub">{t('guia_vacia')}</p>}

      {DEMO && <p class="aviso">{t('modo_demo')}</p>}
    </div>
  );
}
