import {Author, Guide, GuideCategory} from './types';
import {unsplash} from './images';

const avatar = (photoId: string) => unsplash(photoId, 120);

const LUCIA: Author = {
  name: 'Lucía Fernández',
  avatar: avatar('photo-1517841905240-472988babdf9'),
};
const MARTIN: Author = {
  name: 'Martín Rossi',
  avatar: avatar('photo-1507003211169-0a1dd7228f2d'),
};
const VALENTINA: Author = {
  name: 'Valentina Gómez',
  avatar: avatar('photo-1534528741775-53994a69daeb'),
};
const TOMAS: Author = {
  name: 'Tomás Herrera',
  avatar: avatar('photo-1500648767791-00dcc994a43e'),
};

export const GUIDE_CATEGORIES: GuideCategory[] = [
  'Consejos',
  'Destinos',
  'Gastronomía',
];

export const GUIDES: Guide[] = [
  {
    id: 'itinerario-sin-estres',
    title: 'Cómo armar un itinerario sin estrés',
    excerpt:
      'Un método simple para repartir los días, priorizar lo importante y dejar lugar a la improvisación.',
    category: 'Consejos',
    image: unsplash('photo-1488646953014-85cb44e25828'),
    author: LUCIA,
    publishedAt: '2026-11-18',
    readMinutes: 6,
    body: [
      'El error más común al planificar un viaje es querer verlo todo. Antes de abrir el mapa, definí tres experiencias que no te perdonarías perderte: esas son las anclas de tu itinerario.',
      'Agrupá las actividades por zona y no por tema. Cruzar una ciudad dos veces en el mismo día consume tiempo y energía que después te van a faltar para disfrutar.',
      'Dejá al menos medio día libre cada tres días. Ese margen absorbe imprevistos, cansancio o ese lugar que descubriste charlando con alguien del lugar.',
      'Por último, guardá todo en un solo lugar: reservas, direcciones y horarios. Viajar liviano también es viajar sin buscar mails a último momento.',
    ],
  },
  {
    id: 'road-trip-oeste',
    title: 'Road trip por el oeste: qué saber antes de salir',
    excerpt:
      'Distancias reales, dónde cargar combustible y cómo elegir el vehículo ideal para rutas largas.',
    category: 'Destinos',
    image: unsplash('photo-1469854523086-cc02fe5d8800'),
    author: MARTIN,
    publishedAt: '2026-11-02',
    readMinutes: 8,
    body: [
      'Las distancias en los mapas engañan: un tramo de 300 km de ripio puede llevar el doble de lo previsto. Calculá tus etapas en horas de manejo y no en kilómetros.',
      'Cargá combustible cada vez que puedas, aunque el tanque esté por la mitad. En rutas remotas las estaciones pueden estar a más de 200 km entre sí.',
      'Elegí el vehículo según el camino y no según la cantidad de valijas. Un buen despeje y neumáticos en condiciones valen más que un baúl grande.',
    ],
  },
  {
    id: 'valija-playa',
    title: 'Qué llevar en la valija para una semana de playa',
    excerpt:
      'La lista definitiva para viajar con equipaje de mano y no extrañar nada frente al mar.',
    category: 'Consejos',
    image: unsplash('photo-1473496169904-658ba7c44d8a'),
    author: VALENTINA,
    publishedAt: '2026-10-21',
    readMinutes: 5,
    body: [
      'Pensá en capas livianas y colores que combinen entre sí: con cinco prendas bien elegidas podés armar más de diez conjuntos distintos.',
      'El protector solar, los anteojos con filtro UV y un sombrero no son opcionales. Llevá también una botella reutilizable para mantenerte hidratado.',
      'Sumá una bolsa estanca para el celular y los documentos: es barata, ocupa poco y te salva de más de un mal momento.',
    ],
  },
  {
    id: 'comer-buenos-aires',
    title: 'Dónde comer en Buenos Aires como un local',
    excerpt:
      'Bodegones, parrillas de barrio y cafés notables que no aparecen en las guías tradicionales.',
    category: 'Gastronomía',
    image: unsplash('photo-1555396273-367ea4eb4db5'),
    author: TOMAS,
    publishedAt: '2026-10-09',
    readMinutes: 7,
    body: [
      'Para comer como un porteño, alejate de las avenidas turísticas. Los bodegones de Almagro y Boedo sirven porciones generosas a precios razonables.',
      'La parrilla de barrio es una institución: pedí provoleta, mollejas y un corte para compartir. Preguntá siempre por el plato del día.',
      'Reservá una tarde para un café notable. Algunos tienen más de cien años y son parte de la historia viva de la ciudad.',
    ],
  },
  {
    id: 'trekking-himalaya',
    title: 'Trekking en el Himalaya: guía para principiantes',
    excerpt:
      'Rutas accesibles, aclimatación y equipo indispensable para tu primera caminata en altura.',
    category: 'Destinos',
    image: unsplash('photo-1544735716-392fe2489ffa'),
    author: MARTIN,
    publishedAt: '2026-09-27',
    readMinutes: 9,
    body: [
      'No hace falta ser alpinista para caminar en el Himalaya. Rutas como Poon Hill o el campamento base del Annapurna son exigentes pero accesibles con buena preparación.',
      'La aclimatación es clave: no subas más de 500 metros de altura de dormir por día y escuchá a tu cuerpo ante cualquier síntoma.',
      'Invertí en buen calzado y medias técnicas. Son lo que más vas a agradecer después de varios días de caminata.',
    ],
  },
  {
    id: 'sabores-del-mundo',
    title: 'Sabores del mundo en diez platos',
    excerpt:
      'Un recorrido gastronómico por las recetas que justifican un viaje por sí solas.',
    category: 'Gastronomía',
    image: unsplash('photo-1504674900247-0877df9cc836'),
    author: LUCIA,
    publishedAt: '2026-09-12',
    readMinutes: 4,
    body: [
      'Hay platos que se entienden mejor en su lugar de origen: un ramen en un local de diez asientos en Tokio o un ceviche frente al Pacífico en Lima.',
      'Probar la cocina local es la forma más directa de conocer una cultura. Preguntá, animate a lo desconocido y dejá que te recomienden.',
    ],
  },
];

export const getGuide = (id: string) => GUIDES.find((guide) => guide.id === id);
