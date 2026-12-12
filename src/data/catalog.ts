export type GarmentSize = 'M' | 'L' | 'XL' | 'XXL';
export type GarmentCategory = 'Todas' | 'Blusas' | 'Pantalones' | 'Vestidos' | 'Playa';

export interface Product {
  id: string;
  name: string;
  category: Exclude<GarmentCategory, 'Todas'>;
  textile: string;
  price: number;
  sizes: GarmentSize[];
  image: string;
  imageClassName?: string;
  fitNote: string;
  atelierType: AtelierGarmentType;
}

export type AtelierGarmentType =
  | 'Blusa Envolvente'
  | 'Pantalón Tiro Alto'
  | 'Vestido Fluido'
  | 'Traje de Baño';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  sizeLabel: string;
  image: string;
  isBespoke?: boolean;
  bespokeDetails?: string;
}

export interface SizeChartRow {
  size: GarmentSize;
  label: string;
  bust: [number, number];
  waist: [number, number];
  hip: [number, number];
  fitAdvice: string;
}

export interface BlogArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  image: string;
  sections: {
    heading: string;
    body: string;
  }[];
  tip: string;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  garment: string;
  quote: string;
  rating: number;
}

export const HERO_IMAGES = {
  main: '/src/assets/images/hero_editorial_curvy_1794603525910.jpg',
  atelier: '/src/assets/images/hero_atelier_craft_1794603527086.jpg',
};

export const PRODUCTS: Product[] = [
  {
    id: 'blusa-ceibos-lino',
    name: 'Blusa Envolvente Los Ceibos',
    category: 'Blusas',
    textile: 'Lino orgánico lavado 100% respirable',
    price: 42.0,
    sizes: ['M', 'L', 'XL', 'XXL'],
    image: '/src/assets/images/prod_blusa_lino_1794603526377.jpg',
    fitNote: 'Cruce ajustable en cintura con manga mariposa que estiliza brazos y busto.',
    atelierType: 'Blusa Envolvente',
  },
  {
    id: 'blusa-urdesa-viscosa',
    name: 'Blusa Brisa de Urdesa',
    category: 'Blusas',
    textile: 'Viscosa fresca de caída fluida',
    price: 38.0,
    sizes: ['M', 'L', 'XL', 'XXL'],
    image: '/src/assets/images/prod_blusa_terracota_1794603527573.jpg',
    fitNote: 'Escote lágrima sutil y manga abullonada con elástico suave que no marca.',
    atelierType: 'Blusa Envolvente',
  },
  {
    id: 'pantalon-salado-petroleo',
    name: 'Pantalón Tiro Alto Estero',
    category: 'Pantalones',
    textile: 'Lino estructural con pinzas delanteras',
    price: 54.0,
    sizes: ['M', 'L', 'XL', 'XXL'],
    image: '/src/assets/images/prod_pantalon_petroleo_1794603527691.jpg',
    fitNote: 'Patronaje para caderas curvas: cintura alta anatómica sin abertura en la espalda.',
    atelierType: 'Pantalón Tiro Alto',
  },
  {
    id: 'pantalon-palazzo-arena',
    name: 'Palazzo Fluido Samborondón',
    category: 'Pantalones',
    textile: 'Sarga de viscosa y lino anti-arrugas',
    price: 52.0,
    sizes: ['M', 'L', 'XL', 'XXL'],
    image: '/src/assets/images/prod_pantalon_arena_1794603527751.jpg',
    imageClassName: 'object-[16%_20%] scale-[1.82] origin-[16%_20%]',
    fitNote: 'Pretina limpia frontal con ajuste elástico oculto posterior para máxima comodidad.',
    atelierType: 'Pantalón Tiro Alto',
  },
  {
    id: 'vestido-alborada-salvia',
    name: 'Vestido Cruzado Alborada',
    category: 'Vestidos',
    textile: 'Viscosa bambú fresca de movimiento ligero',
    price: 68.0,
    sizes: ['M', 'L', 'XL', 'XXL'],
    image: '/src/assets/images/prod_vestido_salvia_1794603528809.jpg',
    fitNote: 'Largo midi favorecedor con pinzas en busto para evitar aberturas indeseadas.',
    atelierType: 'Vestido Fluido',
  },
  {
    id: 'vestido-penas-terracota',
    name: 'Vestido Escote Cuadrado Las Peñas',
    category: 'Vestidos',
    textile: 'Lino artesanal con forro suave de algodón',
    price: 74.0,
    sizes: ['M', 'L', 'XL', 'XXL'],
    image: '/src/assets/images/prod_vestido_terracota_1794603529442.jpg',
    fitNote: 'Corte princesa entallado hasta la cintura y falda en A con bolsillos ocultos.',
    atelierType: 'Vestido Fluido',
  },
  {
    id: 'banador-salinas-petroleo',
    name: 'Enterizo Drapeado Salinas UV',
    category: 'Playa',
    textile: 'Licra colombiana UPF 50+ doble forro',
    price: 58.0,
    sizes: ['M', 'L', 'XL', 'XXL'],
    image: '/src/assets/images/prod_banador_petroleo_1794603530192.jpg',
    fitNote: 'Copas internas removibles, tirantes anchos de soporte y drapeado abdominal suave.',
    atelierType: 'Traje de Baño',
  },
  {
    id: 'kaftan-playas-lino',
    name: 'Conjunto Kaftán Costa del Sol',
    category: 'Playa',
    textile: 'Gasa de lino rayada + top licra UV',
    price: 62.0,
    sizes: ['M', 'L', 'XL', 'XXL'],
    image: '/src/assets/images/prod_kaftan_playa_1794603529929.jpg',
    fitNote: 'Caída holgada que refresca bajo el sol ecuatoriano y estiliza la silueta.',
    atelierType: 'Traje de Baño',
  },
];

