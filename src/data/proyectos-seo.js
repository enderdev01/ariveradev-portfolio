// Per-project narrative for the /proyectos/[slug] detail pages, keyed by the
// id used in proyectosReales. Only projects listed here get an indexable page,
// which keeps unreleased work out of the index.
//
import portfolioGenerado from "./portfolio.generated.json";
import { productionHostKey } from "../lib/productionHost";
import { catalogoCuradoHosts } from "./onilabs";

// Rule for this file: describe the problem and the technical approach only.
// Never state client metrics or outcomes that the team has not provided.

const proyectosSeoBase = {
  23: {
    slug: "santa-lee-tu-carta",
    categoria: "Experiencia con IA",
    desafio: "Hacer que la carta a Santa tenga respuesta: que el niño vea a Santa leer sus propias palabras y lo llame por su nombre, sin cobrarle nada a la familia.",
    enfoque: "Sitio que toma la carta escrita por el niño y genera con inteligencia artificial una película personalizada en la que Santa la abre, la lee y responde. Es gratis y se sostiene con donaciones voluntarias por Yape, Plin o Ko-fi.",
  },
  22: {
    slug: "gardencode",
    categoria: "Experiencia interactiva",
    desafio: "Convertir un mensaje para alguien especial en un detalle que se pueda regalar en segundos, sin apps ni envíos físicos.",
    enfoque: "Jardín botánico digital con 20 especies dibujadas con caracteres: se elige una flor y su paleta, se escribe la carta, se le añade una canción y se genera un enlace que florece al abrirlo. Disponible en español e inglés.",
  },
  20: {
    slug: "agent-notch",
    categoria: "Plataforma",
    desafio: "Seguir la actividad y las solicitudes de varios agentes de programación sin interrumpir el trabajo ni perder contexto.",
    enfoque: "Aplicación local para macOS que presenta el estado de los agentes en el notch, muestra sus tareas y permite responder solicitudes de permisos.",
  },
  21: {
    slug: "mis-servicios",
    categoria: "Plataforma cívica",
    desafio: "Ayudar a los vecinos a identificar posibles cortes de servicios sin exponer su ubicación exacta ni presentar los reportes comunitarios como información oficial.",
    enfoque: "Piloto con Astro, NestJS, PostgreSQL y H3 que agrupa reportes por zonas y muestra información agregada en un mapa, con alertas opcionales por Telegram.",
  },
  1: {
    slug: "taffe-regalos",
    categoria: "Ecommerce",
    desafio:
      "Vender regalos y giftboxes online tiene un problema propio: la compra es por impulso y casi siempre a contrarreloj. Cada paso extra en el checkout es una venta que se cae.",
    enfoque:
      "Montamos la tienda sobre WooCommerce para que el equipo pudiera administrar el catálogo sin depender de un programador, y ajustamos el flujo de compra para acortar el camino entre ver un producto y pagarlo. La integración con Stripe resuelve el cobro con tarjeta y el manejo de confirmaciones automáticas.",
  },
  2: {
    slug: "integra-bpo",
    categoria: "Sitio corporativo",
    desafio:
      "Una empresa de BPO que vende a otras empresas se juega la primera impresión en el sitio. El visitante no compra ahí: evalúa si vale la pena una reunión.",
    enfoque:
      "Rediseñamos el sitio para presentar los servicios de Integra y facilitar el contacto comercial. La nueva estructura organiza la oferta por servicio e industria, con opciones para agendar una consulta.",
  },
  3: {
    slug: "creative-home",
    categoria: "Ecommerce",
    desafio:
      "Los muebles y la decoración se compran con los ojos. El catálogo tenía que dejar explorar sin fricción, con la imagen como protagonista y no como adorno.",
    enfoque:
      "Ecommerce sobre WooCommerce y WordPress con MySQL, pensado para que la navegación por categorías sea el camino natural y las solicitudes de compra lleguen sin obligar al visitante a completar formularios largos.",
  },
  4: {
    slug: "edificio-loma-amarilla",
    categoria: "Landing inmobiliaria",
    desafio:
      "Una landing inmobiliaria tiene un solo trabajo: que alguien deje sus datos. Todo lo que no empuje hacia eso es ruido.",
    enfoque:
      "Landing sobre WordPress con Elementor, elegida para que el equipo comercial pudiera ajustar textos y beneficios durante la campaña sin depender de un desarrollo. La estructura ordena los beneficios del proyecto y lleva al formulario de contacto.",
  },
  5: {
    slug: "santed",
    categoria: "Plataforma web",
    desafio:
      "En salud, la información desordenada genera desconfianza. El paciente necesita entender qué servicios existen y cómo acceder a ellos sin tener que llamar para averiguarlo.",
    enfoque:
      "Plataforma con React en el frontend, Node.js en el servidor y PostgreSQL como base de datos. Esa combinación permite estructurar la información institucional de forma consistente y hacerla crecer sin rehacer el sitio cada vez que se suma un servicio.",
  },
  6: {
    slug: "d-segunda",
    categoria: "Marketplace",
    desafio:
      "Un marketplace de segunda mano tiene catálogo cambiante y publicaciones que entran y salen todo el tiempo. La navegación tiene que seguir siendo simple aunque el inventario nunca sea estable.",
    enfoque:
      "Ecommerce sobre WooCommerce y WordPress con MySQL, con el catálogo administrable desde el panel para que publicar y dar de baja productos sea una tarea diaria del equipo y no un pedido de desarrollo.",
  },
  7: {
    slug: "hoobank",
    categoria: "Landing de producto",
    desafio:
      "Presentar una propuesta de banca digital exige transmitir solidez en pocos segundos. El diseño tiene que sostener la confianza antes de que el usuario lea el primer párrafo.",
    enfoque:
      "Landing construida con React y Tailwind CSS sobre Vite, priorizando tiempos de carga bajos y una jerarquía visual clara donde cada sección comercial cumple una función definida.",
  },
  8: {
    slug: "impuestos-peru",
    categoria: "App móvil",
    desafio:
      "Calcular impuestos en Perú es tedioso y la mayoría termina haciéndolo en una planilla. La app tenía que resolverlo en el teléfono, rápido y sin registro previo.",
    enfoque:
      "Aplicación Android desarrollada con React Native y Firebase, publicada en Google Play. React Native permitió mantener una sola base de código, y Firebase resolvió backend y datos sin montar infraestructura propia para un producto de este alcance.",
  },
  9: {
    slug: "bks-moda",
    categoria: "Ecommerce",
    desafio:
      "En moda el catálogo rota por temporada. Si cargar una colección nueva depende de un desarrollador, la tienda queda siempre desactualizada.",
    enfoque:
      "Tienda sobre WooCommerce y WordPress con catálogo totalmente administrable y pagos online integrados con Stripe. El objetivo fue que la operación diaria —cargar productos, cambiar precios, publicar promociones— quedara del lado del cliente.",
  },
  10: {
    slug: "ecoshipperu",
    categoria: "Landing corporativa",
    desafio:
      "Logística y envíos es un rubro donde el visitante llega con una duda puntual. Si no la resuelve en la primera pantalla, se va a la siguiente pestaña.",
    enfoque:
      "Landing con Next.js y Tailwind CSS desplegada en Vercel. La estructura explica los servicios en orden de interés y empuja hacia la consulta, con tiempos de carga bajos para no perder visitas antes de que el contenido aparezca.",
  },
  11: {
    slug: "onigrowth",
    categoria: "Plataforma",
    desafio:
      "Vender sistemas de prompts implica demostrar el valor antes de la compra. El producto es invisible hasta que alguien ve lo que genera.",
    enfoque:
      "Plataforma comercial integrada con modelos de OpenAI, Claude y Gemini. Trabajar con múltiples proveedores permite elegir el modelo según la tarea y no quedar atado a la disponibilidad, los precios o los límites de uno solo.",
  },
  12: {
    slug: "versus-electoral-peru",
    categoria: "Plataforma cívica",
    desafio:
      "Comparar candidatos exige presentar información sensible sin inclinar la balanza. El diseño tenía que ordenar los datos y dejar que el usuario saque sus propias conclusiones.",
    enfoque:
      "Plataforma con Next.js y Tailwind CSS en Vercel. El renderizado estático mantiene el sitio en pie cuando el tráfico se dispara, que en una plataforma electoral ocurre de golpe y en ventanas muy concretas.",
  },
  14: {
    slug: "yomiru-manga",
    categoria: "Plataforma",
    desafio:
      "Leer manga online se arruina con esperas. Si cada capítulo tarda en abrir, el lector abandona la plataforma sin importar cuán bueno sea el catálogo.",
    enfoque:
      "Plataforma de lectura construida con Next.js, enfocada en que explorar títulos y abrir capítulos sea inmediato. La carga de imágenes es el punto crítico de un lector de manga y fue el eje de las decisiones técnicas.",
  },
  15: {
    slug: "guess-the-year",
    categoria: "Juego online",
    desafio:
      "Un juego multijugador no perdona la latencia. Si un jugador ve el resultado antes que otro, la partida pierde sentido.",
    enfoque:
      "Juego multijugador en tiempo real inspirado en Hitster, donde varios jugadores compiten adivinando el año de cada canción. La sincronización del estado entre participantes es el corazón del proyecto: todos tienen que ver lo mismo al mismo tiempo.",
  },
  16: {
    slug: "tds-tech-d-solution",
    categoria: "Landing y ecommerce",
    desafio:
      "Los productos industriales para transporte, minería y vehículos marítimos tienen fichas técnicas densas y compradores que saben exactamente qué buscan. El catálogo tiene que ser preciso, no vistoso.",
    enfoque:
      "Landing y ecommerce con catálogo estructurado por categoría de producto, pensado para que un comprador técnico llegue rápido a la ficha que necesita y pueda pedir cotización desde ahí.",
  },
  18: {
    slug: "onistore",
    categoria: "Ecommerce",
    desafio:
      "Un ecommerce de manga y coleccionables maneja mucha referencia, stock que se agota rápido y envíos a todo el país. Sin un panel propio, la operación se vuelve inmanejable.",
    enfoque:
      "Tienda construida con Next.js junto a un panel administrativo propio para gestionar catálogo y pedidos. Desarrollar el panel a medida, en lugar de adaptar uno genérico, permitió que refleje cómo trabaja realmente el negocio.",
  },
  19: {
    slug: "hakui-medical",
    categoria: "Landing de producto",
    desafio:
      "Un sitio de salud tiene que generar confianza en la primera pantalla: el paciente necesita entender qué especialidades existen y cómo conseguir una cita sin leer un catálogo clínico completo. El desafío fue lograrlo dentro de una demo comercial con marca y datos ficticios.",
    enfoque:
      "Demo construida con Astro y React, con Sass para el sistema de estilos y Vitest para las pruebas. La estructura ordena las especialidades y el flujo de síntomas a cita; todo el contenido es ficticio y el sitio funciona como muestra comercial, no como una clínica en operación.",
  },
};

// Campos generados (scripts/sync-portfolio.mjs): el registro generado aporta
// slug, categoría y los metadatos públicos del sitio deployado; la narrativa
// desafío/enfoque sigue siendo autoría editorial en este archivo.
const seoGenerado = Object.fromEntries(
  (portfolioGenerado.projects ?? [])
    .filter((p) => p.seo)
    // A generated entry whose production host a hand-curated entry already covers
    // is the same project under a different id. Its SEO is not merged: the curated
    // slug stays authoritative and the sitemap keeps one URL per site.
    .filter((p) => {
      const host = productionHostKey(p.card?.url);
      return !(host && catalogoCuradoHosts.has(host));
    })
    .map((p) => [String(p.id), p.seo])
);

export const proyectosSeo = { ...proyectosSeoBase };
for (const [id, generado] of Object.entries(seoGenerado)) {
  proyectosSeo[id] = { ...proyectosSeo[id], ...generado };
}

export const getProyectoSeo = (id) => proyectosSeo[id] || null;

export const getProyectoPorSlug = (slug) => {
  const entrada = Object.entries(proyectosSeo).find(
    ([, datos]) => datos.slug === slug
  );
  return entrada ? { id: Number(entrada[0]), ...entrada[1] } : null;
};
