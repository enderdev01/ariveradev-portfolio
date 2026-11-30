import portfolioGenerado from "./portfolio.generated.json";
import { productionHostKey, productionHostKeys } from "../lib/productionHost";

export const servicios = [
  {
    id: 1,
    titulo: "Desarrollo Web",
    slug: "desarrollo-web",
    descripcion:
      "Landings, sitios, dashboards y apps web que cargan rápido y se ven bien en el celular.",
    ejemplo: "Integra, Versus Electoral Perú",
  },
  {
    id: 2,
    titulo: "Aplicaciones Móviles",
    slug: "aplicaciones-moviles",
    descripcion:
      "Apps para Android e iOS con React Native e Ionic, y apps nativas para Mac con SwiftUI.",
    ejemplo: "Impuestos Perú, Agent Notch",
  },
  {
    id: 3,
    titulo: "Integraciones y APIs",
    slug: "integraciones-api",
    descripcion:
      "Conectamos tu tienda, tu CRM y tus pagos para que nadie tenga que pasar datos a mano.",
    ejemplo: "Butacas Libres",
  },
  {
    id: 4,
    titulo: "Tiendas online",
    slug: "ecommerce-woocommerce",
    descripcion:
      "Tiendas WooCommerce con pagos online, inventario y plugins hechos a tu medida.",
    ejemplo: "Taffe Regalos, BKS Moda",
  },
  {
    id: 5,
    titulo: "Arquitectura Escalable",
    slug: "software-a-medida",
    descripcion:
      "Sistemas pensados para crecer: nube, despliegue automático y buen rendimiento.",
    ejemplo: "Mis Servicios",
  },
  {
    id: 6,
    titulo: "Mantenimiento & Evolución",
    slug: "mantenimiento-web",
    descripcion:
      "Seguimos contigo después del lanzamiento: mejoras, monitoreo y soporte.",
  },
];

// Own experiments with public code, shown in the home "Laboratorio" section.
export const laboratorio = [
  {
    nombre: "Mis Servicios",
    slug: "mis-servicios",
    texto:
      "Mapa de cortes de agua, luz e internet en Lima. Agrupa los reportes en hexágonos para no revelar dónde vive quien reporta.",
    codigo: "https://github.com/enderdev01/mis-servicios-donde",
    demo: "hexagonos",
  },
  {
    nombre: "Butacas Libres",
    slug: "butacas-libres",
    texto:
      "Cruza Cineplanet, Cinemark y Cinépolis en vivo y te muestra cuántas butacas quedan libres en cada función.",
    codigo: "https://github.com/enderdev01/butacas-libres",
  },
  {
    nombre: "Agent Notch",
    slug: "agent-notch",
    texto:
      "App para Mac que muestra a tus agentes de IA trabajando en el notch y te deja aprobar sus permisos desde ahí.",
    codigo: "https://github.com/enderdev01/agent-notch",
    demo: "notch",
  },
];

export const equipo = [
  {
    id: 1,
    nombre: "ENDER",
    nombreReal: "Anthoni Rivera La Rosa",
    rol: "CEO y fundador",
    bio: "Fundó OniLabs. Es quien conversa contigo al inicio y se asegura de que lo que construimos te sirva de verdad.",
    iniciales: "E",
    imagen: "/ender.png",
  },
  {
    id: 2,
    nombre: "AKHSEL",
    rol: "Developer",
    bio: "Programa de punta a punta, del servidor a la pantalla, y piensa cada sistema para que aguante cuando crezcas.",
    iniciales: "A",
    imagen: "/ahksel.png",
  },
  {
    id: 3,
    nombre: "XNELIUS",
    rol: "Product Designer & Developer",
    bio: "Diseña y programa. Convierte ideas sueltas en herramientas web claras y fáciles de usar.",
    iniciales: "X",
    imagen: "/xnelius.png",
  },
];

export const procesoi = [
  {
    id: 1,
    paso: "Descubrimiento",
    descripcion:
      "Conversamos sobre tu negocio, tus clientes y lo que quieres lograr. Así definimos juntos qué vamos a construir.",
    entregable: "Documento de alcance con objetivos, usuarios y riesgos.",
  },
  {
    id: 3,
    paso: "Diseño",
    descripcion:
      "Diseñamos cómo se verá y cómo funcionará por dentro, y lo revisas antes de que escribamos código.",
    entregable: "Prototipo navegable y diagrama de arquitectura.",
  },
  {
    id: 5,
    paso: "Lanzamiento y soporte",
    descripcion:
      "Lo publicamos, te dejamos los accesos a tu nombre y seguimos cerca para soporte y mejoras.",
    entregable: "Sistema en producción, accesos, documentación y plan de soporte.",
  },
];

