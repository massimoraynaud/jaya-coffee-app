import { signal, computed } from '@preact/signals';

// Textos de la interfaz. Para añadir un idioma: copia el bloque "es" y tradúcelo.
const textos = {
  es: {
    tab_inicio: 'Inicio', tab_guia: 'Guía', tab_diario: 'Diario', tab_preparar: 'Preparar', tab_perfil: 'Perfil',
    hola_m: 'Buenos días', hola_t: 'Buenas tardes', hola_n: 'Buenas noches',
    tu_cafe_hoy: 'Tu café de hoy', sin_cafe: 'Aún no tienes ningún café abierto',
    sin_cafe_sub: 'Escanea la bolsa que estás tomando y empieza tu colección.',
    dias_tueste: '{n} días desde tueste', optimo: 'óptimo', reposando: 'reposando', pasado: 'pierde frescura',
    quedan_g: 'Quedan ~{n} g', escanear: 'Escanear bolsa', escanear_sub: 'Foto y listo',
    nueva_receta: 'Nueva receta', nueva_receta_sub: 'Apunta y mejora',
    guias_prep: 'Guías de preparación', guias_prep_sub: 'Paso a paso',
    guia_jaya: 'Guía Jaya', guia_cerca: 'Guía Jaya cerca de ti', ver_todo: 'Ver todo',
    guia_intro: 'Un local tiene el sello o no lo tiene: cumple los 12 criterios en dos visitas anónimas. Se revisa cada año y nadie paga por aparecer.',
    criterios_titulo: 'Los 12 criterios del sello', todas: 'Todas', con_filtro: 'Métodos de filtro', vende_cafe: 'Venta de café',
    lista: 'Lista', mapa: 'Mapa', verificado: 'Verificado', verificado_el: 'Verificado · {f}',
    colaboracion: 'Jaya Coffee colabora con este local', guia_vacia: 'Pronto añadiremos cafeterías en tu zona.',
    como_llegar: 'Cómo llegar', web: 'Web', volver: 'Volver',
    diario: 'Mi diario', recetas: 'Recetas', coleccion: 'Colección',
    sin_recetas: 'Todavía no hay recetas. Apunta la próxima vez que prepares café.',
    sin_bolsas: 'Tu colección está vacía. Escanea tu primera bolsa.',
    bolsas: 'bolsas', kg_ano: 'en {y}', origenes: 'orígenes',
    metodo: 'Método', cafe: 'Café', ninguno: 'Sin bolsa', dosis: 'Dosis (g)', agua: 'Agua (g)', ratio: 'Ratio',
    temperatura: 'Temp. (°C)', molino: 'Molino', molienda: 'Molienda', tiempo: 'Tiempo (m:ss)',
    acidez: 'Acidez', dulzor: 'Dulzor', cuerpo: 'Cuerpo', amargor: 'Amargor',
    sensaciones: 'Sensaciones', sensaciones_ph: '¿Qué notas? ¿Cómo es el final?', valoracion: 'Valoración',
    guardar: 'Guardar', cancelar: 'Cancelar', borrar: 'Borrar', confirmar_borrar: 'Pulsa otra vez para borrar', sugerencia: 'Sugerencia Jaya',
    hacer_foto: 'Hacer foto de la bolsa', leyendo: 'Leyendo la etiqueta…',
    escaner_demo: 'Modo demo: rellena los datos a mano. Con Supabase activo, la IA los leerá de la foto.',
    escaner_error: 'No he podido leer la etiqueta. Completa los datos a mano.',
    revisa_datos: 'Revisa los datos', tostador: 'Tostador', nombre_cafe: 'Nombre del café', pais_origen: 'País de origen',
    proceso: 'Proceso', variedad: 'Variedad', notas: 'Notas de cata (separadas por comas)', peso: 'Peso (g)',
    fecha_tueste: 'Fecha de tueste', guardar_coleccion: 'Guardar en mi colección',
    terminada: 'Terminada', marcar_terminada: 'Marcar como terminada', favorito: 'Favorito', abierta: 'Abierta',
    ratio_calc: 'Calculadora', empezar: 'Empezar', pausar: 'Pausar', reiniciar: 'Reiniciar', paso: 'Paso',
    facil: 'Fácil', media: 'Media', avanzada: 'Avanzada',
    perfil: 'Perfil', idioma: 'Idioma', pais: 'País', tus_gustos: 'Tus gustos', editar: 'Editar',
    cerrar_sesion: 'Cerrar sesión', instalar: 'Instala la app',
    instalar_ios: 'En iPhone: pulsa Compartir y luego "Añadir a pantalla de inicio".', instalar_btn: 'Instalar',
    modo_demo: 'Modo demo: tus datos se guardan solo en este dispositivo.',
    bienvenida: 'Bienvenido a Jaya Coffee', bienvenida_sub: 'Tu guía de café de especialidad. Cuéntanos tus gustos y te recomendaremos mejor.',
    notas_favoritas: '¿Qué sabores te gustan?', procesos_fav: '¿Qué procesos prefieres?', metodos_q: '¿Cómo preparas el café?',
    nivel_q: 'Tu nivel', principiante: 'Principiante', aficionado: 'Aficionado', experto: 'Experto',
    no_se: 'No lo sé', continuar: 'Continuar', entrar: 'Entrar',
    login_titulo: 'Entra con tu email', login_sub: 'Te enviamos un enlace para entrar, sin contraseña.',
    email: 'Email', enviar_enlace: 'Enviar enlace', enlace_enviado: 'Revisa tu correo y pulsa el enlace.',
    nombre: 'Tu nombre', error: 'Algo ha fallado. Inténtalo de nuevo.',
    s_ok: 'Equilibrada. Repite esta receta y prueba a cambiar una sola variable para afinar.',
    s_acida: 'Está subextraído (ácido y poco dulce): muele un poco más fino o sube 1-2 °C.',
    s_amarga: 'Está sobreextraído (amargo y seco): muele un poco más grueso o baja 1-2 °C.',
    s_aguada: 'Poco cuerpo: prueba un ratio más corto (más café para la misma agua).',
    s_rapida: 'El tiempo es corto para este método: muele más fino para alargar el contacto.',
    s_lenta: 'El tiempo es largo para este método: muele más grueso.',
  },
  fr: {
    tab_inicio: 'Accueil', tab_guia: 'Guide', tab_diario: 'Carnet', tab_preparar: 'Préparer', tab_perfil: 'Profil',
    hola_m: 'Bonjour', hola_t: 'Bon après-midi', hola_n: 'Bonsoir',
    tu_cafe_hoy: 'Ton café du jour', sin_cafe: "Tu n'as aucun café ouvert",
    sin_cafe_sub: 'Scanne le paquet que tu bois et commence ta collection.',
    dias_tueste: '{n} jours après torréfaction', optimo: 'optimal', reposando: 'en repos', pasado: 'perd en fraîcheur',
    quedan_g: 'Reste ~{n} g', escanear: 'Scanner un paquet', escanear_sub: 'Une photo suffit',
    nueva_receta: 'Nouvelle recette', nueva_receta_sub: 'Note et progresse',
    guias_prep: 'Guides de préparation', guias_prep_sub: 'Pas à pas',
    guia_jaya: 'Guide Jaya', guia_cerca: 'Guide Jaya près de toi', ver_todo: 'Tout voir',
    guia_intro: "Un lieu a le label ou ne l'a pas : il remplit les 12 critères lors de deux visites anonymes. Revu chaque année, personne ne paie pour y figurer.",
    criterios_titulo: 'Les 12 critères du label', todas: 'Tous', con_filtro: 'Méthodes douces', vende_cafe: 'Vente de café',
    lista: 'Liste', mapa: 'Carte', verificado: 'Vérifié', verificado_el: 'Vérifié · {f}',
    colaboracion: 'Jaya Coffee collabore avec ce lieu', guia_vacia: 'Bientôt des cafés dans ta zone.',
    como_llegar: 'Itinéraire', web: 'Site', volver: 'Retour',
    diario: 'Mon carnet', recetas: 'Recettes', coleccion: 'Collection',
    sin_recetas: 'Pas encore de recette. Note la prochaine fois que tu prépares un café.',
    sin_bolsas: 'Ta collection est vide. Scanne ton premier paquet.',
    bolsas: 'paquets', kg_ano: 'en {y}', origenes: 'origines',
    metodo: 'Méthode', cafe: 'Café', ninguno: 'Sans paquet', dosis: 'Dose (g)', agua: 'Eau (g)', ratio: 'Ratio',
    temperatura: 'Temp. (°C)', molino: 'Moulin', molienda: 'Mouture', tiempo: 'Temps (m:ss)',
    acidez: 'Acidité', dulzor: 'Douceur', cuerpo: 'Corps', amargor: 'Amertume',
    sensaciones: 'Ressenti', sensaciones_ph: 'Quelles notes ? Quelle finale ?', valoracion: 'Note',
    guardar: 'Enregistrer', cancelar: 'Annuler', borrar: 'Supprimer', confirmar_borrar: 'Touche encore pour supprimer', sugerencia: 'Conseil Jaya',
    hacer_foto: 'Prendre le paquet en photo', leyendo: "Lecture de l'étiquette…",
    escaner_demo: "Mode démo : remplis les champs à la main. Avec Supabase actif, l'IA les lira sur la photo.",
    escaner_error: "Je n'ai pas pu lire l'étiquette. Complète à la main.",
    revisa_datos: 'Vérifie les infos', tostador: 'Torréfacteur', nombre_cafe: 'Nom du café', pais_origen: "Pays d'origine",
    proceso: 'Process', variedad: 'Variété', notas: 'Notes (séparées par des virgules)', peso: 'Poids (g)',
    fecha_tueste: 'Date de torréfaction', guardar_coleccion: 'Ajouter à ma collection',
    terminada: 'Terminé', marcar_terminada: 'Marquer comme terminé', favorito: 'Favori', abierta: 'Ouvert',
    ratio_calc: 'Calculatrice', empezar: 'Démarrer', pausar: 'Pause', reiniciar: 'Recommencer', paso: 'Étape',
    facil: 'Facile', media: 'Moyenne', avanzada: 'Avancée',
    perfil: 'Profil', idioma: 'Langue', pais: 'Pays', tus_gustos: 'Tes goûts', editar: 'Modifier',
    cerrar_sesion: 'Se déconnecter', instalar: "Installe l'app",
    instalar_ios: "Sur iPhone : touche Partager puis « Sur l'écran d'accueil ».", instalar_btn: 'Installer',
    modo_demo: 'Mode démo : tes données restent sur cet appareil.',
    bienvenida: 'Bienvenue chez Jaya Coffee', bienvenida_sub: 'Ton guide du café de spécialité. Dis-nous tes goûts pour de meilleures recommandations.',
    notas_favoritas: 'Quelles saveurs aimes-tu ?', procesos_fav: 'Quels process préfères-tu ?', metodos_q: 'Comment prépares-tu ton café ?',
    nivel_q: 'Ton niveau', principiante: 'Débutant', aficionado: 'Amateur', experto: 'Expert',
    no_se: 'Je ne sais pas', continuar: 'Continuer', entrar: 'Entrer',
    login_titulo: 'Connecte-toi avec ton email', login_sub: 'On t’envoie un lien de connexion, sans mot de passe.',
    email: 'Email', enviar_enlace: 'Envoyer le lien', enlace_enviado: 'Ouvre ton email et clique sur le lien.',
    nombre: 'Ton prénom', error: 'Une erreur est survenue. Réessaie.',
    s_ok: 'Équilibré. Refais cette recette et ne change qu’une variable à la fois pour affiner.',
    s_acida: 'Sous-extrait (acide, peu sucré) : moud un peu plus fin ou monte de 1-2 °C.',
    s_amarga: 'Sur-extrait (amer, sec) : moud un peu plus gros ou baisse de 1-2 °C.',
    s_aguada: 'Peu de corps : essaie un ratio plus court (plus de café pour la même eau).',
    s_rapida: 'Temps court pour cette méthode : moud plus fin pour allonger le contact.',
    s_lenta: 'Temps long pour cette méthode : moud plus gros.',
  },
  en: {
    tab_inicio: 'Home', tab_guia: 'Guide', tab_diario: 'Journal', tab_preparar: 'Brew', tab_perfil: 'Profile',
    hola_m: 'Good morning', hola_t: 'Good afternoon', hola_n: 'Good evening',
    tu_cafe_hoy: 'Your coffee today', sin_cafe: 'No open coffee yet',
    sin_cafe_sub: 'Scan the bag you are drinking and start your collection.',
    dias_tueste: '{n} days off roast', optimo: 'peak', reposando: 'resting', pasado: 'fading',
    quedan_g: '~{n} g left', escanear: 'Scan a bag', escanear_sub: 'Just a photo',
    nueva_receta: 'New recipe', nueva_receta_sub: 'Log and improve',
    guias_prep: 'Brew guides', guias_prep_sub: 'Step by step',
    guia_jaya: 'Jaya Guide', guia_cerca: 'Jaya Guide near you', ver_todo: 'See all',
    guia_intro: 'A café either has the seal or not: it meets all 12 criteria across two anonymous visits. Reviewed yearly, nobody pays to be listed.',
    criterios_titulo: 'The 12 seal criteria', todas: 'All', con_filtro: 'Filter brews', vende_cafe: 'Sells beans',
    lista: 'List', mapa: 'Map', verificado: 'Verified', verificado_el: 'Verified · {f}',
    colaboracion: 'Jaya Coffee works with this café', guia_vacia: 'Cafés in your area coming soon.',
    como_llegar: 'Directions', web: 'Website', volver: 'Back',
    diario: 'My journal', recetas: 'Recipes', coleccion: 'Collection',
    sin_recetas: 'No recipes yet. Log the next coffee you brew.',
    sin_bolsas: 'Your collection is empty. Scan your first bag.',
    bolsas: 'bags', kg_ano: 'in {y}', origenes: 'origins',
    metodo: 'Method', cafe: 'Coffee', ninguno: 'No bag', dosis: 'Dose (g)', agua: 'Water (g)', ratio: 'Ratio',
    temperatura: 'Temp. (°C)', molino: 'Grinder', molienda: 'Grind', tiempo: 'Time (m:ss)',
    acidez: 'Acidity', dulzor: 'Sweetness', cuerpo: 'Body', amargor: 'Bitterness',
    sensaciones: 'Tasting notes', sensaciones_ph: 'What do you taste? How is the finish?', valoracion: 'Rating',
    guardar: 'Save', cancelar: 'Cancel', borrar: 'Delete', confirmar_borrar: 'Tap again to delete', sugerencia: 'Jaya tip',
    hacer_foto: 'Take a photo of the bag', leyendo: 'Reading the label…',
    escaner_demo: 'Demo mode: fill in the details by hand. With Supabase on, AI reads them from the photo.',
    escaner_error: "Couldn't read the label. Please fill it in by hand.",
    revisa_datos: 'Check the details', tostador: 'Roaster', nombre_cafe: 'Coffee name', pais_origen: 'Origin country',
    proceso: 'Process', variedad: 'Variety', notas: 'Tasting notes (comma separated)', peso: 'Weight (g)',
    fecha_tueste: 'Roast date', guardar_coleccion: 'Add to my collection',
    terminada: 'Finished', marcar_terminada: 'Mark as finished', favorito: 'Favourite', abierta: 'Open',
    ratio_calc: 'Calculator', empezar: 'Start', pausar: 'Pause', reiniciar: 'Reset', paso: 'Step',
    facil: 'Easy', media: 'Medium', avanzada: 'Advanced',
    perfil: 'Profile', idioma: 'Language', pais: 'Country', tus_gustos: 'Your taste', editar: 'Edit',
    cerrar_sesion: 'Sign out', instalar: 'Install the app',
    instalar_ios: 'On iPhone: tap Share, then "Add to Home Screen".', instalar_btn: 'Install',
    modo_demo: 'Demo mode: your data stays on this device only.',
    bienvenida: 'Welcome to Jaya Coffee', bienvenida_sub: 'Your specialty coffee guide. Tell us your taste for better picks.',
    notas_favoritas: 'Which flavours do you like?', procesos_fav: 'Which processes do you prefer?', metodos_q: 'How do you brew?',
    nivel_q: 'Your level', principiante: 'Beginner', aficionado: 'Enthusiast', experto: 'Expert',
    no_se: "I don't know", continuar: 'Continue', entrar: 'Enter',
    login_titulo: 'Sign in with your email', login_sub: 'We send you a sign-in link, no password needed.',
    email: 'Email', enviar_enlace: 'Send link', enlace_enviado: 'Check your inbox and tap the link.',
    nombre: 'Your name', error: 'Something went wrong. Please try again.',
    s_ok: 'Balanced. Repeat this recipe and change one variable at a time to fine-tune.',
    s_acida: 'Under-extracted (sour, not sweet): grind a little finer or go 1-2 °C hotter.',
    s_amarga: 'Over-extracted (bitter, dry): grind a little coarser or go 1-2 °C cooler.',
    s_aguada: 'Thin body: try a shorter ratio (more coffee for the same water).',
    s_rapida: 'Short time for this method: grind finer to extend contact.',
    s_lenta: 'Long time for this method: grind coarser.',
  },
};

