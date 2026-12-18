import { useState } from 'preact/hooks';
import { t, idioma } from '../lib/i18n.js';
import { bolsas, recetas, crearReceta, borrarReceta, editarBolsa, borrarBolsa } from '../lib/db.js';
import { aSegundos, mmss, sugerir, fechaCorta, frescura } from '../lib/util.js';
import { METODOS, METODO_NOMBRE } from '../data/contenido.js';
import { Icono, Cabecera, Escala, Campo, Vacio, BotonBorrar, ir, atras } from '../ui.jsx';

const nombreBolsa = (b) => (b ? [b.pais_origen, b.nombre_cafe].filter(Boolean).join(' · ') || b.tostador_texto || '—' : t('ninguno'));

export function Diario({ tab }) {
  const enColeccion = tab === 'coleccion';
  return (
    <div class="pantalla">
      <h1 class="titulo">{t('diario')}</h1>
      <div class="segmento">
        <button class={!enColeccion ? 'on' : ''} onClick={() => ir('/diario')}>{t('recetas')}</button>
        <button class={enColeccion ? 'on' : ''} onClick={() => ir('/diario/coleccion')}>{t('coleccion')}</button>
      </div>
      {enColeccion ? <Coleccion /> : <Recetas />}
    </div>
  );
}

function Recetas() {
  return (
    <>
      <button class="btn primario ancho" onClick={() => ir('/receta/nueva')}><Icono n="mas" size={18} />{t('nueva_receta')}</button>
      {recetas.value.length === 0 && <Vacio texto={t('sin_recetas')} />}
      {recetas.value.map((r) => <TarjetaReceta r={r} />)}
    </>
  );
}

function TarjetaReceta({ r }) {
  const b = bolsas.value.find((x) => x.id === r.bolsa_id);
  const datos = [
    [t('dosis'), r.dosis_g && `${r.dosis_g} g`], [t('agua'), r.agua_g && `${r.agua_g} g`], [t('ratio'), r.ratio && `1:${Number(r.ratio).toLocaleString(idioma.value)}`],
    [t('temperatura'), r.temperatura_c && `${r.temperatura_c} °C`], [t('molienda'), r.molienda], [t('tiempo'), mmss(r.tiempo_s)],
  ].filter(([, v]) => v);
  return (
    <article class="tarjeta receta">
      <div class="fila">
        <div><b>{METODO_NOMBRE[r.metodo] || r.metodo} · {nombreBolsa(b)}</b><small>{fechaCorta(r.created_at, idioma.value)}</small></div>
        {r.valoracion && <span class="nota">{r.valoracion}/10</span>}
      </div>
      {datos.length > 0 && <div class="datos">{datos.map(([k, v]) => <div><small>{k.replace(/ \(.*\)/, '')}</small><b>{v}</b></div>)}</div>}
      {r.sensaciones && <p>{r.sensaciones}</p>}
      {r.sugerencia_ia && <p class="sugerencia"><b>{t('sugerencia')}:</b> {r.sugerencia_ia}</p>}
      <BotonBorrar alBorrar={() => borrarReceta(r.id)} />
    </article>
  );
}

