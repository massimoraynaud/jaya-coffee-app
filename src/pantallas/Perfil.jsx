import { useState } from 'preact/hooks';
import { t, tr, idioma, setIdioma, IDIOMAS, PAISES, paisDetectado } from '../lib/i18n.js';
import { perfil, guardarPerfil, cerrarSesion, enviarEnlace, DEMO } from '../lib/db.js';
import { NOTAS_SABOR, PROCESOS, METODOS, METODO_NOMBRE } from '../data/contenido.js';
import { Chip, Campo, Icono, ir } from '../ui.jsx';
import { instalar, puedeInstalar, esIOS, instalada } from '../lib/pwa.js';

const alternar = (lista = [], v) => (lista.includes(v) ? lista.filter((x) => x !== v) : [...lista, v]);

// Test de paladar: se usa al empezar y desde el perfil
export function TestPaladar({ alTerminar, inicial }) {
  const [p, setP] = useState({
    nombre: '', pais: paisDetectado, idioma: idioma.value, notas_favoritas: [], procesos_favoritos: [], metodos: [], nivel: 'aficionado',
    ...(inicial || {}),
  });
  const [guardando, setGuardando] = useState(false);
  const set = (k, v) => setP({ ...p, [k]: v });

  async function enviar(e) {
    e.preventDefault();
    setGuardando(true);
    try { await guardarPerfil(p); alTerminar?.(); } catch { alert(t('error')); setGuardando(false); }
  }

  return (
    <form class="formulario" onSubmit={enviar}>
      <div class="rejilla2">
        <Campo label={t('idioma')}>
          <select value={idioma.value} onChange={(e) => { setIdioma(e.target.value); set('idioma', e.target.value); }}>
            {IDIOMAS.map(([id, n]) => <option value={id}>{n}</option>)}
          </select>
        </Campo>
        <Campo label={t('pais')}>
          <select value={p.pais} onChange={(e) => set('pais', e.target.value)}>
            {PAISES.map(([id, n]) => <option value={id}>{n}</option>)}
          </select>
        </Campo>
      </div>
      <Campo label={t('nombre')}><input value={p.nombre || ''} onInput={(e) => set('nombre', e.target.value)} autoComplete="given-name" /></Campo>
      <fieldset><legend>{t('notas_favoritas')}</legend>
        <div class="chips">{NOTAS_SABOR.map((n) => <Chip activo={p.notas_favoritas?.includes(n.id)} onClick={() => set('notas_favoritas', alternar(p.notas_favoritas, n.id))}>{tr(n)}</Chip>)}</div>
      </fieldset>
      <fieldset><legend>{t('procesos_fav')}</legend>
        <div class="chips">{PROCESOS.map((n) => <Chip activo={p.procesos_favoritos?.includes(n.id)} onClick={() => set('procesos_favoritos', alternar(p.procesos_favoritos, n.id))}>{tr(n)}</Chip>)}</div>
      </fieldset>
      <fieldset><legend>{t('metodos_q')}</legend>
        <div class="chips">{METODOS.filter((m) => m !== 'otro').map((m) => <Chip activo={p.metodos?.includes(m)} onClick={() => set('metodos', alternar(p.metodos, m))}>{METODO_NOMBRE[m]}</Chip>)}</div>
      </fieldset>
      <fieldset><legend>{t('nivel_q')}</legend>
        <div class="chips">{['principiante', 'aficionado', 'experto'].map((n) => <Chip activo={p.nivel === n} onClick={() => set('nivel', n)}>{t(n)}</Chip>)}</div>
      </fieldset>
      <button class="btn primario ancho" disabled={guardando}>{t('continuar')}</button>
    </form>
  );
}

export function Bienvenida() {
  return (
    <div class="pantalla bienvenida">
      <div class="marca">JAYA COFFEE</div>
      <h1>{t('bienvenida')}</h1>
      <p class="sub">{t('bienvenida_sub')}</p>
      <TestPaladar alTerminar={() => ir('/')} />
    </div>
  );
}

export function Login() {
  const [email, setEmail] = useState('');
  const [estado, setEstado] = useState('');
  async function enviar(e) {
    e.preventDefault();
    setEstado('enviando');
    try { await enviarEnlace(email); setEstado('ok'); } catch { setEstado('error'); }
  }
  return (
    <div class="pantalla bienvenida">
      <div class="marca">JAYA COFFEE</div>
      <h1>{t('login_titulo')}</h1>
      <p class="sub">{t('login_sub')}</p>
      <div class="chips">{IDIOMAS.map(([id, n]) => <Chip activo={idioma.value === id} onClick={() => setIdioma(id)}>{n}</Chip>)}</div>
      {estado === 'ok' ? <p class="aviso">{t('enlace_enviado')}</p> : (
        <form class="formulario" onSubmit={enviar}>
          <Campo label={t('email')}><input type="email" required value={email} onInput={(e) => setEmail(e.target.value)} autoComplete="email" /></Campo>
          <button class="btn primario ancho" disabled={estado === 'enviando'}>{t('enviar_enlace')}</button>
          {estado === 'error' && <p class="aviso">{t('error')}</p>}
        </form>
      )}
    </div>
  );
}

export function Perfil() {
  const [editando, setEditando] = useState(false);
  const p = perfil.value || {};
  const nombres = (lista, fuente) => (lista || []).map((id) => tr(fuente.find((x) => x.id === id)) || id).join(', ');
  return (
    <div class="pantalla">
      <h1 class="titulo">{t('perfil')}{p.nombre ? ` · ${p.nombre}` : ''}</h1>
      {!instalada() && (puedeInstalar.value || esIOS()) && (
        <div class="tarjeta instalar">
          <b>{t('instalar')}</b>
          {puedeInstalar.value ? <button class="btn primario" onClick={instalar}>{t('instalar_btn')}</button> : <small>{t('instalar_ios')}</small>}
        </div>
      )}
      {editando ? <TestPaladar inicial={p} alTerminar={() => setEditando(false)} /> : (
        <div class="tarjeta lista-datos">
          <div><small>{t('idioma')}</small><b>{IDIOMAS.find(([id]) => id === idioma.value)?.[1]}</b></div>
          <div><small>{t('pais')}</small><b>{PAISES.find(([id]) => id === p.pais)?.[1] || p.pais || '—'}</b></div>
          <div class="ancha"><small>{t('notas_favoritas')}</small><b>{nombres(p.notas_favoritas, NOTAS_SABOR) || '—'}</b></div>
          <div class="ancha"><small>{t('procesos_fav')}</small><b>{nombres(p.procesos_favoritos, PROCESOS) || '—'}</b></div>
          <div class="ancha"><small>{t('metodos_q')}</small><b>{(p.metodos || []).map((m) => METODO_NOMBRE[m]).join(', ') || '—'}</b></div>
          <div><small>{t('nivel_q')}</small><b>{p.nivel ? t(p.nivel) : '—'}</b></div>
          <button class="btn secundario ancha" onClick={() => setEditando(true)}>{t('editar')}</button>
        </div>
      )}
      {DEMO && <p class="aviso">{t('modo_demo')}</p>}
      <button class="enlace peligro" onClick={cerrarSesion}><Icono n="perfil" size={16} /> {t('cerrar_sesion')}</button>
    </div>
  );
}
