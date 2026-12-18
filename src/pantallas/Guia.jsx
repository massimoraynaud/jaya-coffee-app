import { useEffect, useRef, useState } from 'preact/hooks';
import { t, tr, idioma } from '../lib/i18n.js';
import { cafeterias } from '../lib/db.js';
import { fechaCorta } from '../lib/util.js';
import { CRITERIOS } from '../data/contenido.js';
import { Icono, Chip, Cabecera, ir, Vacio } from '../ui.jsx';
import { useUbicacion, ordenarCercanas } from './Inicio.jsx';

export function TarjetaCafeteria({ c }) {
  return (
    <a class="tarjeta fila" href={'#/guia/' + c.id}>
      <div>
        <b>{c.nombre}</b>
        <small>{[c.ciudad, c.dist != null && `${c.dist.toFixed(1)} km`].filter(Boolean).join(' · ')}</small>
      </div>
      <span class="sello">{t('verificado')}</span>
    </a>
  );
}

function Mapa({ lista, pos }) {
  const ref = useRef();
  useEffect(() => {
    let mapa;
    (async () => {
      const L = (await import('leaflet')).default;
      await import('leaflet/dist/leaflet.css');
      const conCoords = lista.filter((c) => c.lat != null);
      const centro = pos || conCoords[0] || { lat: 46.6, lng: 2.4 };
      mapa = L.map(ref.current, { zoomControl: false }).setView([centro.lat, centro.lng], conCoords.length ? 13 : 5);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19, attribution: '© OpenStreetMap',
      }).addTo(mapa);
      const icono = L.divIcon({ className: 'marcador', html: '<span></span>', iconSize: [22, 22], iconAnchor: [11, 11] });
      conCoords.forEach((c) => L.marker([c.lat, c.lng], { icon: icono, title: c.nombre })
        .addTo(mapa).on('click', () => ir('/guia/' + c.id)));
      if (pos) L.circleMarker([pos.lat, pos.lng], { radius: 6, color: '#556B2F', fillOpacity: 1 }).addTo(mapa);
    })();
    return () => mapa?.remove();
  }, [lista, pos]);
  return <div ref={ref} class="mapa" role="region" aria-label={t('mapa')} />;
}

export function Guia() {
  const pos = useUbicacion();
  const [filtro, setFiltro] = useState('todas');
  const [vista, setVista] = useState('lista');
  let lista = ordenarCercanas(cafeterias.value, pos);
  if (filtro === 'filtro') lista = lista.filter((c) => c.tiene_filtro);
  if (filtro === 'venta') lista = lista.filter((c) => c.vende_cafe);

  return (
    <div class="pantalla">
      <h1 class="titulo">{t('guia_jaya')}</h1>
      <p class="sub">{t('guia_intro')}</p>
      <div class="chips">
        <Chip activo={filtro === 'todas'} onClick={() => setFiltro('todas')}>{t('todas')}</Chip>
        <Chip activo={filtro === 'filtro'} onClick={() => setFiltro('filtro')}>{t('con_filtro')}</Chip>
        <Chip activo={filtro === 'venta'} onClick={() => setFiltro('venta')}>{t('vende_cafe')}</Chip>
      </div>
      <div class="segmento">
        <button class={vista === 'lista' ? 'on' : ''} onClick={() => setVista('lista')}>{t('lista')}</button>
        <button class={vista === 'mapa' ? 'on' : ''} onClick={() => setVista('mapa')}>{t('mapa')}</button>
      </div>
      {vista === 'mapa' && <Mapa lista={lista} pos={pos} />}
      {vista === 'lista' && (lista.length ? lista.map((c) => <TarjetaCafeteria c={c} />) : <Vacio texto={t('guia_vacia')} />)}
      <details class="tarjeta criterios">
        <summary>{t('criterios_titulo')}</summary>
        <ul>{CRITERIOS.map((c) => <li><Icono n="check" size={16} />{tr(c)}</li>)}</ul>
      </details>
    </div>
  );
}

export function FichaCafeteria({ id }) {
  const c = cafeterias.value.find((x) => String(x.id) === id);
  if (!c) return <div class="pantalla"><Cabecera titulo={t('guia_jaya')} /><Vacio texto={t('guia_vacia')} /></div>;
  const mapsUrl = c.lat != null
    ? `https://www.openstreetmap.org/?mlat=${c.lat}&mlon=${c.lng}#map=17/${c.lat}/${c.lng}`
    : `https://www.openstreetmap.org/search?query=${encodeURIComponent(`${c.direccion || ''} ${c.ciudad || ''}`)}`;
  return (
    <div class="pantalla">
      <Cabecera titulo={c.nombre} />
      {c.fotos?.[0] && <img class="foto" src={c.fotos[0]} alt="" />}
      <div class="sello-grande"><Icono n="check" size={18} />{t('verificado_el', { f: fechaCorta(c.fecha_verificacion, idioma.value) })}</div>
      <p class="sub">{[c.direccion, c.ciudad].filter(Boolean).join(', ')}</p>
      {tr(c.resena) && <p class="resena">{tr(c.resena)}</p>}
      <div class="chips">
        {c.tiene_filtro && <span class="chip activo">{t('con_filtro')}</span>}
        {c.vende_cafe && <span class="chip activo">{t('vende_cafe')}</span>}
      </div>
      {c.colaboracion_jaya && <p class="aviso">{t('colaboracion')}</p>}
      <div class="botones">
        <a class="btn primario" href={mapsUrl} target="_blank" rel="noopener"><Icono n="pin" size={18} />{t('como_llegar')}</a>
        {c.web && <a class="btn secundario" href={c.web} target="_blank" rel="noopener">{t('web')}<Icono n="ext" size={16} /></a>}
      </div>
      <details class="tarjeta criterios" open>
        <summary>{t('criterios_titulo')}</summary>
        <ul>{CRITERIOS.map((x) => <li><Icono n="check" size={16} />{tr(x)}</li>)}</ul>
      </details>
    </div>
  );
}