export function NuevaReceta() {
  const abiertas = bolsas.value.filter((b) => !b.fecha_terminada);
  const ultima = recetas.value[0];
  const [r, setR] = useState({
    bolsa_id: abiertas[0]?.id || '', metodo: ultima?.metodo || 'v60',
    dosis_g: ultima?.dosis_g || 15, agua_g: ultima?.agua_g || 250, temperatura_c: ultima?.temperatura_c || 93,
    molino: ultima?.molino || '', molienda: ultima?.molienda || '', tiempo: mmss(ultima?.tiempo_s) || '',
    acidez: 3, dulzor: 3, cuerpo: 3, amargor: 3, sensaciones: '', valoracion: 7,
  });
  const [guardando, setGuardando] = useState(false);
  const set = (k) => (e) => setR({ ...r, [k]: e?.target ? e.target.value : e });
  const ratio = r.dosis_g && r.agua_g ? (r.agua_g / r.dosis_g).toLocaleString(idioma.value, { maximumFractionDigits: 1 }) : '—';

  async function guardar(e) {
    e.preventDefault();
    setGuardando(true);
    const fila = {
      bolsa_id: r.bolsa_id || null, metodo: r.metodo,
      dosis_g: Number(r.dosis_g) || null, agua_g: Number(r.agua_g) || null, temperatura_c: Number(r.temperatura_c) || null,
      molino: r.molino || null, molienda: r.molienda || null, tiempo_s: aSegundos(r.tiempo),
      acidez: r.acidez, dulzor: r.dulzor, cuerpo: r.cuerpo, amargor: r.amargor,
      sensaciones: r.sensaciones || null, valoracion: Number(r.valoracion) || null,
    };
    fila.sugerencia_ia = sugerir(fila);
    try { await crearReceta(fila); ir('/diario'); } catch { alert(t('error')); setGuardando(false); }
  }

  return (
    <form class="pantalla formulario" onSubmit={guardar}>
      <Cabecera titulo={t('nueva_receta')} />
      <Campo label={t('cafe')}>
        <select value={r.bolsa_id} onChange={set('bolsa_id')}>
          <option value="">{t('ninguno')}</option>
          {abiertas.map((b) => <option value={b.id}>{nombreBolsa(b)}</option>)}
        </select>
      </Campo>
      <Campo label={t('metodo')}>
        <select value={r.metodo} onChange={set('metodo')}>{METODOS.map((m) => <option value={m}>{METODO_NOMBRE[m]}</option>)}</select>
      </Campo>
      <div class="rejilla3">
        <Campo label={t('dosis')}><input type="number" inputMode="decimal" step="0.1" value={r.dosis_g} onInput={set('dosis_g')} /></Campo>
        <Campo label={t('agua')}><input type="number" inputMode="decimal" value={r.agua_g} onInput={set('agua_g')} /></Campo>
        <Campo label={t('ratio')}><output class="salida">1:{ratio}</output></Campo>
        <Campo label={t('temperatura')}><input type="number" inputMode="numeric" value={r.temperatura_c} onInput={set('temperatura_c')} /></Campo>
        <Campo label={t('molienda')}><input value={r.molienda} onInput={set('molienda')} placeholder="22" /></Campo>
        <Campo label={t('tiempo')}><input value={r.tiempo} onInput={set('tiempo')} placeholder="2:45" inputMode="numeric" /></Campo>
      </div>
      <Campo label={t('molino')}><input value={r.molino} onInput={set('molino')} /></Campo>
      <div class="tarjeta">
        <Escala label={t('acidez')} value={r.acidez} onInput={set('acidez')} />
        <Escala label={t('dulzor')} value={r.dulzor} onInput={set('dulzor')} />
        <Escala label={t('cuerpo')} value={r.cuerpo} onInput={set('cuerpo')} />
        <Escala label={t('amargor')} value={r.amargor} onInput={set('amargor')} />
      </div>
      <Campo label={t('sensaciones')}><textarea rows="3" value={r.sensaciones} onInput={set('sensaciones')} placeholder={t('sensaciones_ph')} /></Campo>
      <Campo label={`${t('valoracion')}: ${r.valoracion}/10`}>
        <input type="range" min="1" max="10" value={r.valoracion} onInput={set('valoracion')} />
      </Campo>
      <div class="botones fijo">
        <button type="button" class="btn secundario" onClick={atras}>{t('cancelar')}</button>
        <button class="btn primario" disabled={guardando}>{t('guardar')}</button>
      </div>
    </form>
  );
}