export const IDIOMAS = [['es', 'Español'], ['fr', 'Français'], ['en', 'English']];
export const PAISES = [['FR', 'France'], ['ES', 'España'], ['BE', 'Belgique'], ['CH', 'Suisse'], ['PT', 'Portugal'], ['IT', 'Italia'], ['DE', 'Deutschland'], ['GB', 'United Kingdom'], ['US', 'United States'], ['MX', 'México'], ['CO', 'Colombia'], ['AR', 'Argentina']];

function detectar() {
  const nav = (navigator.language || 'es').toLowerCase();
  const idioma = textos[nav.slice(0, 2)] ? nav.slice(0, 2) : 'en';
  const region = (navigator.language.split('-')[1] || '').toUpperCase();
  const pais = region || { es: 'ES', fr: 'FR', en: 'GB' }[idioma];
  return { idioma, pais };
}

export const idioma = signal(localStorage.getItem('jaya_idioma') || detectar().idioma);
export const paisDetectado = detectar().pais;

export function setIdioma(id) {
  idioma.value = id;
  localStorage.setItem('jaya_idioma', id);
  document.documentElement.lang = id;
}

// t('clave', {n: 3}) → texto traducido
export function t(clave, vars) {
  let s = (textos[idioma.value] || textos.es)[clave] ?? textos.es[clave] ?? clave;
  if (vars) for (const k in vars) s = s.replace(`{${k}}`, vars[k]);
  return s;
}

// Contenido traducible guardado como {"es": "...", "fr": "..."}
export function tr(obj) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[idioma.value] || obj.es || obj.en || Object.values(obj)[0] || '';
}

export const lang = computed(() => idioma.value);