export const procesop = [
  {
    id: 2,
    paso: "Propuesta",
    descripcion:
      "Te enviamos por escrito qué haremos, en cuánto tiempo, con qué tecnología y cuánto cuesta.",
    entregable: "Propuesta con cronograma, stack y presupuesto.",
  },
  {
    id: 4,
    paso: "Desarrollo",
    descripcion:
      "Construimos por partes y te mostramos avances seguido, para que opines a tiempo.",
    entregable: "Versiones funcionales en un entorno de pruebas para tu revisión.",
  },
];

const proyectosBaseSinGenerar = [
  {
    id: 23,
    nombre: "Santa lee tu carta",
    nuevo: true,
    propio: true,
    imagen: "/portfolio/santa-lee-tu-carta.png",
    url: "https://santaleetucarta.lat/",
    descripcion: "Los niños escriben su carta a Santa y reciben gratis una película donde Santa la abre, la lee y los saluda por su nombre.",
    stack: ["IA generativa", "Video", "Donaciones"],
  },
  {
    id: 22,
    nombre: "Gardencode",
    nuevo: true,
    propio: true,
    imagen: "/portfolio/gardencode.png",
    url: "https://gardencode.vercel.app/",
    descripcion: "Jardín botánico digital: eliges una flor, le dedicas una canción y guardas tu mensaje en un enlace que cobra vida al abrirlo.",
    stack: ["Arte generativo", "Audio", "ES / EN"],
  },
  {
    id: 20,
    nombre: "Agent Notch",
    nuevo: true,
    propio: true,
    imagen: "/portfolio/agent-notch.png",
    url: "https://github.com/enderdev01/agent-notch",
    descripcion: "Aplicación para macOS que muestra la actividad de agentes de programación con IA en el notch y permite responder solicitudes de permisos.",
    stack: ["Swift", "SwiftUI", "macOS"],
  },
  {
    id: 21,
    nombre: "Mis Servicios",
    nuevo: true,
    propio: true,
    imagen: "/portfolio/mis-servicios.png",
    url: "https://www.reportatuservicio.lat/",
    descripcion: "Piloto comunitario para reportar y consultar cortes de agua, luz e internet en zonas de Lima, con protección de la ubicación exacta.",
    stack: ["Astro", "NestJS", "PostgreSQL", "H3"],
  },
  {
    id: 1,
    nombre: "Taffe Regalos",
    imagen: "/tafferegalos.png",
    url: "https://tafferegalos.com/",
    descripcion: "Tienda online para vender regalos y giftboxes con una experiencia de compra rápida y enfocada en conversiones.",
    stack: ["WooCommerce", "WordPress", "PHP", "Stripe"],
  },
  {
    id: 2,
    nombre: "Integra Landing",
    nuevo: true,
    imagen: "/integra.png",
    url: "https://www.integrasgp.com/",
    descripcion: "Rediseño del sitio de Integra para presentar sus servicios de ventas, asistencia virtual y reclutamiento, y facilitar el contacto comercial.",
    stack: ["Astro"],
  },
  {
    id: 3,
    nombre: "Creative Home",
    imagen: "/creativehome.png",
    url: "https://creativehome.pe/",
    descripcion: "Ecommerce para exhibir muebles y decoración, pensado para facilitar la exploración de productos y solicitudes de compra.",
    stack: ["WooCommerce", "WordPress", "PHP", "MySQL"],
    sinSoporte: true,
  },
  {
    id: 4,
    nombre: "Edificio Loma Amarilla",
    imagen: "/lomamarilla.png",
    url: "https://edificiolomaamarilla.com/",
    descripcion: "Landing inmobiliaria para presentar el proyecto, comunicar beneficios clave y generar contactos de clientes interesados.",
    stack: ["WordPress", "PHP", "Elementor"],
    sinSoporte: true,
  },
  {
    id: 5,
    nombre: "Santed",
    imagen: "/santed.png",
    url: "https://www.santed.com.pe/",
    descripcion: "Plataforma web para comunicar servicios médicos, ordenar la información institucional y facilitar el contacto con pacientes.",
    stack: ["React", "Node.js", "PostgreSQL"],
  },
  {
    id: 6,
    nombre: "D Segunda",
    imagen: "/dsegunda.png",
    url: "https://dsegunda.com/",
    descripcion: "Marketplace ecommerce para publicar y vender productos de segunda mano con navegación simple y catálogo administrable.",
    stack: ["WooCommerce", "WordPress", "PHP", "MySQL"],
    sinSoporte: true,
  },
  {
    id: 7,
    nombre: "HooBank",
    imagen: "/hoobank.png",
    url: "https://banco-webmodern.vercel.app/",
    descripcion: "Landing moderna para presentar una propuesta de banca digital con diseño claro, secciones comerciales y foco en producto.",
    stack: ["React", "Tailwind CSS", "Vite"],
  },
  {
    id: 8,
    nombre: "Impuestos Perú",
    imagen: "/impuestosperu.png",
    url: "https://play.google.com/store/apps/details?id=com.impuestosperu&hl=es_PE",
    descripcion: "Aplicación móvil para consultar y calcular impuestos de forma práctica desde Android.",
    stack: ["React Native", "Firebase", "Android"],
    sinSoporte: true,
  },
  {
    id: 9,
    nombre: "BKS Moda",
    imagen: "/557shots_so.png",
    url: "https://bksmoda.com/",
    descripcion: "Ecommerce de moda y accesorios con catálogo administrable, pagos online y una experiencia de compra directa.",
    stack: ["WooCommerce", "WordPress", "Stripe", "PHP"],
  },
  {
    id: 10,
    nombre: "Ecoshipperu",
    imagen: "/42shots_so.png",
    url: "https://www.ecoshipperu.com/",
    descripcion: "Landing para una empresa de logística y envíos, diseñada para explicar servicios y convertir visitas en consultas.",
    stack: ["Next.js", "Tailwind CSS", "Vercel"],
  },
  {
    id: 11,
    nombre: "Onigrowth",
    imagen: "/279shots_so.png",
    url: "https://www.onigrowth.com/",
    descripcion: "Plataforma comercial para vender sistemas de prompts y ayudar a equipos a obtener mejores resultados con IA generativa.",
    stack: ["OpenAI", "Claude", "Gemini"],
  },
  {
    id: 12,
    nombre: "Versus Electoral Perú",
    imagen: "/387shots_so.png",
    url: "https://www.versuselectoral.com/",
    descripcion: "Plataforma cívica para comparar candidatos, organizar información electoral y ayudar a los usuarios a decidir mejor.",
    stack: ["Next.js", "Tailwind CSS", "Vercel"],
  },
  {
    id: 18,
    nombre: "Onistore",
    imagen: "/onistore2.png",
    url: "https://www.onistore.store/",
    descripcion: "Ecommerce de manga, figuras y coleccionables anime con envíos a todo el Perú y panel administrativo para gestionar catálogo y pedidos.",
    stack: ["Next.js", "Ecommerce", "Admin Panel"],
  },
  {
    id: 14,
    nombre: "Yomiru Manga",
    imagen: "/yomiru.png",
    url: "https://yomiru-manga-web.vercel.app/",
    descripcion: "Plataforma de lectura de mangas con una experiencia fluida para explorar títulos, abrir capítulos y leer online.",
    stack: ["Next.js", "Manga Reader", "Plataforma"],
  },
  {
    id: 15,
    nombre: "Guess The Year",
    imagen: "/guesstheyear.png",
    url: "https://guess-the-year-e7pd.onrender.com/",
    descripcion: "Juego multijugador online inspirado en Hitster para competir con amigos adivinando el año de cada canción.",
    stack: ["Realtime", "Multiplayer", "Game"],
  },
  {
    id: 16,
    nombre: "TDS",
    imagen: "/173shots_so.png",
    descripcion: "Landing y ecommerce para presentar productos industriales de transporte, minería y vehículos marítimos.",
    stack: ["Landing", "Ecommerce", "Catálogo"],
    url: "https://www.techdsolution.com/",
  },
  {
    id: 17,
    nombre: "MVP Travel Marketplace",
    descripcion: "MVP de marketplace turístico para vender productos de viaje, paquetes, servicios, blogs y planificación con multisellers.",
    stack: ["Marketplace", "Turismo", "MVP"],
    estado: "proximamente",
  },
];

