// Contenido editorial. En modo demo la app lo lee de aquí; con Supabase, de la base de datos.

export const CRITERIOS = [
  { es: 'Trabajan con café de especialidad', fr: 'Café de spécialité', en: 'Specialty coffee' },
  { es: 'Café fresco (menos de ~2 meses desde el tueste)', fr: 'Café frais (moins de ~2 mois après torréfaction)', en: 'Fresh coffee (under ~2 months off roast)' },
  { es: 'Trazabilidad visible para el cliente', fr: 'Traçabilité visible pour le client', en: 'Traceability visible to guests' },
  { es: 'Pesan y ajustan la receta', fr: 'Recettes pesées et ajustées', en: 'Weighed, dialled-in recipes' },
  { es: 'Cuidan el agua', fr: "L'eau est traitée", en: 'Water is treated' },
  { es: 'Leche texturizada con constancia', fr: 'Lait texturé avec régularité', en: 'Consistent milk texture' },
  { es: 'Espresso, latte y al menos un filtro', fr: 'Espresso, latte et au moins une méthode douce', en: 'Espresso, latte and at least one filter' },
  { es: 'Buen café en todos los turnos', fr: 'Bon café à chaque service', en: 'Great coffee on every shift' },
  { es: 'Limpieza del material', fr: 'Matériel propre', en: 'Clean equipment' },
  { es: 'Equipo cercano y amable', fr: 'Équipe proche et aimable', en: 'Warm, friendly team' },
  { es: 'Saben asesorar en la compra de café', fr: "Savent conseiller à l'achat", en: 'Can advise on buying beans' },
  { es: 'Embalajes reciclables', fr: 'Emballages recyclables', en: 'Recyclable packaging' },
];

// Cafeterías de EJEMPLO para el modo demo. Sustitúyelas por tu listado real en Supabase.
export const CAFETERIAS_DEMO = [
  {
    id: 'demo-1', nombre: 'Cafetería de ejemplo · Centro', direccion: '1 rue Exemple', ciudad: 'Lyon', pais: 'FR',
    lat: 45.764, lng: 4.8357, tiene_filtro: true, vende_cafe: true, sello: true,
    fecha_verificacion: '2026-11-12', colaboracion_jaya: false, web: '',
    resena: { es: 'Ficha de ejemplo. Aquí irá tu reseña tras la verificación.', fr: 'Fiche exemple. Ici ira ta critique après vérification.', en: 'Sample listing. Your review goes here after verification.' },
  },
  {
    id: 'demo-2', nombre: 'Cafetería de ejemplo · Croix-Rousse', direccion: '2 rue Exemple', ciudad: 'Lyon', pais: 'FR',
    lat: 45.774, lng: 4.8317, tiene_filtro: false, vende_cafe: true, sello: true,
    fecha_verificacion: '2026-10-03', colaboracion_jaya: true, web: '',
    resena: { es: 'Ficha de ejemplo con colaboración declarada.', fr: 'Fiche exemple avec collaboration déclarée.', en: 'Sample listing with declared collaboration.' },
  },
  {
    id: 'demo-3', nombre: 'Cafetería de ejemplo · Confluence', direccion: '3 rue Exemple', ciudad: 'Lyon', pais: 'FR',
    lat: 45.743, lng: 4.818, tiene_filtro: true, vende_cafe: false, sello: true,
    fecha_verificacion: '2026-09-20', colaboracion_jaya: false, web: '',
    resena: { es: 'Ficha de ejemplo.', fr: 'Fiche exemple.', en: 'Sample listing.' },
  },
];