export const SIZE_CHART: SizeChartRow[] = [
  {
    size: 'M',
    label: 'Talla M (40–42 EC)',
    bust: [94, 100],
    waist: [76, 83],
    hip: [101, 108],
    fitAdvice:
      'Ideal para siluetas medianas con curvas suaves. Nuestros patrones M respetan tu cintura sin ajustar demasiado el abdomen.',
  },
  {
    size: 'L',
    label: 'Talla L (44–46 EC)',
    bust: [101, 108],
    waist: [84, 92],
    hip: [109, 117],
    fitAdvice:
      'Patronaje pensado para busto medio-amplio y caderas definidas. Incluye amplitud adicional en sisas y tiro trasero.',
  },
  {
    size: 'XL',
    label: 'Talla XL (48–50 EC)',
    bust: [109, 118],
    waist: [93, 103],
    hip: [118, 127],
    fitAdvice:
      'Diseñada con pinzas estratégicas de busto y pretinas anatómicas que acompañan tus curvas con total libertad.',
  },
  {
    size: 'XXL',
    label: 'Talla XXL (52–54 EC)',
    bust: [119, 130],
    waist: [104, 116],
    hip: [128, 140],
    fitAdvice:
      'Nuestra talla 2X ofrece estructura y ligereza sin bolsas de tela. Si alguna medida supera un rango, te recomendamos el Atelier a Medida sin recargo.',
  },
];

export function calculateRecommendedSize(
  bust: number,
  waist: number,
  hip: number
): {
  size: GarmentSize;
  row: SizeChartRow;
  customFitNote: string;
  suggestAtelier: boolean;
} {
  const scoreSize = (val: number, field: 'bust' | 'waist' | 'hip'): number => {
    for (let i = 0; i < SIZE_CHART.length; i++) {
      if (val <= SIZE_CHART[i][field][1]) return i;
    }
    return SIZE_CHART.length - 1;
  };

  const bIdx = scoreSize(bust, 'bust');
  const wIdx = scoreSize(waist, 'waist');
  const hIdx = scoreSize(hip, 'hip');

  const maxIdx = Math.max(bIdx, wIdx, hIdx);
  const minIdx = Math.min(bIdx, wIdx, hIdx);
  const spread = maxIdx - minIdx;
  const row = SIZE_CHART[maxIdx];

  const exceedsXXL =
    bust > SIZE_CHART[3].bust[1] ||
    waist > SIZE_CHART[3].waist[1] ||
    hip > SIZE_CHART[3].hip[1];

  let customFitNote = row.fitAdvice;
  let suggestAtelier = false;

  if (exceedsXXL) {
    customFitNote =
      'Tus medidas superan el rango estándar XXL; en nuestro Atelier confeccionamos tu patrón exacto en cm sin costo adicional de patronaje.';
    suggestAtelier = true;
  } else if (spread >= 2) {
    customFitNote = `Tu silueta combina proporciones distintas entre busto, cintura y cadera. La talla ${row.size} cubre tu medida mayor, o puedes pedir ajuste mixto en nuestro Atelier para un calce impecable.`;
    suggestAtelier = true;
  } else if (hIdx > bIdx && wIdx <= bIdx) {
    customFitNote = `Silueta reloj de arena / pera: la talla ${row.size} asegura comodidad en cadera; en vestidos o pantalones te ajustamos la cintura gratis tras la prueba.`;
  }

  return {
    size: row.size,
    row,
    customFitNote,
    suggestAtelier,
  };
}

