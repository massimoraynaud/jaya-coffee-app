import { signal } from '@preact/signals';

// Instalación como app (Android/escritorio muestran el botón; iPhone se instala desde "Compartir")
let evento = null;
export const puedeInstalar = signal(false);

addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); evento = e; puedeInstalar.value = true; });
addEventListener('appinstalled', () => { puedeInstalar.value = false; });

export async function instalar() {
  if (!evento) return;
  evento.prompt();
  await evento.userChoice;
  evento = null; puedeInstalar.value = false;
}

export const esIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent);
export const instalada = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

// Funciona sin conexión gracias al service worker
export function registrarSW() {
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}