// Guías de preparación (contenido real). Tiempos en segundos.
export const GUIAS = [
  {
    id: 'v60', metodo: 'v60', dificultad: 'media', dosis_g: 15, agua_g: 250, temperatura_c: 93, tiempo_total_s: 180,
    titulo: { es: 'V60', fr: 'V60', en: 'V60' },
    molienda: { es: 'Media-fina, como sal fina', fr: 'Moyenne-fine, comme du sel fin', en: 'Medium-fine, like table salt' },
    pasos: [
      { s: 0, texto: { es: 'Enjuaga el filtro con agua caliente y tira esa agua.', fr: "Rince le filtre à l'eau chaude et jette l'eau.", en: 'Rinse the filter with hot water and discard it.' } },
      { s: 0, texto: { es: 'Añade el café molido, nivela y pon la báscula a cero.', fr: 'Ajoute le café moulu, nivelle et tare la balance.', en: 'Add the ground coffee, level it and tare the scale.' } },
      { s: 0, texto: { es: 'Bloom: vierte 45 g de agua y remueve suavemente.', fr: 'Bloom : verse 45 g d’eau et remue doucement.', en: 'Bloom: pour 45 g of water and swirl gently.' } },
      { s: 45, texto: { es: 'Vierte en espiral hasta 150 g.', fr: "Verse en spirale jusqu'à 150 g.", en: 'Pour in spirals up to 150 g.' } },
      { s: 75, texto: { es: 'Vierte hasta 250 g y gira el V60 para nivelar.', fr: "Verse jusqu'à 250 g et fais tourner le V60.", en: 'Pour up to 250 g and swirl the V60 to level.' } },
      { s: 180, texto: { es: 'Debe terminar de filtrar hacia los 3:00. ¡A disfrutar!', fr: "L'écoulement doit finir vers 3:00. Savoure !", en: 'Drawdown should finish around 3:00. Enjoy!' } },
    ],
  },
  {
    id: 'aeropress', metodo: 'aeropress', dificultad: 'facil', dosis_g: 15, agua_g: 220, temperatura_c: 90, tiempo_total_s: 150,
    titulo: { es: 'AeroPress', fr: 'AeroPress', en: 'AeroPress' },
    molienda: { es: 'Media, como arena', fr: 'Moyenne, comme du sable', en: 'Medium, like sand' },
    pasos: [
      { s: 0, texto: { es: 'Monta el filtro de papel y enjuágalo.', fr: 'Place le filtre papier et rince-le.', en: 'Fit the paper filter and rinse it.' } },
      { s: 0, texto: { es: 'Añade el café y vierte los 220 g de agua.', fr: 'Ajoute le café et verse les 220 g d’eau.', en: 'Add the coffee and pour all 220 g of water.' } },
      { s: 10, texto: { es: 'Remueve 3 veces y coloca el émbolo para hacer vacío.', fr: 'Remue 3 fois et place le piston pour faire le vide.', en: 'Stir 3 times and fit the plunger to hold a vacuum.' } },
      { s: 120, texto: { es: 'Gira suavemente y presiona durante 30 segundos.', fr: 'Fais tourner doucement et presse pendant 30 secondes.', en: 'Swirl gently and press for 30 seconds.' } },
      { s: 150, texto: { es: 'Listo. Si queda amargo, muele más grueso.', fr: 'Prêt. Si c’est amer, moud plus gros.', en: 'Done. If bitter, grind coarser.' } },
    ],
  },
  {
    id: 'prensa', metodo: 'prensa', dificultad: 'facil', dosis_g: 30, agua_g: 500, temperatura_c: 94, tiempo_total_s: 480,
    titulo: { es: 'Prensa francesa', fr: 'Cafetière à piston', en: 'French press' },
    molienda: { es: 'Gruesa, como sal gorda', fr: 'Grossière, comme du gros sel', en: 'Coarse, like sea salt' },
    pasos: [
      { s: 0, texto: { es: 'Añade el café y vierte los 500 g de agua.', fr: 'Ajoute le café et verse les 500 g d’eau.', en: 'Add the coffee and pour all 500 g of water.' } },
      { s: 240, texto: { es: 'Rompe la costra con una cuchara y retira la espuma.', fr: 'Casse la croûte à la cuillère et retire la mousse.', en: 'Break the crust with a spoon and skim the foam.' } },
      { s: 420, texto: { es: 'Pon la tapa y baja el filtro solo hasta la superficie.', fr: 'Pose le couvercle et descends le filtre juste en surface.', en: 'Put the lid on and lower the plunger just to the surface.' } },
      { s: 480, texto: { es: 'Sirve despacio. Taza limpia y con cuerpo.', fr: 'Sers doucement. Tasse propre et ronde.', en: 'Pour slowly. Clean cup with body.' } },
    ],
  },
  {
    id: 'moka', metodo: 'moka', dificultad: 'media', dosis_g: 17, agua_g: 170, temperatura_c: 95, tiempo_total_s: 300,
    titulo: { es: 'Moka (italiana)', fr: 'Moka (italienne)', en: 'Moka pot' },
    molienda: { es: 'Fina, algo más gruesa que espresso', fr: 'Fine, un peu plus grosse que l’espresso', en: 'Fine, a bit coarser than espresso' },
    pasos: [
      { s: 0, texto: { es: 'Llena la base con agua caliente hasta la válvula.', fr: "Remplis la base d'eau chaude jusqu'à la valve.", en: 'Fill the base with hot water up to the valve.' } },
      { s: 0, texto: { es: 'Llena el filtro de café sin apretar y enrosca.', fr: 'Remplis le filtre sans tasser et visse.', en: 'Fill the basket without tamping and screw it on.' } },
      { s: 0, texto: { es: 'Fuego medio con la tapa abierta.', fr: 'Feu moyen, couvercle ouvert.', en: 'Medium heat with the lid open.' } },
      { s: 240, texto: { es: 'Cuando el café salga rubio y empiece a borbotear, retira del fuego.', fr: 'Quand le café blondit et glougloute, retire du feu.', en: 'When it turns blond and starts to gurgle, take it off the heat.' } },
      { s: 300, texto: { es: 'Enfría la base con agua fría para cortar la extracción.', fr: "Refroidis la base à l'eau froide pour stopper l'extraction.", en: 'Cool the base under cold water to stop extraction.' } },
    ],
  },
];