export const ATELIER_GARMENTS: {
  type: AtelierGarmentType;
  basePrice: number;
  cuts: string[];
  days: string;
}[] = [
  {
    type: 'Blusa Envolvente',
    basePrice: 44,
    cuts: [
      'Escote en V + Manga Mariposa',
      'Escote Cuadrado + Manga 3/4',
      'Cuello Mao + Sin Mangas Fresca',
    ],
    days: '3 a 4 días hábiles',
  },
  {
    type: 'Pantalón Tiro Alto',
    basePrice: 56,
    cuts: [
      'Palazzo Amplio + Pretina Anatómica',
      'Recto Clásico + Pinzas Delanteras',
      'Culotte Midi + Bolsillos Laterales',
    ],
    days: '4 a 5 días hábiles',
  },
  {
    type: 'Vestido Fluido',
    basePrice: 72,
    cuts: [
      'Wrap Cruzado + Largo Midi',
      'Escote Cuadrado + Corte Princesa',
      'Línea A + Manga Campana',
    ],
    days: '4 a 5 días hábiles',
  },
  {
    type: 'Traje de Baño',
    basePrice: 60,
    cuts: [
      'Enterizo Drapeado + Copas Soporte',
      'Bikini Tiro Alto + Top Tirantes Anchos',
      'Tankini + Falda Pareo Integrada',
    ],
    days: '3 a 5 días hábiles',
  },
];

export const ATELIER_TEXTILES: {
  name: string;
  delta: number;
  description: string;
}[] = [
  {
    name: 'Viscosa Fresca',
    delta: 0,
    description: 'Caída fluida ideal para el clima cálido de Guayaquil.',
  },
  {
    name: 'Lino Orgánico',
    delta: 8,
    description: 'Fibra natural transpirable con textura artesanal elegante.',
  },
  {
    name: 'Licra UV 50+',
    delta: 4,
    description: 'Soporte firme con protección solar para playa y piscina.',
  },
  {
    name: 'Crepé Satinado',
    delta: 12,
    description: 'Acabado suave semi-mate perfecto para eventos y oficina.',
  },
];