// Los proyectos generados por scripts/sync-portfolio.mjs se combinan con la
// lista base: los ids existentes reciben sus campos de tarjeta y los ids
// nuevos se agregan completos. El orden final lo define el sort de siempre.
const projectsGenerados = portfolioGenerado.projects ?? [];

// Hosts a hand-curated entry already covers. A generated project resolving to one
// of them is the same project under a different id — a hand-assigned id against a
// GitHub repository id — so the curated entry wins and the generated duplicate is
// never appended. Exported so the SEO registry applies the same rule: otherwise
// the sitemap emits two URLs for one site.
export const catalogoCuradoHosts = productionHostKeys(
  proyectosBaseSinGenerar.map((proyecto) => proyecto.url)
);

const proyectosBase = proyectosBaseSinGenerar.map((proyecto) => {
  const generado = projectsGenerados.find((p) => p.id === proyecto.id);
  return generado ? { ...proyecto, ...generado.card } : proyecto;
});
for (const generado of projectsGenerados) {
  const host = productionHostKey(generado.card?.url);
  if (host && catalogoCuradoHosts.has(host)) continue;
  if (!proyectosBase.some((proyecto) => proyecto.id === generado.id)) {
    proyectosBase.push({ id: generado.id, ...generado.card });
  }
}

export const proyectosReales = proyectosBase.sort((a, b) => {
  if (Boolean(a.nuevo) !== Boolean(b.nuevo)) return a.nuevo ? -1 : 1;
  if (a.sinSoporte !== b.sinSoporte) return a.sinSoporte ? 1 : -1;
  return b.id - a.id;
});