export const METODOS = ['v60', 'aeropress', 'chemex', 'prensa', 'moka', 'espresso', 'otro'];
export const METODO_NOMBRE = { v60: 'V60', aeropress: 'AeroPress', chemex: 'Chemex', prensa: 'French press', moka: 'Moka', espresso: 'Espresso', otro: '—' };
// Tiempo orientativo por método (segundos) para las sugerencias.
export const TIEMPO_IDEAL = { v60: [150, 210], chemex: [210, 300], aeropress: [90, 180], prensa: [210, 300], espresso: [24, 34] };

export const NOTAS_SABOR = [
  { id: 'floral', es: 'Floral', fr: 'Floral', en: 'Floral' },
  { id: 'afrutado', es: 'Afrutado', fr: 'Fruité', en: 'Fruity' },
  { id: 'citrico', es: 'Cítrico', fr: 'Agrumes', en: 'Citrus' },
  { id: 'frutos_rojos', es: 'Frutos rojos', fr: 'Fruits rouges', en: 'Red fruits' },
  { id: 'chocolate', es: 'Chocolate', fr: 'Chocolat', en: 'Chocolate' },
  { id: 'caramelo', es: 'Caramelo', fr: 'Caramel', en: 'Caramel' },
  { id: 'frutos_secos', es: 'Frutos secos', fr: 'Fruits secs', en: 'Nutty' },
  { id: 'especiado', es: 'Especiado', fr: 'Épicé', en: 'Spicy' },
];
export const PROCESOS = [
  { id: 'lavado', es: 'Lavado', fr: 'Lavé', en: 'Washed' },
  { id: 'natural', es: 'Natural', fr: 'Nature', en: 'Natural' },
  { id: 'honey', es: 'Honey', fr: 'Honey', en: 'Honey' },
  { id: 'anaerobico', es: 'Anaeróbico', fr: 'Anaérobie', en: 'Anaerobic' },
];
