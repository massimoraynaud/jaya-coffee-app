import { useEffect, useState } from 'preact/hooks';
import { t, tr, idioma } from '../lib/i18n.js';
import { guias } from '../lib/db.js';
import { mmss } from '../lib/util.js';
import { Icono, Cabecera, Campo, Vacio } from '../ui.jsx';

export function Preparar() {
  return (
    <div class="pantalla">
      <h1 class="titulo">{t('guias_prep')}</h1>
      {guias.value.map((g) => (
        <a class="tarjeta fila" href={'#/preparar/' + g.id}>
          <div>
            <b>{tr(g.titulo)}</b>
            <small>{g.dosis_g} g · {g.agua_g} g · {g.temperatura_c} °C · {mmss(g.tiempo_total_s)}</small>
          </div>
          <span class="chip">{t(g.dificultad)}</span>
        </a>
      ))}
    </div>
  );
}

export function GuiaPreparacion({ id }) {
  const g = guias.value.find((x) => String(x.id) === id);
  const [dosis, setDosis] = useState(g?.dosis_g || 15);
  const [seg, setSeg] = useState(0);
  const [corriendo, setCorriendo] = useState(false);

  useEffect(() => {
    if (!corriendo) return;
    const inicio = Date.now() - seg * 1000;
    const iv = setInterval(() => setSeg(Math.floor((Date.now() - inicio) / 1000)), 250);
    return () => clearInterval(iv);
  }, [corriendo]);

  if (!g) return <div class="pantalla"><Cabecera titulo={t('guias_prep')} /><Vacio texto="—" /></div>;
  const ratio = g.agua_g / g.dosis_g;
  const factor = dosis / g.dosis_g;
  const pasos = g.pasos || [];
  // Paso actual: el último cuyo segundo ya ha llegado
  const actual = seg === 0 && !corriendo ? -1 : pasos.reduce((a, p, i) => ((p.s ?? 0) <= seg ? i : a), 0);
  // Escala las cantidades "NN g" del texto a la dosis elegida
  const escalar = (txt) => (factor === 1 ? txt : txt.replace(/(\d+) g/g, (_, n) => `${Math.round(n * factor)} g`));

  return (
    <div class="pantalla">
      <Cabecera titulo={tr(g.titulo)} />
      <div class="tarjeta calc">
        <b>{t('ratio_calc')}</b>
        <div class="rejilla3">
          <Campo label={t('dosis')}><input type="number" inputMode="decimal" value={dosis} onInput={(e) => setDosis(Number(e.target.value) || 0)} /></Campo>
          <Campo label={t('agua')}><output class="salida">{Math.round(dosis * ratio)} g</output></Campo>
          <Campo label={t('ratio')}><output class="salida">1:{ratio.toLocaleString(idioma.value, { maximumFractionDigits: 1 })}</output></Campo>
        </div>
        <small>{t('temperatura')}: {g.temperatura_c} °C · {t('molienda')}: {tr(g.molienda)}</small>
      </div>

      <div class="crono" role="timer" aria-live="off">{mmss(seg)}</div>
      <div class="botones">
        <button class="btn primario" onClick={() => setCorriendo(!corriendo)}>
          <Icono n={corriendo ? 'pausa' : 'play'} size={18} />{corriendo ? t('pausar') : t('empezar')}
        </button>
        <button class="btn secundario" onClick={() => { setCorriendo(false); setSeg(0); }}>{t('reiniciar')}</button>
      </div>

      <ol class="pasos">
        {pasos.map((p, i) => (
          <li class={i === actual ? 'actual' : i < actual ? 'hecho' : ''}>
            <span class="t">{mmss(p.s ?? 0)}</span>
            <span>{escalar(tr(p.texto))}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
