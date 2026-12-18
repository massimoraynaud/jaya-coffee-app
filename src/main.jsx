import { render } from 'preact';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/poppins/latin-700.css';
import './estilos.css';
import { idioma } from './lib/i18n.js';
import { registrarSW } from './lib/pwa.js';
import { App } from './app.jsx';

document.documentElement.lang = idioma.value;
render(<App />, document.getElementById('app'));
registrarSW();
