import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';

// base './' permite publicar la app en cualquier carpeta (GitHub Pages, Netlify…)
export default defineConfig({ base: './', plugins: [preact()] });