export const ATELIER_MEASUREMENT_MODES: {
  id: 'web' | 'cita' | 'video';
  label: string;
  detail: string;
  delta: number;
}[] = [
  {
    id: 'web',
    label: 'Ingresar medidas en web (cm)',
    detail: 'Ingresa busto, cintura y cadera ahora mismo',
    delta: 0,
  },
  {
    id: 'cita',
    label: 'Cita presencial en Guayaquil',
    detail: 'Toma de medidas en Colinas de la Alborada',
    delta: 0,
  },
  {
    id: 'video',
    label: 'Videollamada asistida',
    detail: 'Una modista te guía paso a paso desde casa',
    delta: 0,
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'elegir-blusa-ideal',
    category: 'Asesoría de Silueta',
    readTime: '4 min de lectura',
    title: '¿Cómo elegir la blusa femenina ideal según tu tipo de cuerpo?',
    summary:
      'Descubre qué escotes, largos de manga y caídas textiles equilibran tus hombros, busto y cintura con naturalidad y frescura.',
    image: '/src/assets/images/blog_blusas_silueta_1794603530475.jpg',
    sections: [
      {
        heading: 'Escotes que armonizan el busto',
        body: 'Si tienes busto generoso, los escotes en V profundos o cruzados crean una línea vertical que estiliza el cuello sin comprimir. Los escotes cuadrados suaves también enmarcan las clavículas manteniendo el soporte del sostén oculto.',
      },
      {
        heading: 'Mangas pensadas para el confort térmico',
        body: 'En ciudades húmedas como Guayaquil, evita las sisas estrechas. Las mangas mariposa o ligeramente acampanadas dejan circular el aire y equilibran visualmente la proporción con las caderas.',
      },
    ],
    tip: 'El truco de nuestras modistas: busca siempre telas con caída natural como la viscosa o el lino lavado en lugar de poliéster rígido.',
  },
  {
    id: 'ventajas-ropa-medida',
    category: 'Atelier Artesanal',
    readTime: '5 min de lectura',
    title: 'Ventajas de mandar a hacer tu ropa a la medida frente a tallas masivas',
    summary:
      'Por qué los moldes industriales suelen fallar en siluetas latinas y cómo el patronaje personalizado transforma tu postura y comodidad.',
    image: '/src/assets/images/blog_confeccion_medida_1794603531299.jpg',
    sections: [
      {
        heading: 'Adiós al espacio vacío en la cintura',
        body: 'La mayoría de las mujeres con caderas amplias sufren con pantalones que quedan justos en muslos pero sueltos atrás. Al trabajar sobre tus medidas reales en cm, moldeamos las pinzas posteriores exactamente para tu curva lumbar.',
      },
      {
        heading: 'Prendas duraderas y cero desperdicio',
        body: 'Cada prenda hecha en nuestro taller se corta individualmente con costuras reforzadas y margen interno de costura, permitiendo futuros ajustes si tu cuerpo cambia con el tiempo.',
      },
    ],
    tip: 'En Fashion Gaesit cada confección incluye una sesión de reajuste post-entrega sin costo en Guayaquil.',
  },
  {
    id: 'guia-medidas-telas',
    category: 'Guía Práctica',
    readTime: '3 min de lectura',
    title: 'Guía práctica para tomar tus medidas en casa y cuidar telas delicadas',
    summary:
      'Aprende a usar la cinta métrica en centímetros sin apretar demasiado y prolonga la vida útil de tu lino, viscosa y licra UV.',
    image: '/src/assets/images/blog_medidas_telas_1794603533276.jpg',
    sections: [
      {
        heading: 'Cómo medir busto, cintura y cadera en cm',
        body: 'Colócate frente a un espejo con ropa interior cómoda. Pasa la cinta métrica paralela al piso sin hundirla en la piel: en el busto por la zona más prominente, en la cintura en la parte más estrecha del torso, y en la cadera rodeando el punto más amplio.',
      },
      {
        heading: 'Cuidado del lino, viscosa y licra UV',
        body: 'Lava el lino y la viscosa con agua fría y jabón neutro; sécalos siempre a la sombra colgados en gancho ancho para evitar marcas. En trajes de baño UV, enjuaga inmediatamente tras salir de la piscina o el mar.',
      },
    ],
    tip: 'Si tus medidas están entre dos tallas, anótalas en la calculadora superior o agenda una videollamada gratuita con nuestras modistas.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Carolina Mendoza',
    city: 'Guayaquil',
    garment: 'Pantalón Tiro Alto Estero (XL)',
    quote:
      'Por primera vez encuentro un pantalón talla XL que no me queda flojo en la cintura ni apretado en la cadera. El lino es fresquísimo para el calor de Guayaquil.',
    rating: 5,
  },
  {
    id: 'test-2',
    name: 'Valeria Ordoñez',
    city: 'Samborondón',
    garment: 'Vestido Cruzado a Medida',
    quote:
      'Mandé a confeccionar un vestido fluido por videollamada porque tengo busto L y cadera XXL. Me llegó en 4 días con un calce impecable, parecía hecho sobre mi propio cuerpo.',
    rating: 5,
  },
  {
    id: 'test-3',
    name: 'María José Cárdenas',
    city: 'Quito',
    garment: 'Enterizo Salinas UV + Blusa Los Ceibos',
    quote:
      'La asesoría por medidas en centímetros fue súper clara. El traje de baño sostiene todo en su lugar sin marcar y el envío a Quito llegó rapidísimo y muy bien empacado.',
    rating: 5,
  },
];
