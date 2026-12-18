import { useState } from 'preact/hooks';
import { t } from '../lib/i18n.js';
import { crearBolsa, leerEtiqueta, DEMO } from '../lib/db.js';
import { prepararFoto } from '../lib/util.js';
import { Icono, Cabecera, Campo, ir, atras } from '../ui.jsx';

const VACIO = { tostador_texto: '', nombre_cafe: '', pais_origen: '', proceso: '', variedad: '', notas: '', peso_g: 250, fecha_tueste: '' };

export function Escanear() {
  const [fase, setFase] = useState('foto'); // foto | leyendo | revisar
  const [miniatura, setMiniatura] = useState(null);
  const [datos, setDatos] = useState(VACIO);
  const [aviso, setAviso] = useState(DEMO ? t('escaner_demo') : '');
  const set = (k) => (e) => setDatos({ ...datos, [k]: e.target.value });

  async function alElegir(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setFase('leyendo');
    try {
      const { ia, miniatura } = await prepararFoto(file);
      setMiniatura(miniatura);
      const leido = await leerEtiqueta(ia).catch(() => { setAviso(t('escaner_error')); return null; });
      if (leido) {
        setDatos({
          ...VACIO, ...Object.fromEntries(Object.entries(leido).filter(([, v]) => v != null && v !== '')),
          notas: (leido.notas_cata || []).join(', '), peso_g: leido.peso_g || 250,
        });
        setAviso('');
      }
    } catch { setAviso(t('escaner_error')); }
    setFase('revisar');
  }

  async function guardar(e) {
    e.preventDefault();
    const { notas, ...resto } = datos;
    const fila = {
      ...resto, foto_url: miniatura, peso_g: Number(datos.peso_g) || null, fecha_tueste: datos.fecha_tueste || null,
      notas_cata: notas.split(',').map((s) => s.trim()).filter(Boolean),
    };
    try { const b = await crearBolsa(fila); ir('/bolsa/' + b.id); } catch { alert(t('error')); }
  }

  return (
    <div class="pantalla">
      <Cabecera titulo={t('escanear')} />
      {fase !== 'revisar' && (
        <label class={'camara' + (fase === 'leyendo' ? ' leyendo' : '')}>
          <input type="file" accept="image/*" capture="environment" onChange={alElegir} disabled={fase === 'leyendo'} />
          <Icono n="scan" size={48} />
          <b>{fase === 'leyendo' ? t('leyendo') : t('hacer_foto')}</b>
        </label>
      )}
      {fase === 'foto' && DEMO && <button class="enlace" onClick={() => setFase('revisar')}>{t('revisa_datos')} →</button>}
      {aviso && <p class="aviso">{aviso}</p>}
      {fase === 'revisar' && (
        <form class="formulario" onSubmit={guardar}>
          {miniatura && <img class="foto pequena" src={miniatura} alt="" />}
          <h2>{t('revisa_datos')}</h2>
          <Campo label={t('tostador')}><input value={datos.tostador_texto} onInput={set('tostador_texto')} required /></Campo>
          <Campo label={t('nombre_cafe')}><input value={datos.nombre_cafe} onInput={set('nombre_cafe')} /></Campo>
          <div class="rejilla2">
            <Campo label={t('pais_origen')}><input value={datos.pais_origen} onInput={set('pais_origen')} /></Campo>
            <Campo label={t('proceso')}><input value={datos.proceso} onInput={set('proceso')} /></Campo>
            <Campo label={t('variedad')}><input value={datos.variedad} onInput={set('variedad')} /></Campo>
            <Campo label={t('peso')}><input type="number" inputMode="numeric" value={datos.peso_g} onInput={set('peso_g')} /></Campo>
          </div>
          <Campo label={t('notas')}><input value={datos.notas} onInput={set('notas')} /></Campo>
          <Campo label={t('fecha_tueste')}><input type="date" value={datos.fecha_tueste} onInput={set('fecha_tueste')} /></Campo>
          <div class="botones fijo">
            <button type="button" class="btn secundario" onClick={atras}>{t('cancelar')}</button>
            <button class="btn primario">{t('guardar_coleccion')}</button>
          </div>
        </form>
      )}
    </div>
  );
}