function Coleccion() {
  const ano = new Date().getFullYear();
  const delAno = bolsas.value.filter((b) => (b.fecha_apertura || '').startsWith(String(ano)));
  const kg = delAno.reduce((s, b) => s + (Number(b.peso_g) || 0), 0) / 1000;
  const origenes = new Set(bolsas.value.map((b) => b.pais_origen).filter(Boolean)).size;
  return (
    <>
      <div class="rejilla3 stats">
        <div class="tarjeta"><b>{bolsas.value.length}</b><small>{t('bolsas')}</small></div>
        <div class="tarjeta"><b>{kg.toLocaleString(idioma.value, { maximumFractionDigits: 1 })} kg</b><small>{t('kg_ano', { y: ano })}</small></div>
        <div class="tarjeta"><b>{origenes}</b><small>{t('origenes')}</small></div>
      </div>
      <button class="btn primario ancho" onClick={() => ir('/escanear')}><Icono n="scan" size={18} />{t('escanear')}</button>
      {bolsas.value.length === 0 && <Vacio texto={t('sin_bolsas')} />}
      <div class="rejilla2">
        {bolsas.value.map((b) => (
          <a class="tarjeta bolsa" href={'#/bolsa/' + b.id}>
            {b.foto_url ? <img src={b.foto_url} alt="" /> : <div class="foto-vacia" />}
            <b>{nombreBolsa(b)}</b>
            <small>{[b.tostador_texto, b.proceso].filter(Boolean).join(' · ')}</small>
            <small class={b.fecha_terminada ? 'estado' : 'estado abierta'}>{b.fecha_terminada ? t('terminada') : t('abierta')}{b.favorito ? ' · ★' : ''}</small>
          </a>
        ))}
      </div>
    </>
  );
}

export function FichaBolsa({ id }) {
  const b = bolsas.value.find((x) => x.id === id);
  if (!b) return <div class="pantalla"><Cabecera titulo={t('coleccion')} /><Vacio texto={t('sin_bolsas')} /></div>;
  const f = frescura(b.fecha_tueste);
  const suyas = recetas.value.filter((r) => r.bolsa_id === id);
  return (
    <div class="pantalla">
      <Cabecera titulo={nombreBolsa(b)} />
      {b.foto_url && <img class="foto pequena" src={b.foto_url} alt="" />}
      <div class="tarjeta lista-datos">
        {[[t('tostador'), b.tostador_texto], [t('pais_origen'), b.pais_origen], [t('proceso'), b.proceso], [t('variedad'), b.variedad],
          [t('peso'), b.peso_g && `${b.peso_g} g`], [t('fecha_tueste'), fechaCorta(b.fecha_tueste, idioma.value)]]
          .filter(([, v]) => v).map(([k, v]) => <div><small>{k}</small><b>{v}</b></div>)}
        {b.notas_cata?.length > 0 && <div class="ancha"><small>{t('notas').split(' (')[0]}</small><b>{b.notas_cata.join(', ')}</b></div>}
      </div>
      {f && <p class={'pill ' + f.estado}>{t('dias_tueste', { n: f.d })} · {t(f.estado)}</p>}
      <Campo label={`${t('valoracion')}: ${b.valoracion || '—'}/10`}>
        <input type="range" min="1" max="10" value={b.valoracion || 5} onChange={(e) => editarBolsa(id, { valoracion: Number(e.target.value) })} />
      </Campo>
      <div class="botones">
        <button class={'btn ' + (b.favorito ? 'primario' : 'secundario')} aria-pressed={!!b.favorito} onClick={() => editarBolsa(id, { favorito: !b.favorito })}>
          <Icono n="estrella" size={18} />{t('favorito')}
        </button>
        {!b.fecha_terminada && <button class="btn secundario" onClick={() => editarBolsa(id, { fecha_terminada: new Date().toISOString().slice(0, 10) })}>{t('marcar_terminada')}</button>}
      </div>
      {suyas.length > 0 && <h2>{t('recetas')}</h2>}
      {suyas.map((r) => <TarjetaReceta r={r} />)}
      <BotonBorrar alBorrar={() => { borrarBolsa(id); ir('/diario/coleccion'); }} />
    </div>
  );
}
