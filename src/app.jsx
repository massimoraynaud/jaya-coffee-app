import { useEffect } from 'preact/hooks';
import { t } from './lib/i18n.js';
import { iniciar, cargando, sesion, perfil, testHecho, DEMO } from './lib/db.js';
import { ruta, Icono } from './ui.jsx';
import { Inicio } from './pantallas/Inicio.jsx';
import { Guia, FichaCafeteria } from './pantallas/Guia.jsx';
import { Diario, NuevaReceta, FichaBolsa } from './pantallas/Diario.jsx';
import { Escanear } from './pantallas/Escanear.jsx';
import { Preparar, GuiaPreparacion } from './pantallas/Preparar.jsx';
import { Perfil, Bienvenida, Login } from './pantallas/Perfil.jsx';

const TABS = [['/', 'inicio'], ['/guia', 'guia'], ['/diario', 'diario'], ['/preparar', 'preparar'], ['/perfil', 'perfil']];

function Pantalla({ r }) {
  const [, a, b] = r.split('/');
  switch (a) {
    case '': return <Inicio />;
    case 'guia': return b ? <FichaCafeteria id={b} /> : <Guia />;
    case 'diario': return <Diario tab={b} />;
    case 'receta': return <NuevaReceta />;
    case 'bolsa': return <FichaBolsa id={b} />;
    case 'escanear': return <Escanear />;
    case 'preparar': return b ? <GuiaPreparacion id={b} /> : <Preparar />;
    case 'perfil': return <Perfil />;
    default: return <Inicio />;
  }
}

export function App() {
  useEffect(() => { iniciar(); }, []);

  if (cargando.value) return <div class="cargando" aria-busy="true"><div class="marca">JAYA COFFEE</div></div>;
  if (!DEMO && !sesion.value) return <Login />;
  if (!testHecho(perfil.value)) return <Bienvenida />;

  const r = ruta.value;
  const raiz = '/' + (r.split('/')[1] || '');
  return (
    <>
      <main><Pantalla r={r} /></main>
      <nav class="tabs" aria-label="Menú">
        {TABS.map(([href, id]) => {
          const activo = raiz === href || (href === '/diario' && ['/receta', '/bolsa', '/escanear'].includes(raiz));
          return (
            <a href={'#' + href} class={activo ? 'activo' : ''} aria-current={activo ? 'page' : undefined}>
              <Icono n={id} /><span>{t('tab_' + id)}</span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
