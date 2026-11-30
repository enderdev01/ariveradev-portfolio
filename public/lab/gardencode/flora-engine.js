/* ============================================================================
   FLORA MATRIX ENGINE — 60fps Generative ASCII / Pixel-Matrix Botanical Engine
   19 Distinct Species + Bouquet (FLORA-01 .. FLORA-20 BOUQUET_MIX) × 2 Curated Palettes
   ============================================================================ */
(function (global) {
  "use strict";

  const SPECIES_CATALOG = [
    {
      id: "rose",
      code: "FLORA-01 // ROSA",
      codeEs: "FLORA-01 // ROSA",
      codeEn: "FLORA-01 // ROSE",
      name: "Rosa",
      nameEn: "Rose",
      desc: "Pétalos en espiral concéntrica con centro denso (@, x, c) hacia bordes suaves (o, •).",
      descEn: "Concentric spiral petals with dense center glyphs (@, x, c) fading to soft edges (o, •)."
    },
    {
      id: "tulip",
      code: "FLORA-02 // TULIPÁN",
      codeEs: "FLORA-02 // TULIPÁN",
      codeEn: "FLORA-02 // TULIP",
      name: "Tulipán",
      nameEn: "Tulip",
      desc: "Cáliz vertical en copa con sombreado de líneas verticales (|) y contorno nítido.",
      descEn: "Cup-shaped vertical overlapping petals with clean vertical line shading (|) and crisp outlines."
    },
    {
      id: "calla_lily",
      code: "FLORA-03 // CALA",
      codeEs: "FLORA-03 // CALA",
      codeEn: "FLORA-03 // CALLA_LILY",
      name: "Cala",
      nameEn: "Calla Lily",
      desc: "Espata asimétrica marfil envolviendo un espádice central amarillo brillante (1, •).",
      descEn: "Sweeping asymmetrical ivory funnel spathe wrapping a bright golden spadix column (1, •)."
    },
    {
      id: "magnolia",
      code: "FLORA-04 // MAGNOLIA",
      codeEs: "FLORA-04 // MAGNOLIA",
      codeEn: "FLORA-04 // MAGNOLIA",
      name: "Magnolia",
      nameEn: "Magnolia",
      desc: "Pétalos anchos en cáliz con degradado rosa-crema sobre tallo leñoso oscuro.",
      descEn: "Broad cupped goblet petals with blush-to-cream gradients on a dark woody branch."
    },
    {
      id: "plumeria",
      code: "FLORA-05 // PLUMERIA",
      codeEs: "FLORA-05 // PLUMERIA",
      codeEn: "FLORA-05 // PLUMERIA",
      name: "Plumeria",
      nameEn: "Plumeria",
      desc: "Simetría en molinete de 5 pétalos con núcleo dorado irradiando hacia puntas blancas.",
      descEn: "Five-petal pinwheel symmetry with a warm golden core radiating into crisp white tips."
    },
    {
      id: "delphinium",
      code: "FLORA-06 // DELFINIO",
      codeEs: "FLORA-06 // DELFINIO",
      codeEn: "FLORA-06 // DELPHINIUM",
      name: "Delfinio",
      nameEn: "Delphinium",
      desc: "Espiga vertical alta repleta de florecillas azul-violeta con diminutos centros blancos.",
      descEn: "Tall vertical spire stacked with ruffled periwinkle-violet florets and tiny white centers."
    },
    {
      id: "strelitzia",
      code: "FLORA-07 // AVE DEL PARAÍSO",
      codeEs: "FLORA-07 // AVE DEL PARAÍSO",
      codeEn: "FLORA-07 // STRELITZIA",
      name: "Ave del Paraíso",
      nameEn: "Bird of Paradise",
      desc: "Perfil arquitectónico con abanico naranja angular (x, 1), lengua cobalto y bráctea verde-roja.",
      descEn: "Architectural crane profile with sharp orange fan petals (x, 1), cobalt tongue, and boat bract."
    },
    {
      id: "hyacinth",
      code: "FLORA-08 // JACINTO DE AGUA",
      codeEs: "FLORA-08 // JACINTO DE AGUA",
      codeEn: "FLORA-08 // HYACINTH",
      name: "Jacinto de Agua",
      nameEn: "Water Hyacinth",
      desc: "Espiga lavanda-lila de 6 pétalos con ojo de pavo real violeta y núcleo amarillo diamante.",
      descEn: "Upright lilac 6-petal spike featuring a violet peacock-eye halo and yellow diamond core."
    },
    {
      id: "hibiscus",
      code: "FLORA-09 // HIBISCO",
      codeEs: "FLORA-09 // HIBISCO",
      codeEn: "FLORA-09 // HIBISCUS",
      name: "Hibisco",
      nameEn: "Hibiscus",
      desc: "5 pétalos tropicales rizados con venas carmesí-magenta y largo estambre con polen dorado.",
      descEn: "Wide ruffled 5-petal tropical bloom with crimson veining and golden pollen stamen."
    },
    {
      id: "amancaes",
      code: "FLORA-10 // AMANCAES",
      codeEs: "FLORA-10 // AMANCAES",
      codeEn: "FLORA-10 // AMANCAES",
      name: "Flor de Amancaes",
      nameEn: "Amancaes",
      desc: "Seis tépalos dorados alrededor de una copa con flecos y vetas verdes, la flor de las lomas de Lima.",
      descEn: "Six golden tepals around a fringed cup with green veins, the flower of Lima's coastal hills."
    },
    {
      id: "water_lily",
      code: "FLORA-11 // NENÚFAR AZUL",
      codeEs: "FLORA-11 // NENÚFAR AZUL",
      codeEn: "FLORA-11 // BLUE_WATER_LILY",
      name: "Nenúfar Azul",
      nameEn: "Blue Water Lily",
      desc: "Capas de pétalos azules en punta abiertas sobre el agua, con una corona de estambres dorados (@, 1).",
      descEn: "Layers of pointed blue petals opening over the water around a crown of golden stamens (@, 1)."
    },
    {
      id: "orchid",
      code: "FLORA-12 // ORQUÍDEA",
      codeEs: "FLORA-12 // ORQUÍDEA",
      codeEn: "FLORA-12 // ORCHID",
      name: "Orquídea Azul",
      nameEn: "Blue Orchid",
      desc: "Vara de flores violeta con red teselada (x, c), columna crema y labio oscuro.",
      descEn: "A spray of violet blooms with tessellated netting (x, c), a cream column and a dark lip."
    },
    {
      id: "cherry_blossom",
      code: "FLORA-13 // CEREZO",
      codeEs: "FLORA-13 // CEREZO",
      codeEn: "FLORA-13 // CHERRY_BLOSSOM",
      name: "Flor de Cerezo",
      nameEn: "Cherry Blossom",
      desc: "Racimo de florecillas rosa pálido de cinco pétalos con muesca sobre una rama oscura.",
      descEn: "A cluster of pale pink five-petal notched blossoms on a dark branch."
    },
    {
      id: "lily",
      code: "FLORA-14 // LIRIO",
      codeEs: "FLORA-14 // LIRIO",
      codeEn: "FLORA-14 // LILY",
      name: "Lirio Oriental",
      nameEn: "Oriental Lily",
      desc: "Seis pétalos fucsia en estrella con bordes blancos, motas (o) y anteras naranjas.",
      descEn: "Six star-shaped fuchsia petals with white margins, freckles (o) and orange anthers."
    },
    {
      id: "cantuta",
      code: "FLORA-15 // CANTUTA",
      codeEs: "FLORA-15 // CANTUTA",
      codeEn: "FLORA-15 // CANTUTA",
      name: "Cantuta",
      nameEn: "Cantuta",
      desc: "Campanas magenta colgantes con tubo dorado, la flor sagrada de los Andes.",
      descEn: "Hanging magenta bells with golden tubes, the sacred flower of the Andes."
    },
    {
      id: "daisy",
      code: "FLORA-16 // MARGARITA",
      codeEs: "FLORA-16 // MARGARITA",
      codeEn: "FLORA-16 // DAISY",
      name: "Margarita",
      nameEn: "Daisy",
      desc: "Pareja de flores con rayos blancos en abanico y un botón dorado texturizado (@, •).",
      descEn: "A pair of blooms with fanned white rays and a textured golden button (@, •)."
    },
    {
      id: "sunflower",
      code: "FLORA-17 // GIRASOL",
      codeEs: "FLORA-17 // GIRASOL",
      codeEn: "FLORA-17 // SUNFLOWER",
      name: "Girasol",
      nameEn: "Sunflower",
      desc: "Doble corona de pétalos dorados alrededor de un gran disco de semillas en espiral.",
      descEn: "A double crown of golden petals around a large spiraling seed disc."
    },
    {
      id: "petunia",
      code: "FLORA-18 // PETUNIA",
      codeEs: "FLORA-18 // PETUNIA",
      codeEn: "FLORA-18 // PETUNIA",
      name: "Petunia",
      nameEn: "Petunia",
      desc: "Trompeta fucsia ondulada con estrella blanca y un capullo esperando abrirse.",
      descEn: "A ruffled fuchsia trumpet with a white star and a bud waiting to open."
    },
    {
      id: "alpinia",
      code: "FLORA-19 // ALPINIA",
      codeEs: "FLORA-19 // ALPINIA",
      codeEn: "FLORA-19 // PINK_GINGER",
      name: "Alpinia Rosa",
      nameEn: "Pink Ginger",
      desc: "Espiga erguida de brácteas rosadas en escamas entre grandes hojas tropicales.",
      descEn: "An upright spike of scaled pink bracts among broad tropical leaves."
    },
    {
      id: "bouquet_mix",
      code: "FLORA-20 // RAMO MIXTO",
      codeEs: "FLORA-20 // RAMO MIXTO",
      codeEn: "FLORA-20 // BOUQUET_MIX",
      name: "Ramo Mixto",
      nameEn: "Custom Bouquet",
      desc: "Combina hasta 3 especies distintas en un arreglo botánico equilibrado.",
      descEn: "Combine up to 3 different species into a balanced multi-stem botanical arrangement."
    }
  ];

  const PALETTES = {
    botanical: {
      id: "botanical",
      code: "PAL-01",
      name: "Botanical Natural",
      bg: "#F9FAFC",
      ink: "#13141A",
      inkSoft: "#444756",
      gridDot: "#2A2D3B",
      accent: "#F88450",
      ambientA: "#C1A2FF",
      ambientB: "#9EEB26",
      ambientC: "#F88450",
      isDark: false,
      uiBg: "#F9FAFC"
    },
    lavender_coral: {
      id: "lavender_coral",
      code: "PAL-02",
      name: "Lavender & Coral",
      bg: "#F9FAFC",
      ink: "#13141A",
      inkSoft: "#444756",
      gridDot: "#20222E",
      accent: "#B996FC",
      ambientA: "#B996FC",
      ambientB: "#A3F024",
      ambientC: "#F98652",
      isDark: false,
      uiBg: "#F9FAFC"
    }
  };

  /* Signature indicator dot color per species (used in top-left spec pill!) */
  const SPECIES_DOT_COLORS = {
    rose: "#F46878",
    black_rose: "#1A1922",
    tulip: "#F76E56",
    calla_lily: "#F5C428",
    magnolia: "#E889AD",
    plumeria: "#FFA62B",
    delphinium: "#7B8BFF",
    strelitzia: "#FF7D2E",
    hyacinth: "#9A6BFF",
    hibiscus: "#E33873",
    amancaes: "#FFD21F",
    water_lily: "#6C8EF0",
    orchid: "#5B3FD0",
    cherry_blossom: "#F7A8C2",
    lily: "#E8457E",
    cantuta: "#E0245E",
    daisy: "#FFB81C",
    sunflower: "#FFB300",
    petunia: "#E5197E",
    alpinia: "#F47BA0",
    bouquet_mix: "#A3F024"
  };

  /* Semantic color role maps per species in Botanical Natural mode.
     Roles:
       p1: primary petal rich
       p2: primary petal light/highlight
       p3: secondary petal / inner glow / vein
       core: center stamen / spadix / eye / pollen
       coreAlt: deep shadow / halo / tongue
       stem: main stem
       stemHi: stem edge highlight / leaf highlight
       leaf: main leaf fill
       bract: special bract / wood / accent
  */
  const SPECIES_NATURAL_COLORS = {
    rose: {
      p1: "#F46878",
      p2: "#FBB4BE",
      p3: "#C92A4C",
      core: "#871430",
      coreAlt: "#1B1218",
      stem: "#233626",
      stemHi: "#8EE03B",
      leaf: "#5FB065",
      bract: "#396D43"
    },
    black_rose: {
      p1: "#2A2935",
      p2: "#5C596E",
      p3: "#17161E",
      core: "#0B0A10",
      coreAlt: "#2E1624",
      stem: "#1B2920",
      stemHi: "#86DE4B",
      leaf: "#457A54",
      bract: "#2A4E36"
    },
    tulip: {
      p1: "#F76E56",
      p2: "#FFB8A1",
      p3: "#D93A3A",
      core: "#F9D649",
      coreAlt: "#1C1A22",
      stem: "#28402C",
      stemHi: "#9AE842",
      leaf: "#65B870",
      bract: "#3B6E47"
    },
    calla_lily: {
      p1: "#EFECE4",
      p2: "#FFFFFF",
      p3: "#D8E2D0",
      core: "#FFD02F",
      coreAlt: "#D99200",
      stem: "#2C4D34",
      stemHi: "#A6EE3C",
      leaf: "#5EA66B",
      bract: "#C9D3C3"
    },
    magnolia: {
      p1: "#F7C5D6",
      p2: "#FFF7F4",
      p3: "#DF7CA1",
      core: "#F2C94C",
      coreAlt: "#7A2D4F",
      stem: "#3A2B26",
      stemHi: "#8C6F61",
      leaf: "#5D7E5C",
      bract: "#261B18"
    },
    plumeria: {
      p1: "#FFFDF8",
      p2: "#F1ECE3",
      p3: "#FFD147",
      core: "#FF9F1C",
      coreAlt: "#E06D00",
      stem: "#2C4630",
      stemHi: "#9DE83B",
      leaf: "#5EA866",
      bract: "#FFE58F"
    },
    delphinium: {
      p1: "#7B8BFF",
      p2: "#BCC6FF",
      p3: "#5C4AE8",
      core: "#FFFFFF",
      coreAlt: "#221E52",
      stem: "#263C2B",
      stemHi: "#99E842",
      leaf: "#5B9E68",
      bract: "#9EA9FF"
    },
    strelitzia: {
      p1: "#FF7D2E",
      p2: "#FFB447",
      p3: "#2454FF",
      core: "#1737C9",
      coreAlt: "#191A24",
      stem: "#244730",
      stemHi: "#8EE83A",
      leaf: "#488E5B",
      bract: "#D44B5A"
    },
    hyacinth: {
      p1: "#C3A4FF",
      p2: "#E2D2FF",
      p3: "#5A2AD6",
      core: "#FFE138",
      coreAlt: "#31128A",
      stem: "#284A32",
      stemHi: "#A2F038",
      leaf: "#60AD72",
      bract: "#946EFF"
    },
    hibiscus: {
      p1: "#FA98B5",
      p2: "#FFD1E0",
      p3: "#B8144E",
      core: "#FFD43B",
      coreAlt: "#7A0932",
      stem: "#243D28",
      stemHi: "#98EB3B",
      leaf: "#53A362",
      bract: "#E33873"
    },
    amancaes: {
      p1: "#FFC81F",
      p2: "#FFE873",
      p3: "#5E9E3A",
      core: "#E89400",
      coreAlt: "#3F7A2B",
      stem: "#2C4A2E",
      stemHi: "#A6E84A",
      leaf: "#5FA866",
      bract: "#3E7A44"
    },
    water_lily: {
      p1: "#6C8EF0",
      p2: "#B9CCFF",
      p3: "#3F55C9",
      core: "#FFD43B",
      coreAlt: "#F2A900",
      stem: "#2C4D34",
      stemHi: "#9AE842",
      leaf: "#4F8F4A",
      bract: "#3E7A44"
    },
    orchid: {
      p1: "#5B3FD0",
      p2: "#9C8BF2",
      p3: "#3A238F",
      core: "#F4E7C8",
      coreAlt: "#2A1450",
      stem: "#2C4630",
      stemHi: "#9DE83B",
      leaf: "#4E8F5E",
      bract: "#C9B8FF"
    },
    cherry_blossom: {
      p1: "#F7C6D6",
      p2: "#FFF1F5",
      p3: "#E88AA8",
      core: "#D9C23A",
      coreAlt: "#B8406A",
      stem: "#4A3530",
      stemHi: "#7A5C50",
      leaf: "#7DBF6A",
      bract: "#3A2A25"
    },
    lily: {
      p1: "#E8457E",
      p2: "#FFF4F8",
      p3: "#B8245C",
      core: "#E8742A",
      coreAlt: "#9C3A12",
      stem: "#2A4A30",
      stemHi: "#CFE8A0",
      leaf: "#5DA86A",
      bract: "#3E7A44"
    },
    cantuta: {
      p1: "#E0245E",
      p2: "#FF7A9A",
      p3: "#A0123F",
      core: "#FFC233",
      coreAlt: "#F28C28",
      stem: "#4A3A2E",
      stemHi: "#7A6450",
      leaf: "#5E8F4E",
      bract: "#7FB069"
    },
    daisy: {
      p1: "#FFFFFF",
      p2: "#F3F1EA",
      p3: "#D6D2C6",
      core: "#FFB81C",
      coreAlt: "#E08A00",
      stem: "#2C4A30",
      stemHi: "#9DE83B",
      leaf: "#5EA866",
      bract: "#3E7A44"
    },
    sunflower: {
      p1: "#FFB300",
      p2: "#FFD54A",
      p3: "#E68A00",
      core: "#7A4A1E",
      coreAlt: "#2E1D0E",
      stem: "#3E6B2E",
      stemHi: "#9AD84A",
      leaf: "#4F8A3A",
      bract: "#6E8F3A"
    },
    petunia: {
      p1: "#E5197E",
      p2: "#FFE6F1",
      p3: "#B0085C",
      core: "#F4F0C8",
      coreAlt: "#7A1F4A",
      stem: "#3F6E30",
      stemHi: "#B6E07A",
      leaf: "#6FAE4C",
      bract: "#7FB85A"
    },
    alpinia: {
      p1: "#F47BA0",
      p2: "#FFC2D4",
      p3: "#D9467A",
      core: "#FFFFFF",
      coreAlt: "#A8325E",
      stem: "#2F5A36",
      stemHi: "#8EE03B",
      leaf: "#3F7F5A",
      bract: "#E05A86"
    }
  };

  function resolveSpeciesRoles(speciesId, paletteId) {
    if (paletteId === "lavender_coral") {
      if (speciesId === "black_rose") {
        return {
          p1: "#252333",
          p2: "#716692",
          p3: "#14131C",
          core: "#0A0910",
          coreAlt: "#B996FC",
          stem: "#16151B",
          stemHi: "#A3F024",
          leaf: "#8C7CC4",
          bract: "#B996FC",
          ink: "#16151B",
          invInk: "#F8F7F4"
        };
      }
      return {
        p1: "#C1A2FF",
        p2: "#DFCFFF",
        p3: "#F98652",
        core: "#16151B",
        coreAlt: "#F98652",
        stem: "#16151B",
        stemHi: "#A3F024",
        leaf: "#C1A2FF",
        bract: "#F98652",
        ink: "#16151B",
        invInk: "#F8F7F4"
      };
    }
    if (paletteId === "terminal_mono") {
      return {
        p1: "#0E3B20",
        p2: "#165730",
        p3: "#00FF66",
        core: "#E8FFF0",
        coreAlt: "#00CC52",
        stem: "#0A2615",
        stemHi: "#00FF66",
        leaf: "#0F3820",
        bract: "#00CC52",
        ink: "#00FF66",
        invInk: "#0D0D0D"
      };
    }
    if (paletteId === "cyanotype") {
      return {
        p1: "#1D4D73",
        p2: "#2C6B9B",
        p3: "#4CE8FF",
        core: "#FFFFFF",
        coreAlt: "#9AEFFF",
        stem: "#153A57",
        stemHi: "#4CE8FF",
        leaf: "#1C496B",
        bract: "#74E6FF",
        ink: "#F4FAFF",
        invInk: "#0F2537"
      };
    }
    // Botanical Natural
    const base = SPECIES_NATURAL_COLORS[speciesId] || SPECIES_NATURAL_COLORS.rose;
    return {
      ...base,
      ink: "#151519",
      invInk: "#F8F7F4"
    };
  }

  /* ==========================================================================
     MATH & HASH HELPERS
     ========================================================================== */
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const easeOutQuint = (t) => 1 - Math.pow(1 - t, 5);
  const easeOutBack = (t) => {
    const c1 = 1.25;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };

  function cellHash(x, y) {
    let h = Math.imul(x ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(y ^ 0xc2b2ae35, 0x27d4eb2f);
    h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
    return ((h ^ (h >>> 12)) >>> 0) / 4294967296;
  }

  const BAYER4 = [
    [0 / 16, 8 / 16, 2 / 16, 10 / 16],
    [12 / 16, 4 / 16, 14 / 16, 6 / 16],
    [3 / 16, 11 / 16, 1 / 16, 9 / 16],
    [15 / 16, 7 / 16, 13 / 16, 5 / 16]
  ];
  function bayer(gx, gy) {
    return BAYER4[((gy % 4) + 4) % 4][((gx % 4) + 4) % 4];
  }

  function hexLuminance(hex) {
    const c = hex.replace("#", "");
    const r = parseInt(c.slice(0, 2), 16) / 255;
    const g = parseInt(c.slice(2, 4), 16) / 255;
    const b = parseInt(c.slice(4, 6), 16) / 255;
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  /* ==========================================================================
     DYNAMIC TILE ATLAS (CACHED PER SPECIES + PALETTE + CELL SIZE)
     ========================================================================== */
  // Standard tile slots every species can use cleanly at 60fps:
  // p1_at, p1_x, p1_c, p1_o, p1_dot, p1_bar, p1_solid
  // p2_c, p2_o, p2_dot, p2_bar, p2_solid
  // p3_at, p3_x, p3_plus, p3_1, p3_o, p3_bar, p3_solid
  // core_1, core_dot, core_solid, core_at, coreAlt_solid, coreAlt_x
  // stem_1, stem_i, stem_solid, stemHi_1, stemHi_solid
  // leaf_c, leaf_d, leaf_i, leaf_o, leaf_dot, leaf_bar
  // bract_x, bract_1, bract_solid
  // ink_solid, ink_dot, ink_1, ink_i, dot_sm, dot_md, cross_ink, cross_hi, amb_bar, amb_sq
  const TILE_NAMES = [
    "p1_at", "p1_x", "p1_c", "p1_o", "p1_dot", "p1_bar", "p1_solid",
    "p2_c", "p2_o", "p2_dot", "p2_bar", "p2_solid",
    "p3_at", "p3_x", "p3_plus", "p3_1", "p3_o", "p3_bar", "p3_solid",
    "core_1", "core_dot", "core_solid", "core_at", "coreAlt_solid", "coreAlt_x",
    "stem_1", "stem_i", "stem_solid", "stemHi_1", "stemHi_solid",
    "leaf_c", "leaf_d", "leaf_i", "leaf_o", "leaf_dot", "leaf_bar",
    "bract_x", "bract_1", "bract_solid",
    "ink_solid", "ink_dot", "ink_1", "ink_i",
    "dot_sm", "dot_md", "cross_ink", "cross_hi", "amb_bar", "amb_sq"
  ];
  const TILE_IDX = {};
  TILE_NAMES.forEach((n, i) => (TILE_IDX[n] = i));

  function buildSpeciesAtlas(speciesId, paletteId, cellPx, dpr) {
    const pal = PALETTES[paletteId] || PALETTES.botanical;
    const roles = resolveSpeciesRoles(speciesId, paletteId);
    const s = Math.max(7, Math.round(cellPx * dpr));
    const atlas = document.createElement("canvas");
    atlas.width = s * TILE_NAMES.length;
    atlas.height = s;
    const g = atlas.getContext("2d");
    g.textAlign = "center";
    g.textBaseline = "middle";

    const pad = Math.max(0.8, s * 0.065);
    const fMain = `500 ${Math.round(s * 0.67)}px "IBM Plex Mono", monospace`;
    const fBold = `600 ${Math.round(s * 0.70)}px "IBM Plex Mono", monospace`;
    const fTight = `500 ${Math.round(s * 0.62)}px "IBM Plex Mono", monospace`;

    // Pick contrasting foreground text color for any tile background
    function fgFor(bgHex) {
      if (paletteId === "terminal_mono") {
        return hexLuminance(bgHex) > 0.45 ? "#0D0D0D" : "#00FF66";
      }
      if (paletteId === "cyanotype") {
        return hexLuminance(bgHex) > 0.55 ? "#0F2537" : "#F4FAFF";
      }
      return hexLuminance(bgHex) > 0.36 ? "#151519" : "#FAF8F4";
    }

    function slot(name, fn) {
      const idx = TILE_IDX[name];
      g.save();
      g.translate(idx * s, 0);
      fn(g, s);
      g.restore();
    }

    function glyphTile(bg, ch, font = fMain, fgOverride = null, yOff = 0.03) {
      const fg = fgOverride || fgFor(bg);
      return (c, sz) => {
        if (bg) {
          c.fillStyle = bg;
          c.fillRect(pad * 0.6, pad * 0.6, sz - pad * 1.2, sz - pad * 1.2);
          // Subtle crisp hairline frame for light tiles on light paper (like Calla/Plumeria white)
          if (!pal.isDark && hexLuminance(bg) > 0.88) {
            c.strokeStyle = "rgba(21,21,25,0.12)";
            c.lineWidth = Math.max(0.75, sz * 0.05);
            c.strokeRect(pad * 0.8, pad * 0.8, sz - pad * 1.6, sz - pad * 1.6);
          }
        }
        if (ch) {
          c.fillStyle = fg;
          c.font = font;
          c.fillText(ch, sz * 0.5, sz * (0.5 + yOff));
        }
      };
    }

    function dotTile(bg, fg, rRatio) {
      return (c, sz) => {
        if (bg) {
          c.fillStyle = bg;
          c.fillRect(pad * 0.6, pad * 0.6, sz - pad * 1.2, sz - pad * 1.2);
          if (!pal.isDark && hexLuminance(bg) > 0.88) {
            c.strokeStyle = "rgba(21,21,25,0.10)";
            c.lineWidth = Math.max(0.75, sz * 0.05);
            c.strokeRect(pad * 0.8, pad * 0.8, sz - pad * 1.6, sz - pad * 1.6);
          }
        }
        c.fillStyle = fg;
        c.beginPath();
        c.arc(sz * 0.5, sz * 0.5, Math.max(1, sz * rRatio), 0, Math.PI * 2);
        c.fill();
      };
    }

    function barTile(color, bg = null, thin = false) {
      return (c, sz) => {
        if (bg) {
          c.fillStyle = bg;
          c.fillRect(pad * 0.6, pad * 0.6, sz - pad * 1.2, sz - pad * 1.2);
        }
        c.fillStyle = color;
        const bw = Math.max(1.2, sz * (thin ? 0.17 : 0.23));
        c.fillRect(sz * 0.2, 0, bw, sz);
        c.fillRect(sz * 0.62, 0, bw, sz);
      };
    }

    function crossTile(color, thick = 0.14, span = 0.27) {
      return (c, sz) => {
        c.strokeStyle = color;
        c.lineWidth = Math.max(1.2, sz * thick);
        c.lineCap = "square";
        const d = sz * span;
        const m = sz * 0.5;
        c.beginPath();
        c.moveTo(m - d, m - d);
        c.lineTo(m + d, m + d);
        c.moveTo(m + d, m - d);
        c.lineTo(m - d, m + d);
        c.stroke();
      };
    }

    // p1 (primary petal)
    slot("p1_at", glyphTile(roles.p1, "@", fTight, null, 0.01));
    slot("p1_x", glyphTile(roles.p1, "x", fMain, null, 0.01));
    slot("p1_c", glyphTile(roles.p1, "c", fMain, null, 0.02));
    slot("p1_o", glyphTile(roles.p1, "o", fMain, null, 0.02));
    slot("p1_dot", dotTile(roles.p1, fgFor(roles.p1), 0.16));
    slot("p1_bar", barTile(pal.isDark ? pal.ink : roles.p1, pal.isDark ? roles.p1 : null, false));
    slot("p1_solid", glyphTile(roles.p1, null));

    // p2 (light petal / edge)
    slot("p2_c", glyphTile(roles.p2, "c", fTight, null, 0.02));
    slot("p2_o", glyphTile(roles.p2, "o", fTight, null, 0.02));
    slot("p2_dot", dotTile(roles.p2, fgFor(roles.p2), 0.13));
    slot("p2_bar", barTile(pal.isDark ? pal.inkSoft : roles.p1, roles.p2, true));
    slot("p2_solid", glyphTile(roles.p2, null));

    // p3 (secondary / inner / tongue / veining)
    slot("p3_at", glyphTile(roles.p3, "@", fTight, null, 0.01));
    slot("p3_x", glyphTile(roles.p3, "x", fMain, null, 0.01));
    slot("p3_plus", glyphTile(roles.p3, "+", fBold, null, 0.02));
    slot("p3_1", glyphTile(roles.p3, "1", fBold, null, 0.03));
    slot("p3_o", glyphTile(roles.p3, "o", fMain, null, 0.02));
    slot("p3_bar", barTile(fgFor(roles.p3), roles.p3, true));
    slot("p3_solid", glyphTile(roles.p3, null));

    // core & coreAlt
    slot("core_1", glyphTile(roles.core, "1", fBold, null, 0.03));
    slot("core_dot", dotTile(roles.core, fgFor(roles.core), 0.17));
    slot("core_solid", glyphTile(roles.core, null));
    slot("core_at", glyphTile(roles.core, "@", fTight, null, 0.01));
    slot("coreAlt_solid", glyphTile(roles.coreAlt, null));
    slot("coreAlt_x", glyphTile(roles.coreAlt, "x", fMain, null, 0.01));

    // stem & stem highlight
    slot("stem_1", glyphTile(roles.stem, "1", fBold, null, 0.03));
    slot("stem_i", glyphTile(roles.stem, "i", fBold, null, 0.03));
    slot("stem_solid", glyphTile(roles.stem, null));
    slot("stemHi_1", glyphTile(roles.stemHi, "1", fBold, null, 0.03));
    slot("stemHi_solid", glyphTile(roles.stemHi, null));

    // leaf
    slot("leaf_c", glyphTile(roles.leaf, "c", fMain, null, 0.02));
    slot("leaf_d", glyphTile(roles.leaf, "d", fMain, null, 0.02));
    slot("leaf_i", glyphTile(roles.leaf, "i", fMain, null, 0.03));
    slot("leaf_o", glyphTile(roles.leaf, "o", fMain, null, 0.02));
    slot("leaf_dot", dotTile(roles.leaf, fgFor(roles.leaf), 0.16));
    slot("leaf_bar", barTile(fgFor(roles.leaf), roles.leaf, true));

    // bract / wood / accent
    slot("bract_x", glyphTile(roles.bract, "x", fMain, null, 0.01));
    slot("bract_1", glyphTile(roles.bract, "1", fBold, null, 0.03));
    slot("bract_solid", glyphTile(roles.bract, null));

    // ink & dithering marks
    const inkBg = pal.isDark ? pal.ink : "#151519";
    const inkFg = pal.isDark ? pal.bg : "#FAF8F4";
    slot("ink_solid", glyphTile(inkBg, null));
    slot("ink_dot", dotTile(inkBg, inkFg, 0.15));
    slot("ink_1", glyphTile(inkBg, "1", fBold, inkFg, 0.03));
    slot("ink_i", glyphTile(inkBg, "i", fBold, inkFg, 0.03));

    // ambient
    slot("dot_sm", dotTile(null, pal.gridDot, 0.11));
    slot("dot_md", dotTile(null, pal.ink, 0.18));
    slot("cross_ink", crossTile(pal.ink, 0.13, 0.27));
    slot("cross_hi", crossTile(pal.ambientB, 0.16, 0.29));
    slot("amb_bar", barTile(pal.ambientA, null, true));
    slot("amb_sq", (c, sz) => {
      c.fillStyle = pal.ambientB;
      const q = sz * 0.56;
      c.fillRect((sz - q) * 0.5, (sz - q) * 0.5, q, q);
    });

    return { canvas: atlas, stride: s };
  }

  /* ==========================================================================
     SHARED STEM & LEAF RASTERIZERS (USED ACROSS SINGLE & BOUQUET STEMS)
     ========================================================================== */
  function drawTileAt(ctx, atlasObj, gx, gy, name) {
    const idx = TILE_IDX[name];
    if (idx === undefined) return;
    const st = atlasObj.stride;
    ctx.drawImage(atlasObj.canvas, idx * st, 0, st, st, gx * st, gy * st, st, st);
  }

  function rasterizeCurvedStem(ctx, atlasObj, cfg) {
    const {
      x0, y0, x1, y1, bow, halfW, growP, cellPx, cols, rows, shimmerTick, woody
    } = cfg;
    if (growP <= 0.01) return;

    const minY = Math.min(y0, y1);
    const maxY = Math.max(y0, y1);
    const gyBot = Math.min(rows - 1, Math.ceil(maxY / cellPx));
    const gyTop = Math.max(0, Math.floor((y0 - (y0 - y1) * growP) / cellPx));
    const halfCells = Math.max(0.95, halfW / cellPx);

    for (let gy = gyBot; gy >= gyTop; gy--) {
      const py = (gy + 0.5) * cellPx;
      const t = clamp((y0 - py) / Math.max(1, y0 - y1), 0, 1);
      if (t > growP) continue;
      const cx = lerp(x0, x1, t) + Math.sin(t * Math.PI) * bow;
      const gxC = cx / cellPx;
      const gx0 = Math.max(0, Math.floor(gxC - halfCells - 1));
      const gx1 = Math.min(cols - 1, Math.ceil(gxC + halfCells + 1));

      for (let gx = gx0; gx <= gx1; gx++) {
        const dx = gx + 0.5 - gxC;
        const adx = Math.abs(dx);
        if (adx > halfCells + 0.3) continue;

        const h = cellHash(gx, gy);
        const tw = ((gx * 7 + gy * 13 + shimmerTick) % 29 === 0);

        if (dx < -halfCells * 0.42 && (h > 0.25 || t > 0.3)) {
          drawTileAt(ctx, atlasObj, gx, gy, woody ? "stemHi_solid" : h > 0.62 ? "stemHi_1" : "stemHi_solid");
        } else if (adx <= halfCells) {
          if (woody) {
            drawTileAt(ctx, atlasObj, gx, gy, h > 0.68 ? "bract_1" : h > 0.32 ? "stem_i" : "stem_solid");
          } else {
            drawTileAt(ctx, atlasObj, gx, gy, tw || h > 0.5 ? (h > 0.74 ? "stem_1" : "stem_i") : "stem_solid");
          }
        } else if ((gx + gy) % 2 === 0 && h > 0.68) {
          drawTileAt(ctx, atlasObj, gx, gy, "dot_sm");
        }
      }
    }
  }

  function rasterizeLeaf(ctx, atlasObj, cfg) {
    const {
      baseX, baseY, side, len, maxW, restAngle, startAngle, growP,
      sway, cellPx, cols, rows, shimmerTick, narrow, upright
    } = cfg;
    if (growP <= 0.02) return;

    const effLen = len * clamp(growP, 0, 1.05);
    const effW = maxW * clamp(growP, 0, 1.05);
    const ang = lerp(startAngle, restAngle, easeOutCubic(clamp(growP, 0, 1))) + sway * 0.42;
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);

    const reach = effLen + effW * 1.4;
    const gx0 = Math.max(0, Math.floor((baseX - reach) / cellPx));
    const gx1 = Math.min(cols - 1, Math.ceil((baseX + reach) / cellPx));
    const gy0 = Math.max(0, Math.floor((baseY - reach) / cellPx));
    const gy1 = Math.min(rows - 1, Math.ceil((baseY + reach) / cellPx));

    for (let gy = gy0; gy <= gy1; gy++) {
      const py = (gy + 0.5) * cellPx;
      for (let gx = gx0; gx <= gx1; gx++) {
        const px = (gx + 0.5) * cellPx;
        const rx = px - baseX;
        const ry = py - baseY;
        const lx = rx * cosA + ry * sinA;
        const ly = -rx * sinA + ry * cosA;

        const u = lx / effLen;
        if (u < 0 || u > 1) continue;

        const arch = Math.sin(u * Math.PI) * (effW * (narrow ? 0.25 : 0.36)) * (side < 0 ? 1 : -1);
        const signedV = (ly - arch) * (side < 0 ? -1 : 1);
        const halfW = effW * Math.pow(Math.sin(u * Math.PI), narrow ? 0.85 : 0.72) * (1.04 - 0.16 * u);
        if (halfW < 1) continue;

        const vNorm = signedV / halfW;
        if (Math.abs(vNorm) > 1.02) continue;

        const h = cellHash(gx, gy);
        const b = bayer(gx, gy);

        // Checkerboard shadow underside
        if (vNorm > 0.42) {
          const shade = (vNorm - 0.42) / 0.62;
          if ((gx + gy) % 2 === 0 && shade + 0.22 > b) {
            drawTileAt(ctx, atlasObj, gx, gy, h > 0.85 ? "ink_dot" : "ink_solid");
          } else if (shade < 0.55 && h > 0.3) {
            drawTileAt(ctx, atlasObj, gx, gy, side < 0 ? "leaf_c" : "leaf_i");
          }
          continue;
        }
        // Highlight upper ridge
        if (vNorm < -0.54 && u > 0.14 && u < 0.84 && h > 0.7) {
          drawTileAt(ctx, atlasObj, gx, gy, "stemHi_solid");
          continue;
        }
        if (upright && Math.abs(vNorm) < 0.38) {
          drawTileAt(ctx, atlasObj, gx, gy, h > 0.45 ? "leaf_bar" : "leaf_i");
          continue;
        }

        const tw = ((gx * 11 + gy * 17 + shimmerTick) % 37 === 0);
        if (side < 0) {
          drawTileAt(ctx, atlasObj, gx, gy, tw || h > 0.55 ? "leaf_c" : h > 0.25 ? "leaf_o" : "leaf_dot");
        } else {
          drawTileAt(ctx, atlasObj, gx, gy, tw || h > 0.52 ? "leaf_d" : h > 0.25 ? "leaf_i" : "leaf_dot");
        }
      }
    }
  }

  /* ==========================================================================
     10 SPECIES PROCEDURAL MATRIX RENDERERS
     Each receives a normalized stem context: { fx, fy, R, stemBotX, stemBotY,
     elapsed, sway, shimmerTick, cellPx, cols, rows, cursorX, cursorY, wave }
     ========================================================================== */

  // Helper for common petal head loop
  function forEachCellInBox(cx, cy, rx, ry, cellPx, cols, rows, fn) {
    const gx0 = Math.max(0, Math.floor((cx - rx) / cellPx));
    const gx1 = Math.min(cols - 1, Math.ceil((cx + rx) / cellPx));
    const gy0 = Math.max(0, Math.floor((cy - ry) / cellPx));
    const gy1 = Math.min(rows - 1, Math.ceil((cy + ry) / cellPx));
    for (let gy = gy0; gy <= gy1; gy++) {
      const py = (gy + 0.5) * cellPx;
      for (let gx = gx0; gx <= gx1; gx++) {
        const px = (gx + 0.5) * cellPx;
        fn(gx, gy, px, py);
      }
    }
  }

  function applyWaveOrCursor(px, py, cx, cy, R, wave, cursorX, cursorY, elapsed, gx, gy) {
    const dist = Math.hypot(px - cx, py - cy);
    const waveHit = wave.radius > 0 && Math.abs(dist - wave.radius) < R * 0.08 && wave.alpha > 0.1;
    const cursorNear = Math.hypot(px - cursorX, py - cursorY) < R * 0.34;
    const tw = cursorNear
      ? ((gx * 5 + gy * 11 + Math.floor(elapsed * 12)) % 5 === 0)
      : ((gx * 13 + gy * 7 + Math.floor(elapsed * 3.5)) % 41 === 0);
    return { dist, waveHit, cursorNear, tw };
  }

  /* ------------------------------------------------------------------------
     01. ROSE — Concentric layered spiral petals, dense (@, x, c) center -> (o, •)
     ------------------------------------------------------------------------ */
  function renderRose(ctx, atlas, s) {
    const { fx, fy, R, stemBotX, stemBotY, elapsed, sway, shimmerTick, cellPx, cols, rows, cursorX, cursorY, wave } = s;
    const stemP = easeOutCubic(clamp((elapsed - 0.08) / 1.25, 0, 1));
    const leafP = easeOutBack(clamp((elapsed - 0.85) / 1.25, 0, 1));
    const bloomT = elapsed - 1.25;

    rasterizeCurvedStem(ctx, atlas, {
      x0: stemBotX, y0: stemBotY, x1: fx, y1: fy + R * 0.25,
      bow: R * 0.06, halfW: R * 0.052, growP: stemP, cellPx, cols, rows, shimmerTick
    });

    const attachY = lerp(stemBotY, fy + R * 0.25, 0.38);
    const attachX = lerp(stemBotX, fx, 0.38) + Math.sin(0.38 * Math.PI) * R * 0.06;
    rasterizeLeaf(ctx, atlas, {
      baseX: attachX - R * 0.02, baseY: attachY, side: -1, len: R * 0.88, maxW: R * 0.26,
      restAngle: Math.PI + 0.24, startAngle: Math.PI + 0.78, growP: leafP, sway, cellPx, cols, rows, shimmerTick
    });
    rasterizeLeaf(ctx, atlas, {
      baseX: attachX + R * 0.02, baseY: attachY - R * 0.08, side: 1, len: R * 0.84, maxW: R * 0.25,
      restAngle: -0.26, startAngle: -0.78, growP: clamp(leafP - 0.08, 0, 1.1), sway, cellPx, cols, rows, shimmerTick
    });

    if (bloomT < -0.1) return;

    // Generate 3 concentric Fibonacci spiral rings of cupped rose petals
    const petals = [];
    const ringConfigs = [
      // Outer wide lush petals (ring 0)
      { count: 7, rad: 0.98, wid: 0.74, delay: 0.28, ring: 0, phase: 0.2 },
      // Mid overlapping cup petals (ring 1)
      { count: 6, rad: 0.68, wid: 0.62, delay: 0.14, ring: 1, phase: 0.75 },
      // Inner tight spiral petals (ring 2)
      { count: 5, rad: 0.42, wid: 0.48, delay: 0.0, ring: 2, phase: 1.3 }
    ];

    ringConfigs.forEach((rc) => {
      for (let i = 0; i < rc.count; i++) {
        const raw = clamp((bloomT - rc.delay - i * 0.055) / 1.95, 0, 1);
        const open = easeOutQuint(raw);
        const baseA = rc.phase + (i / rc.count) * Math.PI * 2 + sway * (0.7 + (2 - rc.ring) * 0.2);
        // Spiral unfurl twist
        const a = baseA - (1 - open) * 0.55;
        petals.push({
          ring: rc.ring,
          open,
          angle: a,
          cosA: Math.cos(a),
          sinA: Math.sin(a),
          distOff: R * rc.rad * (0.14 + 0.34 * open),
          rx: R * rc.rad * (0.28 + 0.40 * open),
          ry: R * rc.wid * (0.26 + 0.36 * open)
        });
      }
    });

    const coreOpen = easeOutCubic(clamp(bloomT / 1.2, 0, 1));
    const reach = R * 1.18;

    forEachCellInBox(fx, fy, reach, reach, cellPx, cols, rows, (gx, gy, px, py) => {
      const dx = px - fx;
      const dy = py - fy;
      const { dist, waveHit, tw } = applyWaveOrCursor(px, py, fx, fy, R, wave, cursorX, cursorY, elapsed, gx, gy);
      if (dist > reach) return;
      const h = cellHash(gx, gy);
      const b = bayer(gx, gy);

      // Tight swirling heart of the rose
      const coreR = R * 0.24 * coreOpen;
      if (dist < coreR) {
        const theta = Math.atan2(dy, dx);
        const spiral = Math.sin(theta * 3 + (dist / Math.max(1, coreR)) * 7.5);
        if (waveHit && h > 0.55) {
          drawTileAt(ctx, atlas, gx, gy, "stemHi_solid");
        } else if (spiral > 0.35) {
          drawTileAt(ctx, atlas, gx, gy, h > 0.45 ? "core_at" : "core_solid");
        } else if (spiral > -0.25) {
          drawTileAt(ctx, atlas, gx, gy, h > 0.4 ? "p3_at" : "p3_x");
        } else {
          drawTileAt(ctx, atlas, gx, gy, "ink_solid");
        }
        return;
      }

      // Check rings from inner (highest priority) -> outer
      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        if (p.open < 0.03) continue;
        // Center of cupped petal ellipse shifted outward along petal angle
        const pcx = fx + p.cosA * p.distOff;
        const pcy = fy + p.sinA * p.distOff;
        const rx = px - pcx;
        const ry = py - pcy;
        // Local coords: lx radial outward, ly tangential
        const lx = rx * p.cosA + ry * p.sinA;
        const ly = -rx * p.sinA + ry * p.cosA;

        // Rose petal cupped silhouette (slightly heart/scalloped outer rim)
        const nx = lx / p.rx;
        const ny = ly / p.ry;
        const d2 = nx * nx + ny * ny;
        if (d2 > 1.04) continue;

        const rEdge = Math.sqrt(d2);
        // Dark curled lip outline between layered rings
        if (rEdge > 0.87 && nx > -0.15) {
          if ((gx + gy) % 2 === 0 && (rEdge - 0.84) * 5.2 > b) {
            drawTileAt(ctx, atlas, gx, gy, p.ring === 0 ? "p2_dot" : "ink_solid");
            return;
          }
        }
        if (waveHit && h > 0.6) {
          drawTileAt(ctx, atlas, gx, gy, "stemHi_solid");
          return;
        }

        // High-density center glyphs (@, x, c) fading to soft outer edges (o, •)
        if (p.ring === 2) {
          drawTileAt(ctx, atlas, gx, gy, tw || h > 0.5 ? "p3_at" : h > 0.2 ? "p3_x" : "p1_c");
        } else if (p.ring === 1) {
          if (nx < -0.1) {
            drawTileAt(ctx, atlas, gx, gy, h > 0.45 ? "p3_x" : "p1_at");
          } else {
            drawTileAt(ctx, atlas, gx, gy, tw || h > 0.52 ? "p1_c" : h > 0.22 ? "p1_x" : "p1_o");
          }
        } else {
          // Outer ring fades softly to p2_o / p2_dot at rim
          if (rEdge > 0.72) {
            drawTileAt(ctx, atlas, gx, gy, h > 0.55 ? "p2_o" : h > 0.2 ? "p2_dot" : "p2_c");
          } else if (nx < -0.15 && h > 0.35) {
            drawTileAt(ctx, atlas, gx, gy, "p3_x");
          } else {
            drawTileAt(ctx, atlas, gx, gy, tw || h > 0.5 ? "p1_o" : h > 0.22 ? "p1_c" : "p1_dot");
          }
        }
        return;
      }
    });
  }

  /* ------------------------------------------------------------------------
     02. TULIP — Cup-shaped overlapping vertical petals, vertical line shading (|)
     ------------------------------------------------------------------------ */
  function renderTulip(ctx, atlas, s) {
    const { fx, fy, R, stemBotX, stemBotY, elapsed, sway, shimmerTick, cellPx, cols, rows, cursorX, cursorY, wave } = s;
    const stemP = easeOutCubic(clamp((elapsed - 0.08) / 1.2, 0, 1));
    const leafP = easeOutBack(clamp((elapsed - 0.75) / 1.3, 0, 1));
    const bloomP = easeOutQuint(clamp((elapsed - 1.15) / 2.2, 0, 1));

    // Straight clean stem
    rasterizeCurvedStem(ctx, atlas, {
      x0: stemBotX, y0: stemBotY, x1: fx, y1: fy + R * 0.42,
      bow: R * 0.03, halfW: R * 0.055, growP: stemP, cellPx, cols, rows, shimmerTick
    });

    // Tall vertical sword leaves hugging the tulip stem
    const baseY = lerp(stemBotY, fy + R * 0.42, 0.12);
    const baseX = lerp(stemBotX, fx, 0.12);
    rasterizeLeaf(ctx, atlas, {
      baseX: baseX - R * 0.03, baseY, side: -1, len: R * 1.38, maxW: R * 0.23,
      restAngle: -Math.PI / 2 - 0.34, startAngle: -Math.PI / 2 - 0.1, growP: leafP,
      sway, cellPx, cols, rows, shimmerTick, narrow: true, upright: true
    });
    rasterizeLeaf(ctx, atlas, {
      baseX: baseX + R * 0.03, baseY: baseY - R * 0.04, side: 1, len: R * 1.32, maxW: R * 0.22,
      restAngle: -Math.PI / 2 + 0.32, startAngle: -Math.PI / 2 + 0.08, growP: clamp(leafP - 0.1, 0, 1.1),
      sway, cellPx, cols, rows, shimmerTick, narrow: true, upright: true
    });

    if (bloomP <= 0.02) return;

    const cupBaseY = fy + R * 0.44;
    const cupH = R * 1.16 * (0.28 + 0.72 * bloomP);
    const cupW = R * 0.78 * (0.34 + 0.66 * bloomP);
    const spread = 0.08 + 0.26 * bloomP;

    // 5 vertical tulip petals (back 2 peeking + left/right flanking + front hero cup)
    const tulipPetals = [
      { ang: -Math.PI / 2 - spread * 0.65, h: cupH * 1.03, w: cupW * 0.56, kind: "back",  layer: 0 },
      { ang: -Math.PI / 2 + spread * 0.65, h: cupH * 1.03, w: cupW * 0.56, kind: "back",  layer: 0 },
      { ang: -Math.PI / 2 - spread * 1.18, h: cupH * 0.96, w: cupW * 0.58, kind: "sideL", layer: 1 },
      { ang: -Math.PI / 2 + spread * 1.18, h: cupH * 0.96, w: cupW * 0.58, kind: "sideR", layer: 1 },
      { ang: -Math.PI / 2,                 h: cupH * 0.98, w: cupW * 0.64, kind: "front", layer: 2 }
    ].map((p) => {
      const a = p.ang + sway * 0.85;
      return { ...p, cosA: Math.cos(a), sinA: Math.sin(a) };
    });

    forEachCellInBox(fx, fy - R * 0.1, R * 1.05, R * 1.25, cellPx, cols, rows, (gx, gy, px, py) => {
      const dx = px - fx;
      const dy = py - cupBaseY;
      const { waveHit, tw } = applyWaveOrCursor(px, py, fx, fy, R, wave, cursorX, cursorY, elapsed, gx, gy);
      const h = cellHash(gx, gy);
      const b = bayer(gx, gy);

      for (let i = tulipPetals.length - 1; i >= 0; i--) {
        const p = tulipPetals[i];
        const lx = dx * p.cosA + dy * p.sinA;
        const ly = -dx * p.sinA + dy * p.cosA;

        const u = lx / p.h;
        if (u < 0 || u > 1) continue;

        // Classic tulip goblet profile: rounded plump belly tapering cleanly to a soft pointed tip
        const belly = Math.pow(Math.sin(u * Math.PI), 0.58) * (1.12 - 0.34 * u);
        const halfW = p.w * 0.5 * belly;
        if (halfW < 1) continue;
        const vNorm = ly / halfW;
        const av = Math.abs(vNorm);
        if (av > 1.02) continue;

        // Crisp dark outline along tulip petal contours
        if (av > 0.86 || u > 0.93) {
          if (av > 0.90 || u > 0.95 || (gx + gy) % 2 === 0) {
            drawTileAt(ctx, atlas, gx, gy, "ink_solid");
            return;
          }
        }
        if (waveHit && h > 0.6) {
          drawTileAt(ctx, atlas, gx, gy, "core_solid");
          return;
        }

        if (p.kind === "back") {
          // Deep shaded inner petals
          if (u < 0.45 && b < 0.7) {
            drawTileAt(ctx, atlas, gx, gy, "core_solid");
          } else {
            drawTileAt(ctx, atlas, gx, gy, h > 0.42 ? "p3_bar" : "p3_x");
          }
        } else if (p.kind === "front") {
          // Signature vertical line-pattern shading (|) on central cup!
          if (av < 0.42 && u > 0.15 && u < 0.82) {
            drawTileAt(ctx, atlas, gx, gy, tw ? "p2_o" : "p2_bar");
          } else if (u < 0.22) {
            drawTileAt(ctx, atlas, gx, gy, h > 0.5 ? "p3_bar" : "p1_bar");
          } else {
            drawTileAt(ctx, atlas, gx, gy, h > 0.38 ? "p1_bar" : h > 0.18 ? "p1_c" : "p2_o");
          }
        } else {
          // Left & right flanking cup petals
          const shadowSide = (p.kind === "sideL" && vNorm > 0.25) || (p.kind === "sideR" && vNorm < -0.25);
          if (shadowSide) {
            drawTileAt(ctx, atlas, gx, gy, h > 0.45 ? "p3_bar" : "p3_x");
          } else if (av < 0.55) {
            drawTileAt(ctx, atlas, gx, gy, h > 0.35 ? "p1_bar" : "p1_o");
          } else {
            drawTileAt(ctx, atlas, gx, gy, tw ? "p2_c" : "p2_bar");
          }
        }
        return;
      }
    });
  }

  /* ------------------------------------------------------------------------
     03. CALLA LILY — Sweeping asymmetrical ivory funnel spathe + golden spadix (1, •)
     ------------------------------------------------------------------------ */
  function renderCallaLily(ctx, atlas, s) {
    const { fx, fy, R, stemBotX, stemBotY, elapsed, sway, shimmerTick, cellPx, cols, rows, cursorX, cursorY, wave } = s;
    const stemP = easeOutCubic(clamp((elapsed - 0.08) / 1.25, 0, 1));
    const leafP = easeOutBack(clamp((elapsed - 0.8) / 1.3, 0, 1));
    const bloomP = easeOutQuint(clamp((elapsed - 1.15) / 2.25, 0, 1));

    // Graceful sweeping stem
    rasterizeCurvedStem(ctx, atlas, {
      x0: stemBotX, y0: stemBotY, x1: fx - R * 0.04, y1: fy + R * 0.46,
      bow: -R * 0.10, halfW: R * 0.058, growP: stemP, cellPx, cols, rows, shimmerTick
    });

    // Sweeping basal leaf on one side
    const lY = lerp(stemBotY, fy + R * 0.46, 0.24);
    const lX = lerp(stemBotX, fx - R * 0.04, 0.24) - Math.sin(0.24 * Math.PI) * R * 0.10;
    rasterizeLeaf(ctx, atlas, {
      baseX: lX + R * 0.03, baseY: lY, side: 1, len: R * 1.18, maxW: R * 0.32,
      restAngle: -0.58, startAngle: -1.1, growP: leafP, sway, cellPx, cols, rows, shimmerTick
    });

    if (bloomP <= 0.02) return;

    const baseX = fx - R * 0.04;
    const baseY = fy + R * 0.48;
    const spatheH = R * 1.42 * (0.26 + 0.74 * bloomP);
    const spatheW = R * 0.72 * (0.30 + 0.70 * bloomP);
    const tilt = -0.14 + sway * 0.85;
    const cosA = Math.cos(tilt);
    const sinA = Math.sin(tilt);

    forEachCellInBox(fx, fy - R * 0.15, R * 1.15, R * 1.35, cellPx, cols, rows, (gx, gy, px, py) => {
      const rx = px - baseX;
      const ry = py - baseY;
      // Rotate so +u goes upward along the funnel
      const lx = rx * cosA + ry * sinA;
      const ly = -rx * sinA + ry * cosA;
      const u = -ly / spatheH; // 0 at base -> 1 at soaring pointed tip
      if (u < -0.02 || u > 1.02) return;

      const { waveHit, tw } = applyWaveOrCursor(px, py, fx, fy, R, wave, cursorX, cursorY, elapsed, gx, gy);
      const h = cellHash(gx, gy);
      const b = bayer(gx, gy);

      // Asymmetrical S-sweep centerline (flares left-to-right and curls into pointed apex)
      const curveCenter =
        Math.sin(u * Math.PI * 1.15) * spatheW * 0.22 +
        Math.pow(u, 2.2) * spatheW * 0.42;

      // Central golden spadix column rising inside the funnel (visible u: 0.22 .. 0.76)
      const spadixGrow = easeOutCubic(clamp((bloomP - 0.15) / 0.85, 0, 1));
      const spadixTop = 0.22 + 0.56 * spadixGrow;
      const spadixX = Math.sin(u * Math.PI * 0.8) * spatheW * 0.08 + u * spatheW * 0.05;
      const spadixHalfW = R * 0.072 * (1 - u * 0.28);

      // Front overlapping lip wraps across the lower base (u < 0.34)
      const inSpadix = u >= 0.26 && u <= spadixTop && Math.abs(lx - spadixX) <= spadixHalfW;

      // Funnel width envelope: narrow chalice base, generous flared throat at u=0.58, sharp graceful tip at u=1
      const leftEdge = curveCenter - spatheW * (0.14 + 0.62 * Math.pow(Math.sin(clamp(u, 0, 1) * Math.PI), 0.65) * (1.1 - 0.45 * u));
      const rightEdge = curveCenter + spatheW * (0.16 + 0.50 * Math.pow(Math.sin(clamp(u, 0, 1) * Math.PI), 0.72) * (1.05 - 0.25 * u));

      // Front wrapping funnel lip (curves diagonally across the lower belly!)
      const frontLipY = 0.34 + 0.14 * Math.sin(((lx - leftEdge) / Math.max(1, rightEdge - leftEdge)) * Math.PI);
      const inFrontWrap = u <= frontLipY && lx >= leftEdge && lx <= rightEdge;

      if (inSpadix && !inFrontWrap) {
        if (waveHit && h > 0.5) {
          drawTileAt(ctx, atlas, gx, gy, "stemHi_solid");
        } else {
          drawTileAt(ctx, atlas, gx, gy, tw || h > 0.48 ? "core_1" : h > 0.22 ? "core_dot" : "core_solid");
        }
        return;
      }

      if (lx < leftEdge || lx > rightEdge) return;

      const tSpan = (lx - leftEdge) / Math.max(1, rightEdge - leftEdge); // 0 left .. 1 right
      const edgeDist = Math.min(tSpan, 1 - tSpan, u, 1 - u);

      // Crisp graphic silhouette outline
      if (edgeDist < 0.065) {
        if ((gx + gy) % 2 === 0 || edgeDist < 0.032) {
          drawTileAt(ctx, atlas, gx, gy, "ink_solid");
          return;
        }
      }

      if (waveHit && h > 0.58) {
        drawTileAt(ctx, atlas, gx, gy, "core_dot");
        return;
      }

      // Inner funnel throat shadow behind the spadix!
      const inThroat = !inFrontWrap && u > 0.26 && u < 0.68 && Math.abs(lx - spadixX) < spadixHalfW * 2.7;
      if (inThroat) {
        const throatDepth = 1 - Math.abs(lx - spadixX) / (spadixHalfW * 2.7);
        if (throatDepth > b * 0.95) {
          drawTileAt(ctx, atlas, gx, gy, (gx + gy) % 2 === 0 ? "ink_dot" : "p3_o");
        } else {
          drawTileAt(ctx, atlas, gx, gy, "p3_bar");
        }
        return;
      }

      // Diagonal fold crease where front wrap meets back spathe
      if (Math.abs(u - frontLipY) < 0.045) {
        drawTileAt(ctx, atlas, gx, gy, (gx + gy) % 2 === 0 ? "ink_solid" : "p1_o");
        return;
      }

      // Luminous cream/white spathe shading
      if (u < 0.14) {
        drawTileAt(ctx, atlas, gx, gy, h > 0.45 ? "p3_o" : "leaf_dot");
      } else if (tSpan > 0.62 || u > 0.72) {
        drawTileAt(ctx, atlas, gx, gy, tw || h > 0.5 ? "p2_o" : h > 0.2 ? "p2_dot" : "p2_solid");
      } else {
        drawTileAt(ctx, atlas, gx, gy, h > 0.5 ? "p1_c" : h > 0.22 ? "p1_o" : "p1_dot");
      }
    });
  }

  /* ------------------------------------------------------------------------
     04. MAGNOLIA — Broad cupped goblet petals, soft pink-to-cream, dark woody branch
     ------------------------------------------------------------------------ */
  function renderMagnolia(ctx, atlas, s) {
    const { fx, fy, R, stemBotX, stemBotY, elapsed, sway, shimmerTick, cellPx, cols, rows, cursorX, cursorY, wave } = s;
    const stemP = easeOutCubic(clamp((elapsed - 0.08) / 1.25, 0, 1));
    const bloomT = elapsed - 1.1;

    // Dark woody forked branch stem
    rasterizeCurvedStem(ctx, atlas, {
      x0: stemBotX - R * 0.12, y0: stemBotY, x1: fx, y1: fy + R * 0.32,
      bow: R * 0.14, halfW: R * 0.062, growP: stemP, cellPx, cols, rows, shimmerTick, woody: true
    });
    // Small secondary woody twig with an unopened magnolia bud
    const twigP = easeOutCubic(clamp((elapsed - 0.75) / 1.1, 0, 1));
    const branchY = lerp(stemBotY, fy + R * 0.32, 0.44);
    const branchX = lerp(stemBotX - R * 0.12, fx, 0.44) + Math.sin(0.44 * Math.PI) * R * 0.14;
    rasterizeCurvedStem(ctx, atlas, {
      x0: branchX, y0: branchY, x1: branchX + R * 0.62, y1: branchY - R * 0.36,
      bow: -R * 0.08, halfW: R * 0.038, growP: twigP, cellPx, cols, rows, shimmerTick, woody: true
    });

    if (bloomT < -0.1) return;

    const cupY = fy + R * 0.32;
    // Broad goblet-like magnolia tepals (back spreading chalice + inner upright bowl)
    const tepals = [
      { delta: -1.18, len: 1.02, wid: 0.56, delay: 0.08, layer: 0 },
      { delta:  1.18, len: 1.02, wid: 0.56, delay: 0.10, layer: 0 },
      { delta: -0.68, len: 1.12, wid: 0.62, delay: 0.02, layer: 1 },
      { delta:  0.68, len: 1.12, wid: 0.62, delay: 0.04, layer: 1 },
      { delta:  0.00, len: 1.18, wid: 0.64, delay: 0.00, layer: 1 },
      { delta: -0.36, len: 0.94, wid: 0.58, delay: 0.24, layer: 2 },
      { delta:  0.36, len: 0.94, wid: 0.58, delay: 0.26, layer: 2 },
      { delta:  0.02, len: 0.86, wid: 0.56, delay: 0.34, layer: 3 }
    ].map((t) => {
      const raw = clamp((bloomT - t.delay) / 2.1, 0, 1);
      const open = easeOutQuint(raw);
      const ang = -Math.PI / 2 + t.delta * (0.14 + 0.86 * open) + sway * 0.75;
      return {
        ...t,
        open,
        cosA: Math.cos(ang),
        sinA: Math.sin(ang),
        effLen: R * t.len * (0.24 + 0.76 * open),
        effWid: R * t.wid * (0.30 + 0.70 * easeOutCubic(raw))
      };
    });

    forEachCellInBox(fx, fy - R * 0.12, R * 1.25, R * 1.25, cellPx, cols, rows, (gx, gy, px, py) => {
      const dx = px - fx;
      const dy = py - cupY;
      const { waveHit, tw } = applyWaveOrCursor(px, py, fx, fy, R, wave, cursorX, cursorY, elapsed, gx, gy);
      const h = cellHash(gx, gy);
      const b = bayer(gx, gy);

      for (let i = tepals.length - 1; i >= 0; i--) {
        const p = tepals[i];
        if (p.open < 0.03) continue;
        const lx = dx * p.cosA + dy * p.sinA;
        const ly = -dx * p.sinA + dy * p.cosA;
        const u = lx / p.effLen;
        if (u < 0 || u > 1) continue;

        // Spoon-shaped cupped goblet petal (wide middle/upper, rounded apex)
        const halfW = p.effWid * 0.5 * Math.pow(Math.sin(u * Math.PI), 0.62) * (0.72 + 0.42 * u);
        if (halfW < 1) continue;
        const av = Math.abs(ly / halfW);
        if (av > 1.02) continue;

        if (av > 0.89 || u > 0.94) {
          if ((gx + gy) % 2 === 0 && h > 0.25) {
            drawTileAt(ctx, atlas, gx, gy, "ink_solid");
            return;
          }
        }
        if (waveHit && h > 0.58) {
          drawTileAt(ctx, atlas, gx, gy, "core_solid");
          return;
        }

        // Soft pink-to-cream radial gradient from goblet base (u=0) -> creamy tips (u=1)!
        if (u < 0.28) {
          if (u < 0.14 && b < 0.65) {
            drawTileAt(ctx, atlas, gx, gy, h > 0.5 ? "p3_x" : "p3_o");
          } else {
            drawTileAt(ctx, atlas, gx, gy, h > 0.48 ? "p3_o" : "p1_c");
          }
        } else if (u < 0.60) {
          drawTileAt(ctx, atlas, gx, gy, tw || h > 0.5 ? "p1_o" : h > 0.24 ? "p1_c" : "p1_dot");
        } else {
          drawTileAt(ctx, atlas, gx, gy, h > 0.52 ? "p2_o" : h > 0.22 ? "p2_dot" : "p2_solid");
        }
        return;
      }
    });
  }

  /* ------------------------------------------------------------------------
     05. PLUMERIA / FRANGIPANI — 5-petal pinwheel, golden core -> crisp white tips
     ------------------------------------------------------------------------ */
  function renderPlumeria(ctx, atlas, s) {
    const { fx, fy, R, stemBotX, stemBotY, elapsed, sway, shimmerTick, cellPx, cols, rows, cursorX, cursorY, wave } = s;
    const stemP = easeOutCubic(clamp((elapsed - 0.08) / 1.2, 0, 1));
    const leafP = easeOutBack(clamp((elapsed - 0.8) / 1.25, 0, 1));
    const bloomP = easeOutQuint(clamp((elapsed - 1.15) / 2.2, 0, 1));

    rasterizeCurvedStem(ctx, atlas, {
      x0: stemBotX, y0: stemBotY, x1: fx, y1: fy + R * 0.22,
      bow: R * 0.05, halfW: R * 0.058, growP: stemP, cellPx, cols, rows, shimmerTick
    });

    const aY = lerp(stemBotY, fy + R * 0.22, 0.34);
    const aX = lerp(stemBotX, fx, 0.34) + Math.sin(0.34 * Math.PI) * R * 0.05;
    rasterizeLeaf(ctx, atlas, {
      baseX: aX - R * 0.02, baseY: aY, side: -1, len: R * 0.96, maxW: R * 0.28,
      restAngle: Math.PI + 0.14, startAngle: Math.PI + 0.72, growP: leafP, sway, cellPx, cols, rows, shimmerTick
    });
    rasterizeLeaf(ctx, atlas, {
      baseX: aX + R * 0.02, baseY: aY + R * 0.04, side: 1, len: R * 0.92, maxW: R * 0.27,
      restAngle: -0.14, startAngle: -0.72, growP: clamp(leafP - 0.1, 0, 1.1), sway, cellPx, cols, rows, shimmerTick
    });

    if (bloomP <= 0.02) return;

    // 5 pinwheel petals that unfurl with a subtle clockwise spin!
    const spin = (1 - bloomP) * 0.75 + sway * 0.8;
    const petals = [];
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / 5 + spin;
      petals.push({
        i,
        cosA: Math.cos(a),
        sinA: Math.sin(a),
        len: R * 1.06 * (0.24 + 0.76 * bloomP),
        wid: R * 0.56 * (0.30 + 0.70 * bloomP)
      });
    }

    const reach = R * 1.18;
    forEachCellInBox(fx, fy, reach, reach, cellPx, cols, rows, (gx, gy, px, py) => {
      const dx = px - fx;
      const dy = py - fy;
      const { dist, waveHit, tw } = applyWaveOrCursor(px, py, fx, fy, R, wave, cursorX, cursorY, elapsed, gx, gy);
      if (dist > reach) return;
      const h = cellHash(gx, gy);
      const b = bayer(gx, gy);

      // Pinwheel eye center
      if (dist < R * 0.13 * bloomP) {
        drawTileAt(ctx, atlas, gx, gy, h > 0.5 ? "coreAlt_x" : "core_1");
        return;
      }

      // Check 5 petals — true cyclic pinwheel overlap!
      // Each petal's trailing half (v < 0) tucks underneath its clockwise neighbor.
      let chosen = null;
      let bestScore = -999;

      for (let i = 0; i < 5; i++) {
        const p = petals[i];
        const lx = dx * p.cosA + dy * p.sinA;
        const ly = -dx * p.sinA + dy * p.cosA;
        const u = lx / p.len;
        if (u < 0.02 || u > 1.02) continue;

        // Asymmetric pinwheel teardrop curve (swept slightly to one side)
        const sweep = Math.sin(u * Math.PI) * p.wid * 0.14;
        const halfW = p.wid * 0.5 * Math.pow(Math.sin(clamp(u, 0, 1) * Math.PI), 0.58) * (0.65 + 0.48 * u);
        const vNorm = (ly - sweep) / Math.max(1, halfW);
        if (Math.abs(vNorm) > 1.02) continue;

        // Leading edge (vNorm > 0) sits ON TOP of trailing edge (vNorm < 0) -> authentic pinwheel!
        const zScore = vNorm + u * 0.15;
        if (zScore > bestScore) {
          bestScore = zScore;
          chosen = { u, vNorm };
        }
      }

      if (!chosen) return;

      const { u, vNorm } = chosen;
      const av = Math.abs(vNorm);

      // Subtle curled edge outline (stronger on the leading rolled edge vNorm > 0.82)
      if ((vNorm > 0.84 || av > 0.92 || u > 0.95) && ((gx + gy) % 2 === 0 || vNorm > 0.90)) {
        drawTileAt(ctx, atlas, gx, gy, "ink_solid");
        return;
      }
      if (waveHit && h > 0.6) {
        drawTileAt(ctx, atlas, gx, gy, "core_solid");
        return;
      }

      // Golden-yellow warm core radiating cleanly into crisp white tips!
      const glow = u + (vNorm < 0 ? 0.08 : -0.04);
      if (glow < 0.26) {
        drawTileAt(ctx, atlas, gx, gy, h > 0.5 ? "core_1" : "core_solid");
      } else if (glow < 0.50) {
        const mix = (glow - 0.26) / 0.24;
        if (mix < b) {
          drawTileAt(ctx, atlas, gx, gy, tw ? "p3_plus" : h > 0.45 ? "p3_x" : "p3_o");
        } else {
          drawTileAt(ctx, atlas, gx, gy, "p1_o");
        }
      } else {
        drawTileAt(ctx, atlas, gx, gy, tw || h > 0.56 ? "p1_dot" : h > 0.24 ? "p1_o" : "p2_c");
      }
    });
  }

  /* ------------------------------------------------------------------------
     06. DELPHINIUM — Tall vertical spire stacked with ruffled violet-blue florets
     ------------------------------------------------------------------------ */
  function renderDelphinium(ctx, atlas, s) {
    const { fx, fy, R, stemBotX, stemBotY, elapsed, sway, shimmerTick, cellPx, cols, rows, cursorX, cursorY, wave } = s;
    const stemP = easeOutCubic(clamp((elapsed - 0.05) / 1.35, 0, 1));
    const leafP = easeOutBack(clamp((elapsed - 0.7) / 1.2, 0, 1));
    const bloomT = elapsed - 0.95;

    const spireTopY = fy - R * 0.92;
    const spireBotY = fy + R * 0.58;

    rasterizeCurvedStem(ctx, atlas, {
      x0: stemBotX, y0: stemBotY, x1: fx, y1: spireTopY + R * 0.08,
      bow: R * 0.04, halfW: R * 0.048, growP: stemP, cellPx, cols, rows, shimmerTick
    });

    // Basal foliage near bottom of spire
    const bY = lerp(stemBotY, spireBotY, 0.35);
    const bX = lerp(stemBotX, fx, 0.35);
    rasterizeLeaf(ctx, atlas, {
      baseX: bX - R * 0.02, baseY: bY, side: -1, len: R * 0.78, maxW: R * 0.25,
      restAngle: Math.PI + 0.28, startAngle: Math.PI + 0.75, growP: leafP, sway, cellPx, cols, rows, shimmerTick
    });
    rasterizeLeaf(ctx, atlas, {
      baseX: bX + R * 0.02, baseY: bY + R * 0.05, side: 1, len: R * 0.76, maxW: R * 0.24,
      restAngle: -0.28, startAngle: -0.75, growP: clamp(leafP - 0.1, 0, 1.1), sway, cellPx, cols, rows, shimmerTick
    });

    if (bloomT < -0.1) return;

    // Build 13 staggered florets stacked up the tall vertical spire (bottom blooms first!)
    const florets = [];
    const total = 13;
    for (let i = 0; i < total; i++) {
      const tH = i / (total - 1); // 0 bottom -> 1 top apex
      const delay = tH * 1.15;
      const open = easeOutBack(clamp((bloomT - delay) / 1.35, 0, 1));
      const y = lerp(spireBotY, spireTopY, tH);
      // Tapered architectural spire width (fuller at base, delicate buds at top)
      const sideSpread = R * (0.24 * (1 - tH * 0.78));
      const sideSign = i % 2 === 0 ? -1 : 1;
      const swayShift = sway * R * (0.4 + tH * 0.7);
      const x = fx + sideSign * sideSpread * (i % 3 === 0 ? 0.35 : 1.0) + swayShift;
      const rad = R * (0.28 * (1 - tH * 0.56)) * clamp(open, 0, 1.06);
      florets.push({ i, tH, x, y, rad, open, phase: i * 1.25 });
    }

    forEachCellInBox(fx, (spireTopY + spireBotY) * 0.5, R * 0.72, R * 1.08, cellPx, cols, rows, (gx, gy, px, py) => {
      const { waveHit, tw } = applyWaveOrCursor(px, py, fx, fy, R, wave, cursorX, cursorY, elapsed, gx, gy);
      const h = cellHash(gx, gy);

      // Evaluate top-to-bottom or alternating overlap
      for (let i = florets.length - 1; i >= 0; i--) {
        const f = florets[i];
        if (f.open < 0.04 || f.rad < 2) continue;
        const dx = px - f.x;
        const dy = py - f.y;
        const d = Math.hypot(dx, dy);
        if (d > f.rad * 1.15) continue;

        const ang = Math.atan2(dy, dx);
        // 5-lobed ruffled delphinium floret silhouette
        const rShape = f.rad * (0.78 + 0.24 * Math.cos(5 * ang + f.phase));
        if (d > rShape) continue;

        const norm = d / Math.max(1, rShape);
        // Crisp tiny white eye ("bee") at the center of open florets!
        if (norm < 0.27 && f.tH < 0.88) {
          drawTileAt(ctx, atlas, gx, gy, h > 0.5 ? "core_dot" : "core_solid");
          return;
        }
        if (waveHit && h > 0.55) {
          drawTileAt(ctx, atlas, gx, gy, "core_solid");
          return;
        }
        if (norm > 0.85 && (gx + gy) % 2 === 0 && h > 0.4) {
          drawTileAt(ctx, atlas, gx, gy, "p3_x");
          return;
        }

        // Deep violet inner collar -> periwinkle ruffled lobes
        if (norm < 0.52) {
          drawTileAt(ctx, atlas, gx, gy, tw || h > 0.45 ? "p3_x" : "p3_o");
        } else if (f.tH > 0.75) {
          drawTileAt(ctx, atlas, gx, gy, h > 0.45 ? "p1_c" : "p2_o");
        } else {
          drawTileAt(ctx, atlas, gx, gy, tw || h > 0.52 ? "p1_o" : h > 0.24 ? "p1_c" : "p2_c");
        }
        return;
      }
    });
  }

  /* ------------------------------------------------------------------------
     07. BIRD OF PARADISE (STRELITZIA) — Angular orange fan, cobalt tongue, boat bract
     ------------------------------------------------------------------------ */
  function renderStrelitzia(ctx, atlas, s) {
    const { fx, fy, R, stemBotX, stemBotY, elapsed, sway, shimmerTick, cellPx, cols, rows, cursorX, cursorY, wave } = s;
    const stemP = easeOutCubic(clamp((elapsed - 0.08) / 1.2, 0, 1));
    const bractP = easeOutCubic(clamp((elapsed - 0.9) / 1.15, 0, 1));
    const fanP = easeOutQuint(clamp((elapsed - 1.35) / 2.0, 0, 1));
    const tongueP = easeOutBack(clamp((elapsed - 1.65) / 1.7, 0, 1));

    const pivotX = fx - R * 0.26;
    const pivotY = fy + R * 0.22;

    // Architectural sturdy upright stalk
    rasterizeCurvedStem(ctx, atlas, {
      x0: stemBotX - R * 0.14, y0: stemBotY, x1: pivotX, y1: pivotY,
      bow: -R * 0.04, halfW: R * 0.062, growP: stemP, cellPx, cols, rows, shimmerTick
    });

    // Broad banana-like basal leaf sweeping left
    const leafP = easeOutBack(clamp((elapsed - 0.75) / 1.25, 0, 1));
    const lY = lerp(stemBotY, pivotY, 0.26);
    const lX = lerp(stemBotX - R * 0.14, pivotX, 0.26);
    rasterizeLeaf(ctx, atlas, {
      baseX: lX - R * 0.03, baseY: lY, side: -1, len: R * 1.12, maxW: R * 0.26,
      restAngle: Math.PI + 0.56, startAngle: Math.PI + 1.0, growP: leafP, sway, cellPx, cols, rows, shimmerTick, upright: true
    });

    if (bractP <= 0.02) return;

    // 4 sharp angular orange/amber fan petals rising upright like crane plumage
    const fanSpecs = [
      { ang: -Math.PI / 2 - 0.24, len: 1.08, wid: 0.25, offX: 0.14, delay: 0.0 },
      { ang: -Math.PI / 2 + 0.02, len: 1.16, wid: 0.27, offX: 0.24, delay: 0.08 },
      { ang: -Math.PI / 2 + 0.28, len: 1.02, wid: 0.24, offX: 0.34, delay: 0.16 },
      { ang: -Math.PI / 2 + 0.52, len: 0.86, wid: 0.21, offX: 0.44, delay: 0.24 }
    ].map((f) => {
      const p = easeOutQuint(clamp((fanP - f.delay) / (1 - f.delay), 0, 1));
      // Emerges up out of the boat bract!
      const a = lerp(-0.18, f.ang, p) + sway * 0.75;
      return {
        ...f,
        p,
        ox: pivotX + R * f.offX,
        oy: pivotY - R * 0.04,
        cosA: Math.cos(a),
        sinA: Math.sin(a),
        effLen: R * f.len * (0.18 + 0.82 * p),
        effWid: R * f.wid * (0.4 + 0.6 * p)
      };
    });

    // Boat-shaped horizontal green-red bract pointing forward-right
    const bractAng = -0.15 + sway * 0.4;
    const bCos = Math.cos(bractAng);
    const bSin = Math.sin(bractAng);
    const bractLen = R * 1.24 * bractP;
    const bractH = R * 0.26 * bractP;

    // Vivid cobalt-blue arrow tongue thrusting forward-upward
    const tongueAng = -0.52 + sway * 0.65;
    const tCos = Math.cos(tongueAng);
    const tSin = Math.sin(tongueAng);
    const tOx = pivotX + R * 0.44;
    const tOy = pivotY - R * 0.08;
    const tLen = R * 0.86 * clamp(tongueP, 0, 1.05);
    const tWid = R * 0.22 * clamp(tongueP, 0, 1.05);

    forEachCellInBox(fx + R * 0.15, fy - R * 0.18, R * 1.32, R * 1.25, cellPx, cols, rows, (gx, gy, px, py) => {
      const { waveHit, tw } = applyWaveOrCursor(px, py, fx, fy, R, wave, cursorX, cursorY, elapsed, gx, gy);
      const h = cellHash(gx, gy);

      // 1) Boat-shaped bract (foreground cradle!)
      const brx = px - (pivotX - R * 0.08);
      const bry = py - pivotY;
      const blx = brx * bCos + bry * bSin;
      const bly = -brx * bSin + bry * bCos;
      const bu = blx / Math.max(1, bractLen);
      if (bu >= 0 && bu <= 1) {
        // Flat upper slit, deep curved boat belly underneath
        const topY = -bractH * 0.16 * Math.sin(bu * Math.PI);
        const botY = bractH * 1.02 * Math.pow(Math.sin(bu * Math.PI), 0.62) * (1.15 - 0.55 * bu);
        if (bly >= topY && bly <= botY) {
          const vRatio = (bly - topY) / Math.max(1, botY - topY);
          if (vRatio < 0.26) {
            // Crimson-red upper lip of the boat bract!
            drawTileAt(ctx, atlas, gx, gy, h > 0.45 ? "bract_x" : "bract_solid");
          } else if (vRatio > 0.82 && (gx + gy) % 2 === 0) {
            drawTileAt(ctx, atlas, gx, gy, "ink_solid");
          } else {
            drawTileAt(ctx, atlas, gx, gy, h > 0.5 ? "leaf_d" : "leaf_i");
          }
          return;
        }
      }

      // 2) Vivid cobalt-blue arrow tongue
      if (tongueP > 0.04) {
        const trx = px - tOx;
        const try_ = py - tOy;
        const tlx = trx * tCos + try_ * tSin;
        const tly = -trx * tSin + try_ * tCos;
        const tu = tlx / Math.max(1, tLen);
        if (tu >= 0 && tu <= 1) {
          const halfW = tWid * 0.5 * (1 - tu) * (0.5 + 0.8 * Math.min(1, tu * 3));
          if (Math.abs(tly) <= halfW) {
            if (Math.abs(tly) > halfW * 0.78 && (gx + gy) % 2 === 0) {
              drawTileAt(ctx, atlas, gx, gy, "coreAlt_solid");
            } else {
              drawTileAt(ctx, atlas, gx, gy, tw || h > 0.5 ? "p3_1" : h > 0.2 ? "p3_x" : "p3_solid");
            }
            return;
          }
        }
      }

      // 3) Sharp angular orange/amber fan petals (`x`, `1`)
      for (let i = fanSpecs.length - 1; i >= 0; i--) {
        const f = fanSpecs[i];
        if (f.p < 0.04) continue;
        const rx = px - f.ox;
        const ry = py - f.oy;
        const lx = rx * f.cosA + ry * f.sinA;
        const ly = -rx * f.sinA + ry * f.cosA;
        const u = lx / f.effLen;
        if (u < 0 || u > 1) continue;

        // Sharp lance/spear architectural profile
        const halfW = f.effWid * 0.5 * Math.sin(u * Math.PI) * (1.25 - 0.7 * u);
        const av = Math.abs(ly / Math.max(1, halfW));
        if (av > 1.02) continue;

        if (av > 0.82 && (gx + gy) % 2 === 0) {
          drawTileAt(ctx, atlas, gx, gy, "ink_solid");
        } else if (waveHit && h > 0.55) {
          drawTileAt(ctx, atlas, gx, gy, "p3_1");
        } else if (u > 0.62) {
          drawTileAt(ctx, atlas, gx, gy, tw || h > 0.45 ? "p2_c" : "p2_o");
        } else {
          drawTileAt(ctx, atlas, gx, gy, tw || h > 0.5 ? "p1_x" : h > 0.22 ? "p3_1" : "p1_solid");
        }
        return;
      }
    });
  }

  /* ------------------------------------------------------------------------
     08. WATER HYACINTH — Upright lavender-lilac 6-petaled spike + peacock-eye diamond
     ------------------------------------------------------------------------ */
  function renderHyacinth(ctx, atlas, s) {
    const { fx, fy, R, stemBotX, stemBotY, elapsed, sway, shimmerTick, cellPx, cols, rows, cursorX, cursorY, wave } = s;
    const stemP = easeOutCubic(clamp((elapsed - 0.06) / 1.2, 0, 1));
    const leafP = easeOutBack(clamp((elapsed - 0.72) / 1.25, 0, 1));
    const bloomT = elapsed - 1.05;

    const topY = fy - R * 0.62;
    rasterizeCurvedStem(ctx, atlas, {
      x0: stemBotX, y0: stemBotY, x1: fx, y1: topY + R * 0.2,
      bow: R * 0.04, halfW: R * 0.056, growP: stemP, cellPx, cols, rows, shimmerTick
    });

    // Glossy rounded aquatic float leaves at the base
    const lY = lerp(stemBotY, fy + R * 0.48, 0.30);
    const lX = lerp(stemBotX, fx, 0.30);
    rasterizeLeaf(ctx, atlas, {
      baseX: lX - R * 0.03, baseY: lY, side: -1, len: R * 0.92, maxW: R * 0.36,
      restAngle: Math.PI + 0.20, startAngle: Math.PI + 0.75, growP: leafP, sway, cellPx, cols, rows, shimmerTick
    });
    rasterizeLeaf(ctx, atlas, {
      baseX: lX + R * 0.03, baseY: lY + R * 0.04, side: 1, len: R * 0.88, maxW: R * 0.35,
      restAngle: -0.22, startAngle: -0.75, growP: clamp(leafP - 0.1, 0, 1.1), sway, cellPx, cols, rows, shimmerTick
    });

    if (bloomT < -0.1) return;

    // 5 lush 6-petaled lilac blossoms arranged up an elegant spike, each with peacock-eye!
    const blossoms = [
      { ox: -0.34, oy:  0.26, sc: 0.78, delay: 0.00 },
      { ox:  0.34, oy:  0.22, sc: 0.80, delay: 0.12 },
      { ox: -0.26, oy: -0.22, sc: 0.74, delay: 0.24 },
      { ox:  0.26, oy: -0.26, sc: 0.74, delay: 0.34 },
      { ox:  0.00, oy: -0.62, sc: 0.72, delay: 0.46 }
    ].map((b) => {
      const open = easeOutQuint(clamp((bloomT - b.delay) / 1.7, 0, 1));
      return {
        cx: fx + R * b.ox + sway * R * (0.45 - b.oy * 0.5),
        cy: fy + R * b.oy,
        r: R * 0.56 * b.sc * (0.2 + 0.8 * open),
        open
      };
    });

    forEachCellInBox(fx, fy - R * 0.15, R * 1.15, R * 1.25, cellPx, cols, rows, (gx, gy, px, py) => {
      const { waveHit, tw } = applyWaveOrCursor(px, py, fx, fy, R, wave, cursorX, cursorY, elapsed, gx, gy);
      const h = cellHash(gx, gy);

      for (let i = blossoms.length - 1; i >= 0; i--) {
        const bl = blossoms[i];
        if (bl.open < 0.04) continue;
        const dx = px - bl.cx;
        const dy = py - bl.cy;
        const dist = Math.hypot(dx, dy);
        if (dist > bl.r * 1.08) continue;

        const ang = Math.atan2(dy, dx);
        // 6-petaled orchid/hyacinth rosette; upper petal (around -PI/2) is slightly taller!
        const upperBoost = Math.exp(-Math.pow(ang + Math.PI / 2, 2) * 3.5) * 0.26;
        const lobe = 0.74 + 0.28 * Math.cos(6 * (ang + Math.PI / 2)) + upperBoost;
        const rEdge = bl.r * lobe;
        if (dist > rEdge) continue;

        // Signature Peacock-Eye Motif on the upper petal (deep violet halo + bright yellow diamond core)!
        const eyeX = bl.cx;
        const eyeY = bl.cy - bl.r * 0.52;
        const edx = (px - eyeX) / (bl.r * 0.26);
        const edy = (py - eyeY) / (bl.r * 0.32);
        const manhattan = Math.abs(edx) + Math.abs(edy); // crisp diamond shape!
        const euclid = Math.hypot(edx, edy);

        if (manhattan < 0.44) {
          drawTileAt(ctx, atlas, gx, gy, h > 0.55 ? "core_1" : "core_solid");
          return;
        }
        if (euclid < 0.92) {
          drawTileAt(ctx, atlas, gx, gy, euclid < 0.68 ? "p3_at" : "p3_x");
          return;
        }

        if (waveHit && h > 0.55) {
          drawTileAt(ctx, atlas, gx, gy, "core_solid");
          return;
        }
        if (dist < bl.r * 0.16) {
          drawTileAt(ctx, atlas, gx, gy, "p3_o");
          return;
        }
        if (dist / rEdge > 0.86 && (gx + gy) % 2 === 0 && h > 0.35) {
          drawTileAt(ctx, atlas, gx, gy, "p2_dot");
          return;
        }

        drawTileAt(ctx, atlas, gx, gy, tw || h > 0.5 ? "p1_o" : h > 0.24 ? "p1_c" : "p2_o");
        return;
      }
    });
  }

  /* ------------------------------------------------------------------------
     09. HIBISCUS — Wide ruffled 5-petal tropical bloom, crimson veins + golden stamen
     ------------------------------------------------------------------------ */
  function renderHibiscus(ctx, atlas, s) {
    const { fx, fy, R, stemBotX, stemBotY, elapsed, sway, shimmerTick, cellPx, cols, rows, cursorX, cursorY, wave } = s;
    const stemP = easeOutCubic(clamp((elapsed - 0.08) / 1.2, 0, 1));
    const leafP = easeOutBack(clamp((elapsed - 0.8) / 1.25, 0, 1));
    const bloomP = easeOutQuint(clamp((elapsed - 1.15) / 2.25, 0, 1));
    const stamenP = easeOutBack(clamp((elapsed - 1.95) / 1.4, 0, 1));

    rasterizeCurvedStem(ctx, atlas, {
      x0: stemBotX, y0: stemBotY, x1: fx, y1: fy + R * 0.24,
      bow: R * 0.06, halfW: R * 0.056, growP: stemP, cellPx, cols, rows, shimmerTick
    });

    const aY = lerp(stemBotY, fy + R * 0.24, 0.34);
    const aX = lerp(stemBotX, fx, 0.34) + Math.sin(0.34 * Math.PI) * R * 0.06;
    rasterizeLeaf(ctx, atlas, {
      baseX: aX - R * 0.03, baseY: aY, side: -1, len: R * 0.94, maxW: R * 0.32,
      restAngle: Math.PI + 0.18, startAngle: Math.PI + 0.74, growP: leafP, sway, cellPx, cols, rows, shimmerTick
    });
    rasterizeLeaf(ctx, atlas, {
      baseX: aX + R * 0.03, baseY: aY + R * 0.02, side: 1, len: R * 0.90, maxW: R * 0.30,
      restAngle: -0.18, startAngle: -0.74, growP: clamp(leafP - 0.1, 0, 1.1), sway, cellPx, cols, rows, shimmerTick
    });

    if (bloomP <= 0.02) return;

    const petals = [];
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / 5 + sway * 0.8;
      petals.push({
        i,
        cosA: Math.cos(a),
        sinA: Math.sin(a),
        len: R * 1.14 * (0.22 + 0.78 * bloomP),
        wid: R * 0.96 * (0.26 + 0.74 * bloomP)
      });
    }

    // Prominent extended tropical stamen column arching upper-right!
    const stAng = -0.62 + sway * 1.1;
    const stLen = R * 0.88 * clamp(stamenP, 0, 1.04);
    const stTipX = fx + Math.cos(stAng) * stLen;
    const stTipY = fy + Math.sin(stAng) * stLen;

    const reach = R * 1.28;
    forEachCellInBox(fx, fy, reach, reach, cellPx, cols, rows, (gx, gy, px, py) => {
      const dx = px - fx;
      const dy = py - fy;
      const { dist, waveHit, tw } = applyWaveOrCursor(px, py, fx, fy, R, wave, cursorX, cursorY, elapsed, gx, gy);
      if (dist > reach) return;
      const h = cellHash(gx, gy);
      const b = bayer(gx, gy);

      // 1) Prominent extended stamen column + golden pollen cluster at tip (foreground!)
      if (stamenP > 0.05) {
        const sCos = Math.cos(stAng);
        const sSin = Math.sin(stAng);
        const slx = dx * sCos + dy * sSin;
        const sly = -dx * sSin + dy * sCos;
        const archY = Math.sin(clamp(slx / Math.max(1, stLen), 0, 1) * Math.PI) * (-R * 0.08);
        if (slx >= 0 && slx <= stLen && Math.abs(sly - archY) <= R * 0.048) {
          drawTileAt(ctx, atlas, gx, gy, slx > stLen * 0.65 ? "core_1" : "p3_1");
          return;
        }
        // Golden pollen dots halo around the upper third & tip of the stamen
        const dTip = Math.hypot(px - stTipX, py - stTipY);
        if (dTip < R * 0.18 && (h > 0.32 || dTip < R * 0.08)) {
          drawTileAt(ctx, atlas, gx, gy, h > 0.52 ? "core_dot" : "core_solid");
          return;
        }
      }

      // 2) Wide ruffled 5-petal tropical bloom
      let hit = null;
      for (let i = 4; i >= 0; i--) {
        const p = petals[i];
        const lx = dx * p.cosA + dy * p.sinA;
        const ly = -dx * p.sinA + dy * p.cosA;
        const u = lx / p.len;
        if (u < 0.02 || u > 1.04) continue;

        // Generous wide fan petal with crepe-like ruffled outer margin
        const ruffle = 1 + 0.09 * Math.sin(ly / (R * 0.08) + i * 1.7) * Math.pow(u, 1.5);
        const halfW = p.wid * 0.5 * Math.pow(Math.sin(clamp(u, 0, 1) * Math.PI * 0.92), 0.55) * (0.45 + 0.68 * u) * ruffle;
        const vNorm = ly / Math.max(1, halfW);
        const av = Math.abs(vNorm);
        const tipCap = u > 0.75 ? Math.pow((u - 0.75) / 0.28, 2) + av * av * 0.65 : av;
        if (av > 1.02 || tipCap > 1.05) continue;

        hit = { u, vNorm, av };
        break;
      }

      if (!hit) return;
      const { u, vNorm, av } = hit;

      if (waveHit && h > 0.58) {
        drawTileAt(ctx, atlas, gx, gy, "core_solid");
        return;
      }

      // Deep crimson-magenta center throat + radiating petal veins!
      const veinWave = Math.abs(Math.sin(vNorm * Math.PI * 3.5));
      const isVein = u < 0.66 && veinWave < 0.22 && u > 0.16;
      if (u < 0.28) {
        drawTileAt(ctx, atlas, gx, gy, u < 0.15 ? "coreAlt_solid" : h > 0.45 ? "p3_at" : "p3_x");
      } else if (isVein && (1 - u) > b * 0.65) {
        drawTileAt(ctx, atlas, gx, gy, h > 0.5 ? "p3_plus" : "p3_x");
      } else if (u > 0.76 || av > 0.80) {
        drawTileAt(ctx, atlas, gx, gy, tw || h > 0.52 ? "p2_o" : h > 0.24 ? "p2_c" : "p2_dot");
      } else {
        drawTileAt(ctx, atlas, gx, gy, tw || h > 0.52 ? "p1_o" : h > 0.22 ? "p1_c" : "p1_dot");
      }
    });
  }

  /* ==========================================================================
     FLORA-10 .. FLORA-19 — SHARED HELPERS + 10 MORE SPECIES
     ========================================================================== */
  const PETAL_SHAPES = {
    pointed: (u) => Math.pow(Math.sin(u * Math.PI), 0.62),
    round: (u) => Math.sqrt(Math.max(0, u * (1 - u * u * u * u))) / 0.731,
    strap: (u) => Math.pow(Math.sin(u * Math.PI), 0.28)
  };

  function makePetals(count, len, wid, rot, shape) {
    const out = [];
    for (let i = 0; i < count; i++) {
      const a = rot + (i * Math.PI * 2) / count;
      out.push({ i, a, c: Math.cos(a), s: Math.sin(a), len, wid, shape });
    }
    return out;
  }

  // Later petals in the list sit on top of earlier ones
  function hitPetals(dx, dy, petals) {
    let hit = null;
    for (const p of petals) {
      const u = (dx * p.c + dy * p.s) / p.len;
      if (u < 0.02 || u > 1) continue;
      const halfW = p.wid * 0.5 * p.shape(u);
      if (halfW < 0.5) continue;
      const v = (-dx * p.s + dy * p.c) / halfW;
      if (Math.abs(v) <= 1) hit = { u, v, p };
    }
    return hit;
  }

  const bloomProgress = (elapsed) => easeOutQuint(clamp((elapsed - 1.15) / 2.2, 0, 1));
  const petalEdge = (gx, gy, u, v) => {
    const av = Math.abs(v);
    return (av > 0.86 || u > 0.95) && ((gx + gy) % 2 === 0 || av > 0.93);
  };
  // Angular distance from `ang` to the nearest of `n` evenly spaced spokes
  const spokeDist = (ang, n) => {
    const step = (Math.PI * 2) / n;
    const k = ang / step;
    return Math.abs(k - Math.round(k)) * step;
  };

  function drawStemAndLeaves(ctx, atlas, s, o) {
    const { fx, fy, R, stemBotX, stemBotY, elapsed, sway, shimmerTick, cellPx, cols, rows } = s;
    const stemP = easeOutCubic(clamp((elapsed - 0.08) / 1.2, 0, 1));
    const leafP = easeOutBack(clamp((elapsed - 0.8) / 1.25, 0, 1));
    const topY = fy + R * (o.top ?? 0.25);
    const bow = R * (o.bow ?? 0.05);
    rasterizeCurvedStem(ctx, atlas, {
      x0: stemBotX, y0: stemBotY, x1: fx, y1: topY,
      bow, halfW: R * (o.halfW ?? 0.055), growP: stemP, cellPx, cols, rows, shimmerTick, woody: o.woody
    });
    const at = o.leafAt ?? 0.34;
    const aY = lerp(stemBotY, topY, at);
    const aX = lerp(stemBotX, fx, at) + Math.sin(at * Math.PI) * bow;
    const len = R * (o.leafLen ?? 0.9);
    const w = R * (o.leafW ?? 0.26);
    const tilt = o.leafTilt ?? 0.14;
    rasterizeLeaf(ctx, atlas, {
      baseX: aX - R * 0.02, baseY: aY, side: -1, len, maxW: w,
      restAngle: Math.PI + tilt, startAngle: Math.PI + 0.72, growP: leafP, sway,
      cellPx, cols, rows, shimmerTick, narrow: o.narrow, upright: o.upright
    });
    rasterizeLeaf(ctx, atlas, {
      baseX: aX + R * 0.02, baseY: aY + R * 0.04, side: 1, len: len * 0.95, maxW: w * 0.96,
      restAngle: -tilt, startAngle: -0.72, growP: clamp(leafP - 0.1, 0, 1.1), sway,
      cellPx, cols, rows, shimmerTick, narrow: o.narrow, upright: o.upright
    });
  }

  /* ------------------------------------------------------------------------
     10. AMANCAES — six golden tepals around a fringed cup with green veins
     ------------------------------------------------------------------------ */
  function renderAmancaes(ctx, atlas, s) {
    const { fx, fy, R, elapsed, sway, cellPx, cols, rows, cursorX, cursorY, wave } = s;
    drawStemAndLeaves(ctx, atlas, s, { top: 0.3, halfW: 0.05, leafLen: 1.15, leafW: 0.17, leafTilt: 0.35, narrow: true, upright: true });
    const bloomP = bloomProgress(elapsed);
    if (bloomP <= 0.02) return;
    const spin = (1 - bloomP) * 0.5 + sway * 0.6;
    const tepals = makePetals(6, R * 1.08 * (0.3 + 0.7 * bloomP), R * 0.34 * (0.4 + 0.6 * bloomP), -Math.PI / 3 + spin, PETAL_SHAPES.pointed);
    const rc = R * 0.62 * (0.35 + 0.65 * bloomP);
    const reach = R * 1.12;
    forEachCellInBox(fx, fy, reach, reach, cellPx, cols, rows, (gx, gy, px, py) => {
      const dx = px - fx;
      const dy = py - fy;
      const { dist, waveHit, tw } = applyWaveOrCursor(px, py, fx, fy, R, wave, cursorX, cursorY, elapsed, gx, gy);
      if (dist > reach) return;
      const h = cellHash(gx, gy);
      const ang = Math.atan2(dy, dx) - spin;
      // Fringed central cup (corona)
      if (dist < rc * (0.93 + 0.07 * Math.cos(ang * 22))) {
        const n = dist / rc;
        if (waveHit && h > 0.6) return drawTileAt(ctx, atlas, gx, gy, "core_solid");
        if (n < 0.15) return drawTileAt(ctx, atlas, gx, gy, h > 0.5 ? "coreAlt_x" : "coreAlt_solid");
        if (spokeDist(ang + Math.PI / 6, 6) < 0.07 && n > 0.2 && n < 0.68) return drawTileAt(ctx, atlas, gx, gy, n > 0.58 ? "core_dot" : "core_1");
        if (spokeDist(ang, 6) < 0.17 * (1 - n * 0.7) && n < 0.86) return drawTileAt(ctx, atlas, gx, gy, h > 0.5 ? "p3_1" : "p3_solid");
        if (n > 0.86) return drawTileAt(ctx, atlas, gx, gy, (gx + gy) % 2 === 0 ? "ink_solid" : "p3_x");
        return drawTileAt(ctx, atlas, gx, gy, tw || h > 0.7 ? "p2_o" : h > 0.3 ? "p2_solid" : "p1_c");
      }
      const hit = hitPetals(dx, dy, tepals);
      if (!hit) return;
      const { u, v } = hit;
      if (petalEdge(gx, gy, u, v)) return drawTileAt(ctx, atlas, gx, gy, "ink_solid");
      if (u < 0.5 && Math.abs(v) < 0.2) return drawTileAt(ctx, atlas, gx, gy, "p3_1");
      drawTileAt(ctx, atlas, gx, gy, Math.abs(v) > 0.55 && h > 0.4 ? "p2_c" : tw || h > 0.6 ? "p1_o" : "p1_solid");
    });
  }

  /* ------------------------------------------------------------------------
     11. BLUE WATER LILY — three tilted layers of pointed petals + golden crown
     ------------------------------------------------------------------------ */
  function renderWaterLily(ctx, atlas, s) {
    const { fx, fy, R, elapsed, sway, cellPx, cols, rows, cursorX, cursorY, wave } = s;
    drawStemAndLeaves(ctx, atlas, s, { top: 0.12, bow: 0.12, halfW: 0.05, leafLen: 0.85, leafW: 0.34, leafTilt: 0.05 });
    const bloomP = bloomProgress(elapsed);
    if (bloomP <= 0.02) return;
    const g = 0.3 + 0.7 * bloomP;
    const layers = [
      { petals: makePetals(10, R * 1.12 * g, R * 0.4, -Math.PI / 2 + 0.16 + sway * 0.3, PETAL_SHAPES.pointed), sq: 0.5, cy: fy + R * 0.08 },
      { petals: makePetals(9, R * 0.88 * g, R * 0.38, -Math.PI / 2 + 0.5 + sway * 0.4, PETAL_SHAPES.pointed), sq: 0.68, cy: fy - R * 0.02 },
      { petals: makePetals(7, R * 0.62 * g, R * 0.3, -Math.PI / 2 + sway * 0.5, PETAL_SHAPES.pointed).filter((p) => p.s < 0.35), sq: 0.95, cy: fy - R * 0.1 }
    ];
    const stX = fx + sway * R * 0.2;
    const stY = fy - R * 0.16;
    const stRx = R * 0.24 * g;
    const stRy = R * 0.12 * g;
    forEachCellInBox(fx, fy - R * 0.1, R * 1.16, R * 0.9, cellPx, cols, rows, (gx, gy, px, py) => {
      const { waveHit, tw } = applyWaveOrCursor(px, py, fx, fy, R, wave, cursorX, cursorY, elapsed, gx, gy);
      const h = cellHash(gx, gy);
      const ex = (px - stX) / stRx;
      const ey = (py - stY) / stRy;
      const e = ex * ex + ey * ey;
      if (e < 1) {
        if (waveHit && h > 0.5) return drawTileAt(ctx, atlas, gx, gy, "p2_solid");
        return drawTileAt(ctx, atlas, gx, gy, e > 0.7 ? "coreAlt_x" : h > 0.55 ? "core_1" : "core_at");
      }
      const front = hitPetals(px - fx, (py - layers[2].cy) / layers[2].sq, layers[2].petals);
      if (front) {
        const { u, v } = front;
        if (petalEdge(gx, gy, u, v)) return drawTileAt(ctx, atlas, gx, gy, "ink_solid");
        return drawTileAt(ctx, atlas, gx, gy, u < 0.3 ? "p1_c" : tw || h > 0.55 ? "p2_c" : "p2_solid");
      }
      for (let li = 1; li >= 0; li--) {
        const L = layers[li];
        const hit = hitPetals(px - fx, (py - L.cy) / L.sq, L.petals);
        if (!hit) continue;
        const { u, v } = hit;
        if (petalEdge(gx, gy, u, v)) return drawTileAt(ctx, atlas, gx, gy, "ink_solid");
        if (li === 0) return drawTileAt(ctx, atlas, gx, gy, u < 0.35 ? (h > 0.5 ? "p3_x" : "p3_solid") : tw || h > 0.6 ? "p1_c" : "p1_solid");
        return drawTileAt(ctx, atlas, gx, gy, u < 0.25 ? "p3_o" : u > 0.7 ? "p2_c" : tw || h > 0.55 ? "p1_o" : "p1_solid");
      }
    });
  }

  /* ------------------------------------------------------------------------
     12. BLUE ORCHID (VANDA) — spray of tessellated violet blooms, cream column, dark lip
     ------------------------------------------------------------------------ */
  const ORCHID_ANGLES = [-90, -18, -162, 52, 128].map((d) => (d * Math.PI) / 180);
  function renderOrchid(ctx, atlas, s) {
    const { fx, fy, R, elapsed, sway, shimmerTick, cellPx, cols, rows, cursorX, cursorY, wave } = s;
    drawStemAndLeaves(ctx, atlas, s, { top: 0.55, bow: 0.1, halfW: 0.045, leafLen: 1.0, leafW: 0.22, leafAt: 0.2, leafTilt: 0.3, narrow: true });
    const bloomT = elapsed - 1.05;
    if (bloomT < 0) return;
    // Back to front: the main bloom is evaluated first so it sits on top
    const blooms = [
      { x: fx, y: fy, r: R * 0.66, delay: 0.15 },
      { x: fx + R * 0.78 + sway * R * 0.3, y: fy - R * 0.72, r: R * 0.5, delay: 0 },
      { x: fx - R * 0.72 + sway * R * 0.2, y: fy + R * 0.48, r: R * 0.46, delay: 0.35 }
    ];
    const pedP = easeOutCubic(clamp(bloomT / 0.8, 0, 1));
    for (const b of blooms.slice(1)) {
      rasterizeCurvedStem(ctx, atlas, {
        x0: fx, y0: fy + R * 0.58, x1: b.x, y1: b.y + b.r * 0.1,
        bow: R * 0.08, halfW: R * 0.028, growP: pedP, cellPx, cols, rows, shimmerTick
      });
    }
    for (const b of blooms) {
      const open = easeOutBack(clamp((bloomT - b.delay) / 1.4, 0, 1));
      b.rr = b.r * clamp(open, 0, 1.05);
      b.petals = ORCHID_ANGLES.map((a, i) => ({
        i, a, c: Math.cos(a + sway * 0.3), s: Math.sin(a + sway * 0.3),
        len: b.rr, wid: b.rr * (i === 0 ? 0.56 : 0.66), shape: PETAL_SHAPES.round
      }));
    }
    forEachCellInBox(fx, fy - R * 0.1, R * 1.25, R * 1.25, cellPx, cols, rows, (gx, gy, px, py) => {
      const { waveHit, tw } = applyWaveOrCursor(px, py, fx, fy, R, wave, cursorX, cursorY, elapsed, gx, gy);
      const h = cellHash(gx, gy);
      for (const b of blooms) {
        if (b.rr < 2) continue;
        const dx = px - b.x;
        const dy = py - b.y;
        const d = Math.hypot(dx, dy);
        if (d > b.rr * 1.05) continue;
        if (d < b.rr * 0.13) return drawTileAt(ctx, atlas, gx, gy, h > 0.5 ? "core_dot" : "core_solid");
        const lx = dx / (b.rr * 0.16);
        const ly = (dy - b.rr * 0.24) / (b.rr * 0.22);
        if (lx * lx + ly * ly < 1) return drawTileAt(ctx, atlas, gx, gy, h > 0.5 ? "coreAlt_x" : "coreAlt_solid");
        const hit = hitPetals(dx, dy, b.petals);
        if (!hit) continue;
        const { u, v } = hit;
        if (petalEdge(gx, gy, u, v)) return drawTileAt(ctx, atlas, gx, gy, "ink_solid");
        if (waveHit && h > 0.6) return drawTileAt(ctx, atlas, gx, gy, "core_solid");
        if (u < 0.2) return drawTileAt(ctx, atlas, gx, gy, "p3_solid");
        // Tessellated net: pale spots inside a violet web
        if (cellHash(gx * 5 + 1, gy * 7 + 3) > 0.58) return drawTileAt(ctx, atlas, gx, gy, tw ? "p2_dot" : "p2_c");
        return drawTileAt(ctx, atlas, gx, gy, h > 0.55 ? "p1_x" : h > 0.2 ? "p1_solid" : "p3_o");
      }
    });
  }

  /* ------------------------------------------------------------------------
     13. CHERRY BLOSSOM — cluster of notched pale-pink blossoms on a dark branch
     ------------------------------------------------------------------------ */
  const CHERRY_SPOTS = [
    [-0.58, -0.42, 0.34], [0.58, -0.46, 0.36], [0, -0.86, 0.32], [0.98, 0.04, 0.3],
    [-0.98, 0.08, 0.3], [-0.46, 0.44, 0.34], [0.5, 0.42, 0.35], [0, -0.02, 0.4]
  ];
  function renderCherryBlossom(ctx, atlas, s) {
    const { fx, fy, R, elapsed, sway, shimmerTick, cellPx, cols, rows, cursorX, cursorY, wave } = s;
    drawStemAndLeaves(ctx, atlas, s, { top: 0.1, bow: 0.14, halfW: 0.06, woody: true, leafLen: 0.5, leafW: 0.18, leafAt: 0.6, leafTilt: 0.5 });
    const bloomT = elapsed - 1.0;
    if (bloomT < 0) return;
    const twigP = easeOutCubic(clamp(bloomT / 0.7, 0, 1));
    const blossoms = CHERRY_SPOTS.map(([ox, oy, sc], i) => {
      const open = easeOutBack(clamp((bloomT - i * 0.12) / 1.3, 0, 1));
      const x = fx + ox * R + sway * R * 0.25 * (1 - oy);
      const y = fy + oy * R;
      const rb = R * sc * clamp(open, 0, 1.05);
      return { x, y, rb, petals: makePetals(5, rb, rb * 0.82, -Math.PI / 2 + i * 0.7 + sway * 0.4, PETAL_SHAPES.round) };
    });
    for (const b of blossoms) {
      rasterizeCurvedStem(ctx, atlas, {
        x0: fx, y0: fy + R * 0.6, x1: b.x, y1: b.y, bow: R * 0.06, halfW: R * 0.022,
        growP: twigP, cellPx, cols, rows, shimmerTick, woody: true
      });
    }
    forEachCellInBox(fx, fy - R * 0.2, R * 1.4, R * 1.1, cellPx, cols, rows, (gx, gy, px, py) => {
      const { waveHit, tw } = applyWaveOrCursor(px, py, fx, fy, R, wave, cursorX, cursorY, elapsed, gx, gy);
      const h = cellHash(gx, gy);
      for (let i = blossoms.length - 1; i >= 0; i--) {
        const b = blossoms[i];
        if (b.rb < 2) continue;
        const dx = px - b.x;
        const dy = py - b.y;
        const d = Math.hypot(dx, dy);
        if (d > b.rb) continue;
        if (d < b.rb * 0.16) return drawTileAt(ctx, atlas, gx, gy, "coreAlt_solid");
        if (d < b.rb * 0.42 && h > 0.55) return drawTileAt(ctx, atlas, gx, gy, "core_dot");
        const hit = hitPetals(dx, dy, b.petals);
        if (!hit) continue;
        const { u, v } = hit;
        if (u > 0.85 && Math.abs(v) < 0.16) continue; // the little notch at each petal tip
        if (Math.abs(v) > 0.9 && (gx + gy) % 2 === 0) return drawTileAt(ctx, atlas, gx, gy, "p3_solid");
        if (waveHit && h > 0.6) return drawTileAt(ctx, atlas, gx, gy, "core_solid");
        if (u < 0.4) return drawTileAt(ctx, atlas, gx, gy, h > 0.5 ? "p2_c" : "p2_solid");
        if (u < 0.82) return drawTileAt(ctx, atlas, gx, gy, tw || h > 0.62 ? "p1_o" : "p1_solid");
        return drawTileAt(ctx, atlas, gx, gy, "p3_o");
      }
    });
  }

  /* ------------------------------------------------------------------------
     14. ORIENTAL LILY — six fuchsia star petals, white margins, freckles, orange anthers
     ------------------------------------------------------------------------ */
  function renderLily(ctx, atlas, s) {
    const { fx, fy, R, elapsed, sway, cellPx, cols, rows, cursorX, cursorY, wave } = s;
    drawStemAndLeaves(ctx, atlas, s, { top: 0.28, leafLen: 1.0, leafW: 0.2, narrow: true, leafTilt: 0.25 });
    const bloomP = bloomProgress(elapsed);
    if (bloomP <= 0.02) return;
    const spin = (1 - bloomP) * 0.6 + sway * 0.6;
    const all = makePetals(6, R * 1.15 * (0.3 + 0.7 * bloomP), R * 0.46 * (0.4 + 0.6 * bloomP), -Math.PI / 2 + Math.PI / 6 + spin, PETAL_SHAPES.pointed);
    const petals = all.filter((p) => p.i % 2 === 1).concat(all.filter((p) => p.i % 2 === 0));
    const stamens = all.map((p) => p.a + Math.PI / 6);
    const reach = R * 1.18;
    forEachCellInBox(fx, fy, reach, reach, cellPx, cols, rows, (gx, gy, px, py) => {
      const dx = px - fx;
      const dy = py - fy;
      const { dist, waveHit, tw } = applyWaveOrCursor(px, py, fx, fy, R, wave, cursorX, cursorY, elapsed, gx, gy);
      if (dist > reach) return;
      const h = cellHash(gx, gy);
      if (dist < R * 0.13 * bloomP) return drawTileAt(ctx, atlas, gx, gy, "stemHi_solid");
      // Filaments + anthers drawn over the petals
      for (const a of stamens) {
        const along = dx * Math.cos(a) + dy * Math.sin(a);
        const perp = Math.abs(-dx * Math.sin(a) + dy * Math.cos(a));
        const reachS = R * 0.7 * bloomP;
        if (along > reachS * 0.82 && along < reachS && perp < cellPx * 1.1) return drawTileAt(ctx, atlas, gx, gy, h > 0.5 ? "core_1" : "core_solid");
        if (along > R * 0.13 && along <= reachS * 0.82 && perp < cellPx * 0.55) return drawTileAt(ctx, atlas, gx, gy, "stemHi_1");
      }
      const hit = hitPetals(dx, dy, petals);
      if (!hit) return;
      const { u, v } = hit;
      const av = Math.abs(v);
      if (petalEdge(gx, gy, u, v)) return drawTileAt(ctx, atlas, gx, gy, "ink_solid");
      if (waveHit && h > 0.6) return drawTileAt(ctx, atlas, gx, gy, "core_solid");
      if (av > 0.62) return drawTileAt(ctx, atlas, gx, gy, h > 0.5 ? "p2_c" : "p2_solid");
      if (av < 0.13 && u < 0.85) return drawTileAt(ctx, atlas, gx, gy, "p3_1");
      if (u > 0.15 && u < 0.7 && h > 0.8) return drawTileAt(ctx, atlas, gx, gy, "p3_o");
      drawTileAt(ctx, atlas, gx, gy, tw || h > 0.6 ? "p1_c" : "p1_solid");
    });
  }

  /* ------------------------------------------------------------------------
     15. CANTUTA — hanging magenta bells with golden tubes on an Andean branch
     ------------------------------------------------------------------------ */
  const CANTUTA_BELLS = [[-0.62, -0.42, 0.78], [-0.2, -0.6, 0.9], [0.22, -0.5, 0.85], [0.62, -0.35, 0.74]];
  function renderCantuta(ctx, atlas, s) {
    const { fx, fy, R, elapsed, sway, shimmerTick, cellPx, cols, rows, cursorX, cursorY, wave } = s;
    drawStemAndLeaves(ctx, atlas, s, { top: -0.4, bow: 0.08, halfW: 0.045, woody: true, leafLen: 0.42, leafW: 0.14, leafAt: 0.55, leafTilt: 0.5 });
    const bloomT = elapsed - 1.0;
    if (bloomT < 0) return;
    const twigP = easeOutCubic(clamp(bloomT / 0.7, 0, 1));
    const bells = CANTUTA_BELLS.map(([ox, oy, ls], i) => {
      const open = easeOutCubic(clamp((bloomT - i * 0.18) / 1.4, 0, 1));
      const sw = sway * 0.7 + ox * 0.12;
      return { ax: fx + ox * R, ay: fy + oy * R, L: R * 1.12 * ls * open, ls, c: Math.cos(sw), s: Math.sin(sw) };
    });
    for (const b of bells) {
      rasterizeCurvedStem(ctx, atlas, {
        x0: fx, y0: fy - R * 0.1, x1: b.ax, y1: b.ay, bow: R * 0.05, halfW: R * 0.024,
        growP: twigP, cellPx, cols, rows, shimmerTick, woody: true
      });
    }
    forEachCellInBox(fx, fy + R * 0.15, R * 1.05, R * 1.05, cellPx, cols, rows, (gx, gy, px, py) => {
      const { waveHit, tw } = applyWaveOrCursor(px, py, fx, fy, R, wave, cursorX, cursorY, elapsed, gx, gy);
      const h = cellHash(gx, gy);
      const b9 = bayer(gx, gy);
      for (const b of bells) {
        if (b.L < 3) continue;
        const rx = px - b.ax;
        const ry = py - b.ay;
        const t = (rx * b.s + ry * b.c) / b.L;
        const perp = rx * b.c - ry * b.s;
        if (t > 1 && t < 1.12 && Math.abs(perp) < cellPx * 0.6) return drawTileAt(ctx, atlas, gx, gy, "core_dot");
        if (t < 0 || t > 1) continue;
        const halfW = R * b.ls * (0.06 + 0.24 * Math.pow(t, 2.3));
        const v = perp / Math.max(1, halfW);
        if (Math.abs(v) > 1) continue;
        if (waveHit && h > 0.6) return drawTileAt(ctx, atlas, gx, gy, "core_solid");
        if (t < 0.1) return drawTileAt(ctx, atlas, gx, gy, "bract_solid");
        if (t < 0.32 || (t < 0.42 && (t - 0.32) / 0.1 < b9)) return drawTileAt(ctx, atlas, gx, gy, h > 0.55 ? "core_1" : "core_solid");
        if (t > 0.94) return drawTileAt(ctx, atlas, gx, gy, (gx + gy) % 2 === 0 ? "ink_solid" : "p3_x");
        if (v > 0.55) return drawTileAt(ctx, atlas, gx, gy, "p3_solid");
        if (v < -0.6) return drawTileAt(ctx, atlas, gx, gy, "p2_c");
        return drawTileAt(ctx, atlas, gx, gy, tw || h > 0.6 ? "p1_c" : "p1_solid");
      }
    });
  }

  /* ------------------------------------------------------------------------
     16. DAISY — a pair of blooms with fanned white rays and a textured golden button
     ------------------------------------------------------------------------ */
  function renderDaisy(ctx, atlas, s) {
    const { fx, fy, R, stemBotX, stemBotY, elapsed, sway, shimmerTick, cellPx, cols, rows, cursorX, cursorY, wave } = s;
    drawStemAndLeaves(ctx, atlas, s, { top: 0.28, halfW: 0.045, leafLen: 0.75, leafW: 0.2, leafTilt: 0.3, narrow: true });
    const side = { x: fx + R * 0.8, y: fy + R * 0.7 };
    rasterizeCurvedStem(ctx, atlas, {
      x0: stemBotX + R * 0.08, y0: stemBotY, x1: side.x, y1: side.y + R * 0.2, bow: R * 0.06, halfW: R * 0.04,
      growP: easeOutCubic(clamp((elapsed - 0.2) / 1.2, 0, 1)), cellPx, cols, rows, shimmerTick
    });
    const bloomP = bloomProgress(elapsed);
    if (bloomP <= 0.02) return;
    const g = 0.3 + 0.7 * bloomP;
    const spin = (1 - bloomP) * 0.5 + sway * 0.5;
    const heads = [
      { x: fx, y: fy, r: R },
      { x: side.x, y: side.y, r: R * 0.62 }
    ].map((hd, i) => ({
      ...hd,
      disc: hd.r * 0.3 * (0.5 + 0.5 * bloomP),
      rays: makePetals(21, hd.r * g, hd.r * 0.2, spin + i * 0.4, PETAL_SHAPES.strap)
    }));
    forEachCellInBox(fx + R * 0.3, fy + R * 0.25, R * 1.4, R * 1.3, cellPx, cols, rows, (gx, gy, px, py) => {
      const { waveHit, tw } = applyWaveOrCursor(px, py, fx, fy, R, wave, cursorX, cursorY, elapsed, gx, gy);
      const h = cellHash(gx, gy);
      for (const hd of heads) {
        const dx = px - hd.x;
        const dy = py - hd.y;
        const d = Math.hypot(dx, dy);
        if (d > hd.r) continue;
        if (d < hd.disc) {
          const n = d / hd.disc;
          if (n > 0.85) return drawTileAt(ctx, atlas, gx, gy, "coreAlt_solid");
          if (n < 0.5) return drawTileAt(ctx, atlas, gx, gy, h > 0.5 ? "core_at" : "core_1");
          return drawTileAt(ctx, atlas, gx, gy, h > 0.5 ? "core_dot" : "core_solid");
        }
        const hit = hitPetals(dx, dy, hd.rays);
        if (!hit) continue;
        const { u, v } = hit;
        if (Math.abs(v) > 0.86 && (gx + gy) % 2 === 0) return drawTileAt(ctx, atlas, gx, gy, "p3_solid");
        if (waveHit && h > 0.6) return drawTileAt(ctx, atlas, gx, gy, "core_solid");
        if (u < 0.36 && h > 0.5) return drawTileAt(ctx, atlas, gx, gy, "p2_solid");
        return drawTileAt(ctx, atlas, gx, gy, tw ? "p1_o" : h > 0.82 ? "p2_c" : "p1_solid");
      }
    });
  }

  /* ------------------------------------------------------------------------
     17. SUNFLOWER — double crown of golden rays around a spiraling seed disc
     ------------------------------------------------------------------------ */
  function renderSunflower(ctx, atlas, s) {
    const { fx, fy, R, elapsed, sway, cellPx, cols, rows, cursorX, cursorY, wave } = s;
    drawStemAndLeaves(ctx, atlas, s, { top: 0.4, halfW: 0.075, bow: 0.04, leafLen: 0.9, leafW: 0.42, leafAt: 0.4, leafTilt: 0.1 });
    const bloomP = bloomProgress(elapsed);
    if (bloomP <= 0.02) return;
    const g = 0.3 + 0.7 * bloomP;
    const spin = (1 - bloomP) * 0.4 + sway * 0.4;
    const back = makePetals(24, R * 1.05 * g, R * 0.22, spin + Math.PI / 24, PETAL_SHAPES.pointed);
    const front = makePetals(24, R * 0.96 * g, R * 0.22, spin, PETAL_SHAPES.pointed);
    const disc = R * 0.46 * (0.4 + 0.6 * bloomP);
    const reach = R * 1.08;
    forEachCellInBox(fx, fy, reach, reach, cellPx, cols, rows, (gx, gy, px, py) => {
      const dx = px - fx;
      const dy = py - fy;
      const { dist, waveHit, tw } = applyWaveOrCursor(px, py, fx, fy, R, wave, cursorX, cursorY, elapsed, gx, gy);
      if (dist > reach) return;
      const h = cellHash(gx, gy);
      if (dist < disc) {
        const n = dist / disc;
        if (waveHit && h > 0.5) return drawTileAt(ctx, atlas, gx, gy, "p1_solid");
        if (n > 0.9) return drawTileAt(ctx, atlas, gx, gy, "coreAlt_solid");
        // Phyllotaxis-like spiral texture of seeds
        const ang = Math.atan2(dy, dx) + Math.PI;
        const k = (Math.floor(n * 9) + Math.floor((ang / (Math.PI * 2)) * 34 + n * 13)) % 3;
        if (n < 0.35) return drawTileAt(ctx, atlas, gx, gy, k === 0 ? "coreAlt_x" : "coreAlt_solid");
        return drawTileAt(ctx, atlas, gx, gy, k === 0 ? "core_at" : k === 1 ? "coreAlt_x" : "core_dot");
      }
      const f = hitPetals(dx, dy, front);
      if (f) {
        if (petalEdge(gx, gy, f.u, f.v)) return drawTileAt(ctx, atlas, gx, gy, "ink_solid");
        if (Math.abs(f.v) < 0.14 && f.u < 0.85) return drawTileAt(ctx, atlas, gx, gy, "p3_1");
        return drawTileAt(ctx, atlas, gx, gy, Math.abs(f.v) > 0.5 && h > 0.45 ? "p2_solid" : tw || h > 0.62 ? "p1_c" : "p1_solid");
      }
      const b = hitPetals(dx, dy, back);
      if (b) {
        if (petalEdge(gx, gy, b.u, b.v)) return drawTileAt(ctx, atlas, gx, gy, "ink_solid");
        return drawTileAt(ctx, atlas, gx, gy, h > 0.5 ? "p3_x" : "p3_solid");
      }
    });
  }

  /* ------------------------------------------------------------------------
     18. PETUNIA — ruffled fuchsia trumpet with a white star, plus a waiting bud
     ------------------------------------------------------------------------ */
  function renderPetunia(ctx, atlas, s) {
    const { fx, fy, R, elapsed, sway, shimmerTick, cellPx, cols, rows, cursorX, cursorY, wave } = s;
    drawStemAndLeaves(ctx, atlas, s, { top: 0.3, halfW: 0.05, leafLen: 0.6, leafW: 0.3, leafTilt: 0.25 });
    const bud = { x: fx + R * 0.78 + sway * R * 0.3, y: fy + R * 0.3 };
    rasterizeCurvedStem(ctx, atlas, {
      x0: fx + R * 0.05, y0: fy + R * 0.95, x1: bud.x, y1: bud.y + R * 0.24, bow: R * 0.08, halfW: R * 0.03,
      growP: easeOutCubic(clamp((elapsed - 0.6) / 1.0, 0, 1)), cellPx, cols, rows, shimmerTick
    });
    const bloomP = bloomProgress(elapsed);
    if (bloomP <= 0.02) return;
    const r = R * 0.95 * (0.3 + 0.7 * bloomP);
    const spin = (1 - bloomP) * 0.5 + sway * 0.5;
    const budP = easeOutCubic(clamp((elapsed - 1.0) / 1.2, 0, 1));
    forEachCellInBox(fx + R * 0.2, fy, R * 1.2, R * 1.05, cellPx, cols, rows, (gx, gy, px, py) => {
      const dx = px - fx;
      const dy = py - fy;
      const { dist, waveHit, tw } = applyWaveOrCursor(px, py, fx, fy, R, wave, cursorX, cursorY, elapsed, gx, gy);
      const h = cellHash(gx, gy);
      // Closed spiral bud with a green calyx
      const bx = (px - bud.x) / (R * 0.11);
      const by = (py - bud.y) / (R * 0.26 * budP + 0.01);
      if (budP > 0.05 && bx * bx + by * by < 1) {
        if (by > 0.35) return drawTileAt(ctx, atlas, gx, gy, "bract_solid");
        return drawTileAt(ctx, atlas, gx, gy, (gx + gy) % 3 === 0 ? "p3_solid" : "p1_solid");
      }
      const ang = Math.atan2(dy, dx) - spin;
      const rS = r * (0.88 + 0.12 * Math.cos(5 * (ang + Math.PI / 2))) + r * 0.035 * Math.sin(ang * 23);
      if (dist > rS) return;
      const n = dist / rS;
      if (n < 0.1) return drawTileAt(ctx, atlas, gx, gy, "coreAlt_solid");
      if (n < 0.22) return drawTileAt(ctx, atlas, gx, gy, h > 0.5 ? "core_dot" : "core_solid");
      if (n > 0.92) return drawTileAt(ctx, atlas, gx, gy, (gx + gy) % 2 === 0 ? "ink_solid" : "p3_x");
      if (waveHit && h > 0.6) return drawTileAt(ctx, atlas, gx, gy, "core_solid");
      if (spokeDist(ang + Math.PI / 2, 5) < 0.2 * (1 - n) + 0.03) return drawTileAt(ctx, atlas, gx, gy, h > 0.5 ? "p2_c" : "p2_solid");
      if (h > 0.86) return drawTileAt(ctx, atlas, gx, gy, "p3_1");
      drawTileAt(ctx, atlas, gx, gy, tw || h > 0.6 ? "p1_c" : "p1_solid");
    });
  }

  /* ------------------------------------------------------------------------
     19. PINK GINGER (ALPINIA) — upright spike of scaled pink bracts, broad leaves
     ------------------------------------------------------------------------ */
  function renderAlpinia(ctx, atlas, s) {
    const { fx, fy, R, elapsed, sway, cellPx, cols, rows, cursorX, cursorY, wave } = s;
    drawStemAndLeaves(ctx, atlas, s, { top: 0.72, halfW: 0.06, leafLen: 1.25, leafW: 0.44, leafAt: 0.3, leafTilt: 0.2 });
    const bloomT = elapsed - 1.0;
    if (bloomT < 0) return;
    // Top rows first so the lower bracts overlap the ones above them
    const bracts = [];
    const n = 9;
    for (let k = n - 1; k >= 0; k--) {
      const t = k / (n - 1);
      const open = easeOutBack(clamp((bloomT - t * 0.9) / 1.2, 0, 1));
      const len = R * 0.46 * (1 - t * 0.55) * clamp(open, 0, 1.05);
      if (len < 2) continue;
      const oy = lerp(fy + R * 0.7, fy - R * 0.95, t);
      const ox = fx + sway * R * 0.4 * t + (k % 2 ? R * 0.03 : -R * 0.03);
      for (const sgn of [-1, 1]) {
        const a = -Math.PI / 2 + sgn * (0.95 - t * 0.4);
        bracts.push({ ox, oy, c: Math.cos(a), s: Math.sin(a), len, wid: len * 0.88, shape: PETAL_SHAPES.pointed });
      }
    }
    forEachCellInBox(fx, fy - R * 0.1, R * 0.72, R * 1.12, cellPx, cols, rows, (gx, gy, px, py) => {
      const { waveHit, tw } = applyWaveOrCursor(px, py, fx, fy, R, wave, cursorX, cursorY, elapsed, gx, gy);
      const h = cellHash(gx, gy);
      let hit = null;
      for (const b of bracts) {
        const hh = hitPetals(px - b.ox, py - b.oy, [b]);
        if (hh) hit = hh;
      }
      if (!hit) return;
      const { u, v } = hit;
      if (petalEdge(gx, gy, u, v)) return drawTileAt(ctx, atlas, gx, gy, "ink_solid");
      if (waveHit && h > 0.6) return drawTileAt(ctx, atlas, gx, gy, "core_solid");
      if (u < 0.25 && h > 0.93) return drawTileAt(ctx, atlas, gx, gy, "core_dot");
      if (u < 0.3) return drawTileAt(ctx, atlas, gx, gy, h > 0.5 ? "p3_x" : "p3_solid");
      if (u < 0.75) return drawTileAt(ctx, atlas, gx, gy, tw || h > 0.6 ? "p1_c" : "p1_solid");
      drawTileAt(ctx, atlas, gx, gy, "p2_c");
    });
  }

  const SPECIES_RENDERERS = {
    rose: renderRose,
    black_rose: renderRose,
    tulip: renderTulip,
    calla_lily: renderCallaLily,
    magnolia: renderMagnolia,
    plumeria: renderPlumeria,
    delphinium: renderDelphinium,
    strelitzia: renderStrelitzia,
    hyacinth: renderHyacinth,
    hibiscus: renderHibiscus,
    amancaes: renderAmancaes,
    water_lily: renderWaterLily,
    orchid: renderOrchid,
    cherry_blossom: renderCherryBlossom,
    lily: renderLily,
    cantuta: renderCantuta,
    daisy: renderDaisy,
    sunflower: renderSunflower,
    petunia: renderPetunia,
    alpinia: renderAlpinia
  };

  /* ==========================================================================
     AMBIENT TECH-BOTANICAL MATRIX DECORATIONS
     ========================================================================== */
  const DOT_GRIDS = [
    { nx: 0.05, ny: 0.18, cols: 5, rows: 6 },
    { nx: 0.04, ny: 0.52, cols: 5, rows: 4 },
    { nx: 0.89, ny: 0.86, cols: 7, rows: 4 },
    { nx: 0.76, ny: 0.12, cols: 5, rows: 2 }
  ];

  const STRIPE_PATCHES = [
    { nx: 0.04, ny: 0.88, w: 8, h: 5 },
    { nx: 0.91, ny: 0.62, w: 6, h: 4 }
  ];

  const FLOATING_MARKS = [
    { nx: 0.18, ny: 0.15, tile: "cross_ink" },
    { nx: 0.25, ny: 0.13, tile: "amb_sq" },
    { nx: 0.11, ny: 0.34, tile: "cross_hi" },
    { nx: 0.125, ny: 0.36, tile: "cross_hi" },
    { nx: 0.84, ny: 0.16, tile: "cross_hi" },
    { nx: 0.91, ny: 0.13, tile: "cross_ink" },
    { nx: 0.925, ny: 0.13, tile: "cross_ink" },
    { nx: 0.87, ny: 0.27, tile: "cross_hi" },
    { nx: 0.92, ny: 0.25, tile: "amb_sq" },
    { nx: 0.88, ny: 0.52, tile: "cross_ink" },
    { nx: 0.14, ny: 0.94, tile: "amb_sq" },
    { nx: 0.05, ny: 0.74, tile: "cross_ink" }
  ];

  /* Layered Alpine Wildflower Meadow Composition (Landing Hero — inspired by Tetons alpine meadow) */
  const GARDEN_BED = [
    // Midground lupine / spire row rising behind the foreground blooms
    { species: "delphinium", nx: 0.05, ny: 0.65, sc: 0.44, delay: 0.04, botOff: -0.01, depth: 0.5 },
    { species: "tulip",      nx: 0.28, ny: 0.72, sc: 0.36, delay: 0.24, botOff:  0.00, depth: 0.55 },
    { species: "delphinium", nx: 0.42, ny: 0.74, sc: 0.34, delay: 0.34, botOff:  0.00, depth: 0.5 },
    { species: "calla_lily", nx: 0.58, ny: 0.73, sc: 0.35, delay: 0.32, botOff:  0.00, depth: 0.52 },
    { species: "tulip",      nx: 0.72, ny: 0.70, sc: 0.38, delay: 0.22, botOff:  0.01, depth: 0.55 },
    { species: "delphinium", nx: 0.94, ny: 0.64, sc: 0.46, delay: 0.06, botOff:  0.01, depth: 0.5 },

    // Foreground lush alpine wildflower row (irises/hyacinths, roses, lupines, hibiscus, plumeria)
    { species: "hyacinth",   nx: 0.13, ny: 0.80, sc: 0.60, delay: 0.12, botOff: -0.02, depth: 1.0 },
    { species: "rose",       nx: 0.25, ny: 0.86, sc: 0.54, delay: 0.26, botOff: -0.01, depth: 1.0 },
    { species: "hibiscus",   nx: 0.38, ny: 0.89, sc: 0.46, delay: 0.38, botOff:  0.00, depth: 0.95 },
    { species: "plumeria",   nx: 0.63, ny: 0.88, sc: 0.48, delay: 0.36, botOff:  0.01, depth: 0.95 },
    { species: "hyacinth",   nx: 0.77, ny: 0.82, sc: 0.58, delay: 0.18, botOff:  0.01, depth: 1.0 },
    { species: "strelitzia", nx: 0.89, ny: 0.78, sc: 0.54, delay: 0.14, botOff:  0.02, depth: 1.0 }
  ];

  /* Build Cached Pixel-Matrix Alpine Landscape Backdrop (Sky + Twin Snow Peaks + Pines + Lake + Distant Meadow) */
  function buildAlpineBackdropCanvas(width, height, cellPx, dpr, paletteId) {
    const pal = PALETTES[paletteId] || PALETTES.botanical;
    const off = document.createElement("canvas");
    off.width = Math.round(width * dpr);
    off.height = Math.round(height * dpr);
    const ctx = off.getContext("2d");
    const s = Math.max(5, Math.round(cellPx * dpr));
    const cols = Math.ceil(width / cellPx);
    const rows = Math.ceil(height / cellPx);

    // Palette-matched alpine hues
    const scheme =
      paletteId === "terminal_mono"
        ? {
            skyA: "#0D1510", skyB: "#101E15",
            mtnDark: "#0E351E", mtnMid: "#14522E", mtnSnow: "#00FF66",
            pine: "#0B2917", pineHi: "#1B6B3B",
            lakeA: "#0B1E13", lakeB: "#113621", lakeHi: "#00CC52",
            meadowA: "#0A2112", meadowB: "#123820",
            flw: ["#00FF66", "#88FFB8", "#E8FFF0", "#00CC52"]
          }
        : paletteId === "cyanotype"
          ? {
              skyA: "#0F2537", skyB: "#14314A",
              mtnDark: "#163B59", mtnMid: "#225780", mtnSnow: "#DFF5FF",
              pine: "#113048", pineHi: "#2B6B9B",
              lakeA: "#102C42", lakeB: "#1A4566", lakeHi: "#6CE4FF",
              meadowA: "#12334C", meadowB: "#1C4D70",
              flw: ["#4CE8FF", "#B5F2FF", "#FFFFFF", "#7FD8FF"]
            }
          : paletteId === "lavender_coral"
            ? {
                skyA: "#F7F4FA", skyB: "#EFE7F9",
                mtnDark: "#534A78", mtnMid: "#9B89D4", mtnSnow: "#FFF9F4",
                pine: "#252938", pineHi: "#9AE635",
                lakeA: "#CFC3EC", lakeB: "#B9A9E4", lakeHi: "#F8E9F4",
                meadowA: "#2D3633", meadowB: "#597A58",
                flw: ["#C1A2FF", "#F98652", "#A3F024", "#FFF8F2", "#8E6CE6"]
              }
            : {
                // Botanical Natural — inspired directly by the sunset Tetons & lupine/iris meadow photo!
                skyA: "#F6F2F9", skyB: "#EFE3F4",
                mtnDark: "#5B5D8E", mtnMid: "#8D8CB9", mtnSnow: "#FFF8F2",
                pine: "#2D523A", pineHi: "#5B8E5E",
                lakeA: "#B8B5D9", lakeB: "#9A9AC4", lakeHi: "#F6E7F2",
                meadowA: "#3E6B47", meadowB: "#5C8F59",
                flw: ["#7B3CE0", "#B996FC", "#F25A75", "#F98652", "#FFD447", "#FFFDF8", "#9D6BFF"]
              };

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, off.width, off.height);

    // Horizon anchors
    const lakeTop = 0.50;
    const lakeBot = 0.60;

    // Mountain ridge height function (twin alpine peaks: left smaller pyramid + grand right Teton peak)
    function ridgeY(nx) {
      const p1 = 0.17 * Math.exp(-Math.pow((nx - 0.21) / 0.14, 2));
      const p1s = 0.07 * Math.exp(-Math.pow((nx - 0.08) / 0.11, 2));
      const p2 = 0.25 * Math.exp(-Math.pow((nx - 0.76) / 0.17, 2));
      const p2s = 0.12 * Math.exp(-Math.pow((nx - 0.61) / 0.10, 2));
      const crag = 0.018 * Math.sin(nx * 29) * Math.sin(nx * 11) + 0.009 * Math.cos(nx * 53);
      return 0.455 - (p1 + p1s + p2 + p2s) + crag;
    }

    // Treeline silhouette right along far lake shore
    function treeY(nx) {
      const clump =
        0.048 * Math.exp(-Math.pow((nx - 0.08) / 0.13, 2)) +
        0.052 * Math.exp(-Math.pow((nx - 0.78) / 0.16, 2)) +
        0.022 * Math.exp(-Math.pow((nx - 0.48) / 0.18, 2));
      const pines = 0.014 * Math.abs(Math.sin(nx * 95 + Math.cos(nx * 31)));
      return lakeTop - clump - pines;
    }

    const pad = Math.max(0.6, s * 0.08);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const fontSm = `500 ${Math.round(s * 0.62)}px "IBM Plex Mono", monospace`;
    ctx.font = fontSm;

    for (let gy = 0; gy < rows; gy++) {
      const ny = (gy + 0.5) / rows;
      const py = gy * s;

      for (let gx = 0; gx < cols; gx++) {
        const nx = (gx + 0.5) / cols;
        const px = gx * s;
        const h = cellHash(gx, gy);
        const b = bayer(gx, gy);

        // 1) Upper sky subtle lavender/peach gradient dither
        const mY = ridgeY(nx);
        const tY = treeY(nx);

        if (ny < mY && ny < tY) {
          // Soft horizon sky wash
          const skyGrad = clamp(ny / 0.45, 0, 1);
          if (skyGrad > 0.25 && (skyGrad - 0.25) * 0.8 > b) {
            ctx.fillStyle = scheme.skyB;
            ctx.fillRect(px + pad, py + pad, s - pad * 2, s - pad * 2);
          } else if (h > 0.94 && ny < 0.35) {
            ctx.fillStyle = scheme.mtnMid;
            ctx.globalAlpha = 0.22;
            ctx.fillRect(px + s * 0.42, py + s * 0.42, s * 0.18, s * 0.18);
            ctx.globalAlpha = 1;
          }
          continue;
        }

        // 2) Twin Snow-Capped Alpine Peaks
        if (ny >= mY && ny < tY) {
          const depthDown = (ny - mY) / Math.max(0.01, lakeTop - mY);
          // Slope derivative determines sunlit right-facing snow vs violet-slate shadow face
          const slope = ridgeY(nx + 0.008) - ridgeY(nx - 0.008);
          const sunlit = slope > -0.002;
          const snowBand = depthDown < 0.34 + 0.16 * Math.sin(nx * 24) + (sunlit ? 0.18 : -0.08);

          if (snowBand && (sunlit || h > 0.38)) {
            ctx.fillStyle = scheme.mtnSnow;
            ctx.fillRect(px + pad, py + pad, s - pad * 2, s - pad * 2);
            if (h > 0.72) {
              ctx.fillStyle = scheme.mtnMid;
              ctx.fillText(sunlit ? "/" : "·", px + s * 0.5, py + s * 0.52);
            }
          } else if (!sunlit && depthDown < 0.85 && (b < 0.65 || h > 0.45)) {
            ctx.fillStyle = scheme.mtnDark;
            ctx.fillRect(px + pad, py + pad, s - pad * 2, s - pad * 2);
            if (h > 0.55) {
              ctx.fillStyle = scheme.mtnSnow;
              ctx.globalAlpha = 0.5;
              ctx.fillText(h > 0.8 ? "^" : "x", px + s * 0.5, py + s * 0.52);
              ctx.globalAlpha = 1;
            }
          } else {
            ctx.fillStyle = scheme.mtnMid;
            ctx.fillRect(px + pad, py + pad, s - pad * 2, s - pad * 2);
            if (h > 0.62) {
              ctx.fillStyle = scheme.mtnDark;
              ctx.fillText(h > 0.82 ? "c" : "·", px + s * 0.5, py + s * 0.52);
            }
          }
          continue;
        }

        // 3) Evergreen Pine Treeline
        if (ny >= tY && ny < lakeTop) {
          const isTop = (ny - tY) < 0.018;
          ctx.fillStyle = isTop && h > 0.4 ? scheme.pineHi : (gx + gy) % 2 === 0 ? scheme.pine : scheme.pineHi;
          ctx.fillRect(px + pad, py + pad, s - pad * 2, s - pad * 2);
          if (h > 0.52) {
            ctx.fillStyle = scheme.mtnSnow;
            ctx.globalAlpha = 0.35;
            ctx.fillText(isTop ? "^" : "i", px + s * 0.5, py + s * 0.52);
            ctx.globalAlpha = 1;
          }
          continue;
        }

        // 4) Reflective Alpine Lake (soft mirrored mountain hues)
        if (ny >= lakeTop && ny < lakeBot) {
          const waterT = (ny - lakeTop) / (lakeBot - lakeTop);
          const mirrorMtn = mY < lakeTop - 0.12 && waterT < 0.68;
          const stripe = (gy % 2 === 0);
          ctx.fillStyle =
            mirrorMtn && b < 0.48
              ? scheme.lakeB
              : stripe && h > 0.55
                ? scheme.lakeHi
                : scheme.lakeA;
          ctx.fillRect(px + pad * 0.5, py + pad, s - pad, s - pad * 2);
          if (h > 0.78) {
            ctx.fillStyle = scheme.mtnDark;
            ctx.globalAlpha = 0.35;
            ctx.fillText(stripe ? "-" : "~", px + s * 0.5, py + s * 0.52);
            ctx.globalAlpha = 1;
          }
          continue;
        }

        // 5) Distant Rolling Wildflower Meadow Carpet (ny >= 0.60)
        const meadowT = clamp((ny - lakeBot) / (1 - lakeBot), 0, 1);
        const flowerDensity = 0.24 + meadowT * 0.16;
        if (h < flowerDensity) {
          // Scattered distant wildflower spires & petals (lupines, irises, poppies, daisies)
          const fi = Math.floor(cellHash(gx * 3, gy * 5) * scheme.flw.length);
          ctx.fillStyle = scheme.flw[fi];
          ctx.fillRect(px + pad, py + pad, s - pad * 2, s - pad * 2);
          if (h < flowerDensity * 0.45) {
            ctx.fillStyle = pal.isDark ? pal.bg : "#181620";
            ctx.globalAlpha = 0.55;
            ctx.fillText(h < 0.08 ? "o" : "c", px + s * 0.5, py + s * 0.52);
            ctx.globalAlpha = 1;
          }
        } else {
          // Lush sunlit & shaded meadow foliage matrix
          const isLit = (meadowT * 0.6 + h * 0.5) > b;
          ctx.fillStyle = isLit ? scheme.meadowB : scheme.meadowA;
          ctx.fillRect(px + pad, py + pad, s - pad * 2, s - pad * 2);
          if (h > 0.68) {
            ctx.fillStyle = scheme.pine;
            ctx.globalAlpha = 0.55;
            ctx.fillText(h > 0.84 ? "i" : "1", px + s * 0.5, py + s * 0.52);
            ctx.globalAlpha = 1;
          }
        }
      }
    }

    return off;
  }

  /* Shared pixel grid for the extra landing backdrops (same cell look as the alpine one) */
  function newBackdropGrid(width, height, cellPx, dpr, pal) {
    const off = document.createElement("canvas");
    off.width = Math.round(width * dpr);
    off.height = Math.round(height * dpr);
    const ctx = off.getContext("2d");
    const s = Math.max(5, Math.round(cellPx * dpr));
    const pad = Math.max(0.6, s * 0.08);
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, off.width, off.height);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `500 ${Math.round(s * 0.62)}px "IBM Plex Mono", monospace`;
    const cell = (gx, gy, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(gx * s + pad, gy * s + pad, s - pad * 2, s - pad * 2);
    };
    const glyph = (gx, gy, ch, color, alpha) => {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.fillText(ch, gx * s + s * 0.5, gy * s + s * 0.52);
      ctx.globalAlpha = 1;
    };
    return { off, ctx, s, cols: Math.ceil(width / cellPx), rows: Math.ceil(height / cellPx), cell, glyph };
  }

  /* Rolling Hills Poppy Meadow (blue sky, cypresses, green swells, red poppies & daisies) */
  function buildHillsBackdropCanvas(width, height, cellPx, dpr, paletteId) {
    const pal = PALETTES[paletteId] || PALETTES.botanical;
    const sc =
      paletteId === "lavender_coral"
        ? {
            sky: ["#E6DCFA", "#CDB9F6", "#B49CF0"],
            hill: ["#2D3633", "#597A58", "#86AE5A", "#B4D97A"],
            cypress: "#252938",
            grass: ["#2D3633", "#4C6B49", "#6E9A55"],
            flw: ["#F98652", "#F98652", "#E63950", "#FFF8F2", "#C1A2FF", "#A3F024"]
          }
        : {
            sky: ["#DCE8F8", "#BBD3F5", "#93B6EC"],
            hill: ["#2F5A2A", "#4F8A34", "#7DB443", "#AED665"],
            cypress: "#1F3A22",
            grass: ["#2E5A2C", "#4A7D36", "#6C9E45"],
            flw: ["#E63950", "#E63950", "#F25A4A", "#FFFDF8", "#FFFDF8", "#F4A3B8", "#FFD447"]
          };
    const { off, cols, rows, cell, glyph } = newBackdropGrid(width, height, cellPx, dpr, pal);

    const ridge = (nx) => 0.45 + 0.026 * Math.sin(nx * 4.1 + 0.6) + 0.012 * Math.sin(nx * 9.3);
    const meadowTop = (nx) => 0.71 + 0.022 * Math.sin(nx * 3.1 + 1.2);
    const swellA = (nx) => 0.535 + 0.035 * Math.sin(nx * 3.7 + 2.0);
    const swellB = (nx) => 0.62 + 0.03 * Math.sin(nx * 2.6 + 0.2);
    const CYPRESSES = [{ nx: 0.2, h: 0.1 }, { nx: 0.235, h: 0.075 }, { nx: 0.81, h: 0.09 }, { nx: 0.9, h: 0.05 }];

    for (let gy = 0; gy < rows; gy++) {
      const ny = (gy + 0.5) / rows;
      for (let gx = 0; gx < cols; gx++) {
        const nx = (gx + 0.5) / cols;
        const h = cellHash(gx + 701, gy + 37);
        const b = bayer(gx, gy);
        const rY = ridge(nx);

        // 1) Deep blue summer sky, denser at the top, airy toward the horizon
        if (ny < rY) {
          let tree = false;
          for (const c of CYPRESSES) {
            const t = (ridge(c.nx) - ny) / c.h; // 0 at the base, 1 at the tip
            const halfCells = 0.5 + 1.4 * Math.sin(Math.min(1, t * 1.15) * Math.PI) * (1 - t * 0.5);
            if (t >= 0 && t < 1 && Math.abs(gx + 0.5 - c.nx * cols) < halfCells) tree = true;
          }
          if (tree) {
            cell(gx, gy, sc.cypress);
            continue;
          }
          const depth = 1 - ny / rY;
          if (depth * 0.9 + 0.08 > b) {
            cell(gx, gy, depth > 0.62 && h > 0.35 ? sc.sky[2] : depth > 0.3 ? sc.sky[1] : sc.sky[0]);
          }
          continue;
        }

        // 2) Rolling green swells with dithered light & shadow bands
        const mTop = meadowTop(nx);
        if (ny < mTop) {
          // Three overlapping swells: sunlit crest at the top of each, shadowed trough at its foot
          const a = swellA(nx), c2 = swellB(nx);
          const [top, bot, band] = ny < a ? [rY, a, 0] : ny < c2 ? [a, c2, 1] : [c2, mTop, 2];
          const t = (ny - top) / Math.max(0.01, bot - top);
          const side = 0.5 + 0.5 * Math.sin(nx * 4.3 + band * 2.1);
          const v = (1 - t) * 0.7 + side * 0.3 - (band === 1 ? 0.08 : 0);
          const idx = clamp(Math.floor((v + (b - 0.5) * 0.3) * 4), 0, 3);
          cell(gx, gy, sc.hill[idx]);
          if (h > 0.86) glyph(gx, gy, idx > 1 ? "'" : "·", sc.hill[Math.max(0, idx - 2)], 0.45);
          continue;
        }

        // 3) Foreground wildflower field: poppies, daisies and a few pinks
        const mt = clamp((ny - mTop) / (1 - mTop), 0, 1);
        if (h < 0.1 + mt * 0.24) {
          const color = sc.flw[Math.floor(cellHash(gx * 3 + 11, gy * 5) * sc.flw.length)];
          cell(gx, gy, color);
          if (h < 0.05 + mt * 0.08) glyph(gx, gy, color === "#FFFDF8" || color === "#FFF8F2" ? "•" : "·", color === "#FFFDF8" || color === "#FFF8F2" ? "#F5C428" : "#181620", 0.6);
        } else {
          const lit = mt * 0.5 + h * 0.45 > b;
          cell(gx, gy, lit ? sc.grass[2] : h > 0.55 ? sc.grass[1] : sc.grass[0]);
          if (h > 0.78) glyph(gx, gy, h > 0.9 ? "i" : "/", sc.grass[0], 0.5);
        }
      }
    }
    return off;
  }

  /* Tulip Pond (sunlit canopy, colorful tulip bank, dark mirror water with tulip reflections) */
  const POND_BANK_Y = 0.7; // reference bank line the POND_BED is laid out against
  const pondBankY = (width) => (width <= 820 ? 0.82 : 0.74); // lower on phones so the bank clears the CTA
  function buildPondBackdropCanvas(width, height, cellPx, dpr, paletteId) {
    const pal = PALETTES[paletteId] || PALETTES.botanical;
    const sc =
      paletteId === "lavender_coral"
        ? {
            leaf: ["#252938", "#2D3633", "#597A58", "#9AE635", "#E9F7B8"],
            trunk: "#3A3348",
            bankLeaf: ["#597A58", "#86AE5A"],
            tulips: ["#F98652", "#C1A2FF", "#8E6CE6", "#FFF8F2", "#A3F024", "#F4A3B8"],
            water: ["#2A2840", "#3A3658", "#534A78"]
          }
        : {
            leaf: ["#1F3A26", "#2E5233", "#4F7A3C", "#8DB255", "#E1E58A"],
            trunk: "#3A2E26",
            bankLeaf: ["#4F8A3C", "#7FB069"],
            tulips: ["#E63950", "#F46878", "#F4A3B8", "#FFD447", "#F98652", "#FFFDF8"],
            water: ["#1E3428", "#29443A", "#3A5E4A"]
          };
    const { off, cols, rows, cell, glyph } = newBackdropGrid(width, height, cellPx, dpr, pal);

    const BANK = pondBankY(width);
    const bankTop = (nx) => BANK - 0.115 + 0.03 * Math.sin(nx * 3.3 + 1);
    const tulipColor = (gx, gy) => sc.tulips[Math.floor(cellHash(gx * 7 + 3, gy * 13 + 1) * sc.tulips.length)];

    for (let gy = 0; gy < rows; gy++) {
      const ny = (gy + 0.5) / rows;
      for (let gx = 0; gx < cols; gx++) {
        const nx = (gx + 0.5) / cols;
        const h = cellHash(gx + 313, gy + 911);
        const b = bayer(gx, gy);
        const bTop = bankTop(nx);

        // 1) Willow frame: canopy on top, hanging strands, bushes behind the bank; airy middle keeps the page light
        if (ny < bTop) {
          if (nx > 0.925 && nx < 0.955 + 0.01 * Math.sin(ny * 9)) {
            cell(gx, gy, sc.trunk);
            continue;
          }
          const canopyEdge = 0.1 + 0.06 * Math.sin(nx * 7 + 1) + 0.03 * Math.sin(nx * 17);
          const strand = cellHash(gx, 991);
          const strandEnd = canopyEdge + Math.max(0, strand - 0.5) * 0.7;
          const bushTop = bTop - (0.07 + 0.04 * Math.sin(nx * 5 + 2) + 0.02 * Math.sin(nx * 13));
          const isLeaf =
            (ny < canopyEdge && h < 0.88) ||
            (ny < strandEnd && h < 0.75) ||
            (ny > bushTop && h < 0.6 + (ny - bushTop) * 6);
          if (isLeaf) {
            const sun = Math.exp(-(Math.pow(nx - 0.36, 2) / 0.05 + Math.pow(ny - 0.08, 2) / 0.02)) + Math.exp(-(Math.pow(nx - 0.4, 2) / 0.06 + Math.pow(ny - bTop, 2) / 0.01));
            const shade = ny > bushTop ? 0.25 : 0.45;
            const idx = clamp(Math.floor((sun * 0.7 + shade + h * 0.25 + (b - 0.5) * 0.35) * 5) - 1, 0, 4);
            cell(gx, gy, sc.leaf[idx]);
            if (h > 0.66) glyph(gx, gy, idx > 2 ? "*" : "v", sc.leaf[idx > 2 ? 1 : 3], 0.5);
          }
          continue;
        }

        // 2) Tulip bank: colorful heads on top, green blades below
        if (ny < BANK) {
          const t = (ny - bTop) / Math.max(0.01, BANK - bTop);
          if (h < 0.62 - t * 0.4) {
            cell(gx, gy, tulipColor(gx, gy));
            if (h < 0.12) glyph(gx, gy, "c", "#181620", 0.4);
          } else {
            cell(gx, gy, t * 0.6 + h * 0.4 > b ? sc.bankLeaf[0] : sc.bankLeaf[1]);
            if (h > 0.8) glyph(gx, gy, "|", sc.leaf[1], 0.5);
          }
          continue;
        }

        // 3) Mirror water: vertical tulip reflections fading with depth + ripple lines
        const wt = (ny - BANK) / (1 - BANK);
        const reflect = cellHash(gx, 77) < 0.55 && wt < 0.75 && gy % 2 === 0 && (1 - wt) * 0.9 > b;
        if (reflect) {
          cell(gx, gy, tulipColor(gx, 5));
          glyph(gx, gy, "~", sc.water[0], 0.45);
        } else {
          cell(gx, gy, wt < 0.12 && h > 0.4 ? sc.water[2] : h > 0.5 + wt * 0.3 ? sc.water[1] : sc.water[0]);
          if (h > 0.9) glyph(gx, gy, "-", "#FFF8F3", 0.3);
        }
      }
    }
    return off;
  }

  /* Drifting Sunset Pixel-Dither Cloud Puffs (rendered dynamically at 60fps) */
  const SKY_CLOUDS = [
    { nx: 0.14, ny: 0.12, rx: 0.13, ry: 0.055, spd: 0.0045 },
    { nx: 0.48, ny: 0.09, rx: 0.16, ry: 0.062, spd: 0.0032 },
    { nx: 0.80, ny: 0.11, rx: 0.15, ry: 0.058, spd: 0.0038 },
    { nx: 0.31, ny: 0.18, rx: 0.10, ry: 0.040, spd: 0.0052 }
  ];

  /* Rolling-hills poppy meadow: a few foreground blooms so the hills stay visible */
  const HILLS_BED = [
    { species: "rose",     nx: 0.07, ny: 0.80, sc: 0.46, delay: 0.10, botOff: -0.01, depth: 1.0 },
    { species: "magnolia", nx: 0.20, ny: 0.86, sc: 0.40, delay: 0.24, botOff:  0.00, depth: 0.95 },
    { species: "hibiscus", nx: 0.33, ny: 0.90, sc: 0.36, delay: 0.34, botOff:  0.00, depth: 0.9 },
    { species: "hibiscus", nx: 0.66, ny: 0.89, sc: 0.38, delay: 0.30, botOff:  0.00, depth: 0.9 },
    { species: "rose",     nx: 0.80, ny: 0.84, sc: 0.44, delay: 0.18, botOff:  0.01, depth: 1.0 },
    { species: "magnolia", nx: 0.93, ny: 0.79, sc: 0.46, delay: 0.06, botOff:  0.01, depth: 1.0 }
  ];

  /* Tulip pond: blooms rooted on the bank (bot), mirrored in the water */
  const POND_BED = [
    { species: "tulip",      nx: 0.05, ny: 0.60, sc: 0.44, delay: 0.04, botOff: 0, depth: 0.7, bot: POND_BANK_Y },
    { species: "magnolia",   nx: 0.16, ny: 0.63, sc: 0.38, delay: 0.20, botOff: 0, depth: 0.6, bot: POND_BANK_Y },
    { species: "tulip",      nx: 0.26, ny: 0.59, sc: 0.42, delay: 0.12, botOff: 0, depth: 0.7, bot: POND_BANK_Y },
    { species: "calla_lily", nx: 0.37, ny: 0.63, sc: 0.35, delay: 0.30, botOff: 0, depth: 0.6, bot: POND_BANK_Y },
    { species: "tulip",      nx: 0.63, ny: 0.60, sc: 0.40, delay: 0.26, botOff: 0, depth: 0.7, bot: POND_BANK_Y },
    { species: "rose",       nx: 0.74, ny: 0.63, sc: 0.36, delay: 0.16, botOff: 0, depth: 0.6, bot: POND_BANK_Y },
    { species: "tulip",      nx: 0.85, ny: 0.59, sc: 0.43, delay: 0.08, botOff: 0, depth: 0.7, bot: POND_BANK_Y },
    { species: "calla_lily", nx: 0.95, ny: 0.62, sc: 0.39, delay: 0.22, botOff: 0, depth: 0.6, bot: POND_BANK_Y }
  ];

  /* Big summer cumulus for the hills sky */
  const HILL_CLOUDS = [
    { nx: 0.10, ny: 0.13, rx: 0.17, ry: 0.080, spd: 0.0026 },
    { nx: 0.52, ny: 0.10, rx: 0.20, ry: 0.085, spd: 0.0020 },
    { nx: 0.86, ny: 0.17, rx: 0.15, ry: 0.070, spd: 0.0031 },
    { nx: 0.33, ny: 0.27, rx: 0.13, ry: 0.050, spd: 0.0036 }
  ];

  /* The three landing slides; they cross-fade every SCENE_HOLD_MS while the landing is open */
  const LANDING_SCENES = [
    { id: "alpine", bed: GARDEN_BED, build: buildAlpineBackdropCanvas, clouds: SKY_CLOUDS, cloudMaxY: 0.34, water: [0.505, 0.592] },
    { id: "hills", bed: HILLS_BED, build: buildHillsBackdropCanvas, clouds: HILL_CLOUDS, cloudMaxY: 0.38, water: null },
    { id: "pond", bed: POND_BED, build: buildPondBackdropCanvas, clouds: null, bankY: pondBankY, ducks: true }
  ];
  const SCENE_HOLD_MS = 12000;
  const SCENE_FADE_MS = 1800;
  const MORPH_MS = 1650; // live species-to-species transformation in the Studio
  const MORPH_STAGGER = 0.38; // share of MORPH_MS over which pixels set off one after another
  const SETTLE_MS = 1100; // after a morph, ease from the frozen pose back into the live sway
  const specimenKey = (o) => `${o.species}|${o.roseColor}|${o.species === "bouquet_mix" ? o.bouquetItems.join(",") : ""}`;

  /* Tiny pixel duck (faces right): H head, W eye stripe, O beak, C chest, B body, T tail */
  const DUCK_SPRITE = [
    "......HH..",
    ".....HWHO.",
    "......HC..",
    ".T..BBBCC.",
    "TBBBBOOBC.",
    ".BBBBBBBB."
  ];
  const DUCK_COLORS = { H: "#3B2A24", W: "#FFFDF8", O: "#F98652", C: "#7A4A8C", B: "#B8743A", T: "#5A3A2A" };

  /* Modular Pixel-Heart Logo Matrix (exact 9x9 layout matching brand mark) */
  const LOGO_HEART_CELLS = [
    [2,0],[6,0],
    [1,1],[3,1],[5,1],[6,1],[7,1],
    [0,2],[2,2],[3,2],[4,2],[6,2],[8,2],
    [2,3],[5,3],[7,3],
    [0,4],[1,4],[3,4],[5,4],[7,4],[8,4],
    [1,5],[4,5],[6,5],
    [2,6],[3,6],[6,6],
    [3,7],[5,7],
    [4,8]
  ];

  const LOGO_HEART_RED_CELLS = new Set(["2,0", "8,2", "4,5"]);

  function drawBrandHeartOnCanvas(ctx, x, y, size, color, redColor = "#E63950") {
    const u = size / 9;
    const r = u * 0.28;
    const has = new Set(LOGO_HEART_CELLS.map(([cx, cy]) => `${cx},${cy}`));
    ctx.save();
    for (const [cx, cy] of LOGO_HEART_CELLS) {
      const key = `${cx},${cy}`;
      const isRed = LOGO_HEART_RED_CELLS.has(key);
      const px = x + cx * u;
      const py = y + cy * u;
      const w = u * 0.92;
      const h = u * 0.92;
      ctx.fillStyle = isRed ? redColor : color;
      ctx.beginPath();
      ctx.roundRect(px + u * 0.04, py + u * 0.04, w, h, r);
      ctx.fill();
      if (!isRed) {
        if (has.has(`${cx + 1},${cy}`) && !LOGO_HEART_RED_CELLS.has(`${cx + 1},${cy}`)) {
          ctx.fillRect(px + u * 0.5, py + u * 0.04, u * 0.55, h);
        }
        if (has.has(`${cx},${cy + 1}`) && !LOGO_HEART_RED_CELLS.has(`${cx},${cy + 1}`)) {
          ctx.fillRect(px + u * 0.04, py + u * 0.5, w, u * 0.55);
        }
      }
    }
    ctx.restore();
  }

  /* ==========================================================================
     MAIN FLORA ENGINE CLASS
     ========================================================================== */
  class FloraEngine {
    constructor(canvas, options = {}) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d", { alpha: false });
      this.species = options.species || "rose";
      this.roseColor = options.roseColor === "black" ? "black" : "classic";
      this.bouquetItems = options.bouquetItems || ["rose", "tulip", "hyacinth"];
      this.palette = options.palette || "botanical";
      this.viewMode = options.viewMode || "focus"; // "garden" | "focus"
      this.onBloomComplete = options.onBloomComplete || null;
      this.onBloomProgress = options.onBloomProgress || null;

      this.width = 0;
      this.height = 0;
      this.dpr = 1;
      this.cellPx = 9;
      this.cols = 0;
      this.rows = 0;
      this.centerBiasX = 0.5;
      this.targetCenterBiasX = 0.5;
      this.centerBiasY = 0.43;
      this.targetCenterBiasY = 0.43;
      this.focusScaleMul = 1.0;
      this.targetFocusScaleMul = 1.0;

      // Smooth camera transition between Panoramic Garden (0) and Macro Close-Up (1)
      this.zoomT = this.viewMode === "garden" ? 0 : 1;
      this.targetZoomT = this.zoomT;

      this.atlases = new Map();
      this.backdrops = new Map();
      this.particles = [];
      this.mouseTrail = [];
      this.lastTrailX = -9999;
      this.lastTrailY = -9999;
      this.pointer = { x: -9999, y: -9999, nx: 0, ny: 0, targetNx: 0, targetNy: 0, vx: 0, smoothVx: 0, lastX: -9999 };
      this.wave = { active: false, start: 0, radius: -1, alpha: 0 };
      this.sceneSprings = LANDING_SCENES.map((sc) => sc.bed.map(() => ({ angle: 0, vel: 0 })));
      this.sceneIdx = 0;
      this.sceneFrom = 0;
      this.sceneSwitchAt = performance.now();

      // Occasional visiting pixel-matrix bumblebee for the landing garden
      this.bee = {
        active: false,
        nextTime: performance.now() + 2800,
        startTime: 0,
        duration: 8200,
        dir: 1,
        targetNx: 0.25,
        targetNy: 0.80,
        lastPollenMs: 0
      };

      this.gardenStart = performance.now();
      this.bloomStart = performance.now();
      this.bloomCompleteFired = false;
      this.burstFired = false;
      this.rafId = null;

      this._bindEvents();
      this.resize();
      this.start();
    }

    _bindEvents() {
      window.addEventListener("resize", () => this.resize());
      this.canvas.addEventListener("pointermove", (e) => {
        if (this.pointer.lastX > -9000) {
          this.pointer.vx = clamp((e.clientX - this.pointer.lastX) * 0.015, -0.25, 0.25);
        }
        this.pointer.lastX = e.clientX;
        this.pointer.x = e.clientX;
        this.pointer.y = e.clientY;
        this.pointer.targetNx = (e.clientX / Math.max(1, this.width) - 0.5) * 2;
        this.pointer.targetNy = (e.clientY / Math.max(1, this.height) - 0.5) * 2;

        // Spawn delicate luminous pixel-pollen trail following mouse movement
        const td = Math.hypot(e.clientX - this.lastTrailX, e.clientY - this.lastTrailY);
        if (td > 20) {
          this.lastTrailX = e.clientX;
          this.lastTrailY = e.clientY;
          const colors =
            this.palette === "lavender_coral"
              ? ["#B996FC", "#F98652", "#A3F024", "#161519"]
              : ["#FFD447", "#B996FC", "#F46878", "#9EEB26", "#F98652"];
          const shapes = ["sq", "plus", "dot"];
          this.mouseTrail.push({
            x: e.clientX + (Math.random() - 0.5) * 10,
            y: e.clientY + (Math.random() - 0.5) * 10,
            vx: (Math.random() - 0.5) * 16 + this.pointer.vx * 36,
            vy: -12 - Math.random() * 18,
            life: 1,
            decay: 1.05 + Math.random() * 0.55,
            color: colors[Math.floor(Math.random() * colors.length)],
            shape: shapes[Math.floor(Math.random() * shapes.length)],
            size: 0.55 + Math.random() * 0.45
          });
          if (this.mouseTrail.length > 48) this.mouseTrail.shift();
        }
      });
      this.canvas.addEventListener("pointerleave", () => {
        this.pointer.x = -9999;
        this.pointer.y = -9999;
        this.pointer.lastX = -9999;
        this.pointer.targetNx = 0;
        this.pointer.targetNy = 0;
      });
      this.lastTouchMs = 0;
      this.canvas.addEventListener("touchstart", (e) => {
        this.lastTouchMs = performance.now();
        for (let i = 0; i < e.changedTouches.length; i++) {
          const tc = e.changedTouches[i];
          this.triggerPulse(tc.clientX, tc.clientY);
          this.pointer.x = tc.clientX;
          this.pointer.y = tc.clientY;
        }
      }, { passive: true });
      this.canvas.addEventListener("touchmove", (e) => {
        const colors =
          this.palette === "lavender_coral"
            ? ["#B996FC", "#F98652", "#A3F024", "#E63950"]
            : ["#FFD447", "#B996FC", "#F46878", "#9EEB26", "#F98652"];
        for (let i = 0; i < e.touches.length; i++) {
          const tc = e.touches[i];
          this.pointer.x = tc.clientX;
          this.pointer.y = tc.clientY;
          this.pointer.targetNx = (tc.clientX / Math.max(1, this.width) - 0.5) * 2;
          this.pointer.targetNy = (tc.clientY / Math.max(1, this.height) - 0.5) * 2;
          if (Math.random() < 0.45) {
            this.mouseTrail.push({
              x: tc.clientX + (Math.random() - 0.5) * 10,
              y: tc.clientY + (Math.random() - 0.5) * 10,
              vx: (Math.random() - 0.5) * 18,
              vy: -14 - Math.random() * 18,
              life: 1,
              decay: 1.05 + Math.random() * 0.5,
              color: colors[Math.floor(Math.random() * colors.length)],
              shape: Math.random() < 0.5 ? "dot" : "plus",
              size: 0.65 + Math.random() * 0.4
            });
            if (this.mouseTrail.length > 64) this.mouseTrail.shift();
          }
        }
      }, { passive: true });
      this.canvas.addEventListener("click", (e) => {
        if (performance.now() - this.lastTouchMs < 450) return;
        this.triggerPulse(e.clientX, e.clientY);
      });
    }

    resize() {
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = Math.round(this.width * this.dpr);
      this.canvas.height = Math.round(this.height * this.dpr);

      // Slightly higher resolution matrix for richer detail while staying 60fps
      const minDim = Math.min(this.width, this.height);
      this.cellPx = clamp(Math.round(minDim / 108), 6, 8);
      this.cols = Math.ceil(this.width / this.cellPx);
      this.rows = Math.ceil(this.height / this.cellPx);
      this.atlases.clear();
      this.backdrops.clear();
    }

    getSceneBackdrop(scene) {
      const key = `${scene.id}|${this.width}x${this.height}|${this.cellPx}|${this.dpr}|${this.palette}`;
      let bd = this.backdrops.get(key);
      if (!bd) {
        bd = scene.build(this.width, this.height, this.cellPx, this.dpr, this.palette);
        this.backdrops.set(key, bd);
      }
      return bd;
    }

    getAtlas(speciesId, customCellPx = null, customDpr = null, customPalette = null) {
      const cPx = customCellPx || this.cellPx;
      const d = customDpr || this.dpr;
      const pal = customPalette || this.palette;
      const key = `${speciesId}|${pal}|${cPx}|${d}`;
      if (!this.atlases.has(key)) {
        this.atlases.set(key, buildSpeciesAtlas(speciesId, pal, cPx, d));
      }
      return this.atlases.get(key);
    }

    setViewMode(mode, { replay = true } = {}) {
      this.viewMode = mode;
      this.targetZoomT = mode === "garden" ? 0 : 1;
      if (mode === "focus" && replay) {
        this.replayBloom();
        this.spawnBurst(this.width * this.targetCenterBiasX, this.height * 0.45, 22);
      }
    }

    setConfig({ species, bouquetItems, palette, roseColor, replay = false, centerBiasX }) {
      const prev = { species: this.species, roseColor: this.roseColor, bouquetItems: this.bouquetItems.slice() };
      let changed = false;
      if (species && species !== this.species) {
        this.species = species;
        changed = true;
      }
      if (roseColor && (roseColor === "black" || roseColor === "classic")) {
        this.roseColor = roseColor;
      }
      if (Array.isArray(bouquetItems)) {
        this.bouquetItems = bouquetItems.slice(0, 3);
        changed = true;
      }
      if (palette && palette !== this.palette) {
        this.palette = palette;
        this.atlases.clear();
      }
      if (typeof centerBiasX === "number") {
        this.targetCenterBiasX = centerBiasX;
      }
      if ((replay || changed) && this.viewMode === "focus") {
        // A fully bloomed flower morphs into the new design instead of regrowing from zero
        // Morph as soon as a flower is on screen, even mid-bloom; the old one keeps the growth stage it had
        const now = performance.now();
        const shown = this.zoomT > 0.9 && now - this.bloomStart > 450;
        if (shown && specimenKey(prev) !== specimenKey(this)) {
          this.morph = { from: { ...prev, elapsed: (now - this.bloomStart) / 1000 }, start: now };
          this.bloomStart = now - 6000; // the new flower arrives fully open
          this.bloomCompleteFired = true;
          this.burstFired = true;
          this.spawnBurst(this.width * this.centerBiasX, this.height * this.centerBiasY, 14);
        } else {
          this.replayBloom();
        }
      }
    }

    setCenterBiasX(bias) {
      this.targetCenterBiasX = bias;
    }

    setFocusFraming({ biasX = 0.5, biasY = 0.43, scaleMul = 1.0 } = {}) {
      this.targetCenterBiasX = biasX;
      this.targetCenterBiasY = biasY;
      this.targetFocusScaleMul = scaleMul;
    }

    /* Live transformation: every pixel of the old flower travels and settles into a cell of the new one */
    _drawMorph(ctx, args, now) {
      const mo = this.morph;
      const t = clamp((now - mo.start) / MORPH_MS, 0, 1);
      if (!mo.parts) this._buildMorph(ctx, args);
      if (t >= 1 || !mo.parts.length) {
        this.morph = null;
        this.settle = { pose: mo.pose, start: now };
        this._drawSpecimenSet(ctx, args);
        if (this.onBloomComplete) this.onBloomComplete();
        return;
      }
      const { srcA: a, srcB: b, st } = mo;
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const base = ctx.globalAlpha;
      for (const p of mo.parts) {
        const lt = clamp((t - p.delay) / (1 - MORPH_STAGGER), 0, 1);
        const e = lt < 0.5 ? 4 * lt * lt * lt : 1 - Math.pow(-2 * lt + 2, 3) / 2; // easeInOutCubic
        const arc = Math.sin(e * Math.PI);
        // Polar path around the bloom heart: pixels swirl and swell slightly like petals unfurling
        const ang = p.a0 + p.da * e;
        const rad = lerp(p.r0, p.r1, e) * (1 + 0.08 * arc);
        // whole device pixels: crisp tiles that land exactly on the cells the live flower uses
        const x = Math.round(mo.cx + Math.cos(ang) * rad - st * 0.5 + p.wx * arc);
        const y = Math.round(mo.cy + Math.sin(ang) * rad - st * 0.5 + p.wy * arc);
        // Colour/glyph blends from the old flower to the new one mid-flight
        const mix = clamp((e - 0.3) / 0.4, 0, 1);
        if (mix < 1) {
          ctx.globalAlpha = base * (1 - mix);
          ctx.drawImage(a, p.ax, p.ay, st, st, x, y, st, st);
        }
        if (mix > 0) {
          ctx.globalAlpha = base * mix;
          ctx.drawImage(b, p.bx, p.by, st, st, x, y, st, st);
        }
      }
      ctx.restore();
    }

    _buildMorph(ctx, args) {
      const mo = this.morph;
      const W = this.canvas.width;
      const H = this.canvas.height;
      const st = Math.max(7, Math.round(this.cellPx * this.dpr)); // same stride the tile atlas uses
      if (!this.morphBufs || this.morphBufs.a.width !== W || this.morphBufs.a.height !== H) {
        const mk = () => Object.assign(document.createElement("canvas"), { width: W, height: H });
        this.morphBufs = { a: mk(), b: mk() };
      }
      const { a, b } = this.morphBufs;
      const xf = ctx.getTransform();
      const snap = (cv, spec) => {
        const c = cv.getContext("2d");
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.clearRect(0, 0, W, H);
        c.setTransform(xf);
        this._drawSpecimenSet(c, { ...args, ...spec });
        c.setTransform(1, 0, 0, 1, 0, 0);
      };
      snap(a, mo.from);
      snap(b, {});

      // Occupied cells of each snapshot, scanned only around the specimen
      const cx = args.fx * this.dpr;
      const cy = args.fy * this.dpr;
      const span = args.R * this.dpr * 2.3;
      const gx0 = Math.max(0, Math.floor((cx - span) / st));
      const gx1 = Math.min(Math.floor(W / st) - 1, Math.ceil((cx + span) / st));
      const gy0 = Math.max(0, Math.floor((cy - span) / st));
      const gy1 = Math.floor(H / st) - 1;
      const bw = (gx1 - gx0 + 1) * st;
      const bh = (gy1 - gy0 + 1) * st;
      const cells = (cv) => {
        if (bw <= 0 || bh <= 0) return [];
        const d = cv.getContext("2d").getImageData(gx0 * st, gy0 * st, bw, bh).data;
        const out = [];
        for (let gy = gy0; gy <= gy1; gy++) {
          for (let gx = gx0; gx <= gx1; gx++) {
            const ly = Math.floor((gy - gy0) * st + st * 0.5);
            const lx = (gx - gx0) * st;
            // bars/dots leave the exact centre empty, so probe three spots per cell
            if (d[(ly * bw + lx + Math.floor(st * 0.3)) * 4 + 3] || d[(ly * bw + lx + Math.floor(st * 0.5)) * 4 + 3] || d[(ly * bw + lx + Math.floor(st * 0.72)) * 4 + 3]) {
              const px = gx * st;
              const py = gy * st;
              const ang = Math.atan2(py - cy, px - cx);
              out.push({ x: px, y: py, k: Math.floor(((ang + Math.PI) / (Math.PI * 2)) * 40) * 1e6 + Math.hypot(px - cx, py - cy) });
            }
          }
        }
        return out.sort((p, q) => p.k - q.k);
      };
      const A = cells(a);
      const B = cells(b);
      mo.st = st;
      mo.pose = { fx: args.fx, fy: args.fy, sway: args.sway, stemBotY: args.stemBotY };
      // getImageData leaves a/b CPU-backed; fresh copies keep thousands of per-pixel draws on the GPU
      const copy = (cv) => { const c = Object.assign(document.createElement("canvas"), { width: W, height: H }); c.getContext("2d").drawImage(cv, 0, 0); return c; };
      mo.srcA = copy(a);
      mo.srcB = copy(b);
      mo.parts = [];
      if (!A.length || !B.length) return;
      // Pair pixels by angle-then-radius order so they flow to the matching part of the new flower
      const N = Math.max(A.length, B.length);
      const polar = (q) => [Math.atan2(q.y + st * 0.5 - cy, q.x + st * 0.5 - cx), Math.hypot(q.x + st * 0.5 - cx, q.y + st * 0.5 - cy)];
      let maxR = 1;
      for (const q of B) maxR = Math.max(maxR, polar(q)[1]);
      mo.cx = cx;
      mo.cy = cy;
      for (let i = 0; i < N; i++) {
        const pa = A[Math.floor((i * A.length) / N)];
        const pb = B[Math.floor((i * B.length) / N)];
        const [a0, r0] = polar(pa);
        const [a1, r1] = polar(pb);
        let da = a1 - a0;
        if (da > Math.PI) da -= Math.PI * 2;
        if (da < -Math.PI) da += Math.PI * 2;
        mo.parts.push({
          ax: pa.x, ay: pa.y, bx: pb.x, by: pb.y, a0, r0, r1, da,
          // the heart of the new flower settles first, then the rest ripples outward
          delay: ((r1 / maxR) * 0.65 + cellHash(i, 7) * 0.35) * MORPH_STAGGER,
          wx: (cellHash(i, 11) - 0.5) * st * 2.5,
          wy: (cellHash(i, 13) - 0.5) * st * 2.5
        });
      }
    }

    replayBloom() {
      this.morph = null;
      this.settle = null;
      this.bloomStart = performance.now();
      this.bloomCompleteFired = false;
      this.burstFired = false;
    }

    triggerPulse(x, y) {
      this.wave = { active: true, start: performance.now(), radius: 0, alpha: 1 };
      this.spawnBurst(x, y, 14);
    }

    spawnBurst(x, y, count = 16) {
      const choices = ["amb_sq", "cross_hi", "p1_dot", "p3_x", "cross_ink", "dot_md"];
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 22 + Math.random() * 72;
        this.particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 14,
          life: 1,
          decay: 0.44 + Math.random() * 0.42,
          tile: choices[Math.floor(Math.random() * choices.length)]
        });
      }
    }

    start() {
      if (this.rafId) return;
      const tick = (now) => {
        this.render(now);
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }

    _drawSpecimenSet(ctx, params) {
      const {
        species, bouquetItems, roseColor, fx, fy, R, stemBotY, elapsed, sway,
        shimmerTick, cellPx, cols, rows, cursorX, cursorY, wave, dpr, palette
      } = params;

      const resolvedRoseColor = roseColor || this.roseColor || "classic";
      const effectiveSpecies = species === "rose" && resolvedRoseColor === "black" ? "black_rose" : species;
      const primarySpecies = effectiveSpecies === "bouquet_mix" ? (bouquetItems[0] || "rose") : effectiveSpecies;
      const ambAtlas = this.getAtlas(primarySpecies, cellPx, dpr, palette);

      if (effectiveSpecies === "bouquet_mix") {
        const items = (bouquetItems && bouquetItems.length ? bouquetItems : ["rose", "tulip", "hyacinth"]).slice(0, 3);
        const count = items.length;
        const layouts =
          count === 1
            ? [{ ox: 0, oy: 0, scale: 1.0, delay: 0, botOff: 0 }]
            : count === 2
              ? [
                  { ox: -0.68, oy: 0.08, scale: 0.78, delay: 0.0, botOff: 0.06 },
                  { ox:  0.68, oy: 0.04, scale: 0.80, delay: 0.25, botOff: -0.06 }
                ]
              : [
                  { ox: -0.82, oy:  0.14, scale: 0.72, delay: 0.12, botOff: 0.05 },
                  { ox:  0.82, oy:  0.14, scale: 0.72, delay: 0.26, botOff: -0.05 },
                  { ox:  0.00, oy: -0.14, scale: 0.80, delay: 0.00, botOff: 0.00 }
                ];

        for (let i = 0; i < count; i++) {
          const spId = SPECIES_RENDERERS[items[i]] ? items[i] : "rose";
          const ly = layouts[i];
          const atlas = this.getAtlas(spId, cellPx, dpr, palette);
          SPECIES_RENDERERS[spId](ctx, atlas, {
            fx: fx + R * ly.ox,
            fy: fy + R * ly.oy,
            R: R * ly.scale,
            stemBotX: fx + R * ly.botOff,
            stemBotY,
            elapsed: Math.max(0, elapsed - ly.delay),
            sway: sway + ly.ox * 0.03,
            shimmerTick,
            cellPx,
            cols,
            rows,
            cursorX,
            cursorY,
            wave
          });
        }

        if (count > 1 && elapsed > 0.6) {
          const knotY = Math.round(lerp(stemBotY, fy + R * 0.4, 0.24) / cellPx);
          const knotX = Math.round(fx / cellPx);
          for (let dx = -3; dx <= 3; dx++) {
            const gx = knotX + dx;
            if (gx >= 0 && gx < cols && knotY >= 0 && knotY < rows) {
              drawTileAt(ctx, ambAtlas, gx, knotY, Math.abs(dx) === 3 ? "cross_hi" : "ink_1");
            }
          }
        }
      } else {
        const renderer = SPECIES_RENDERERS[effectiveSpecies] || SPECIES_RENDERERS.rose;
        const atlas = this.getAtlas(effectiveSpecies, cellPx, dpr, palette);
        renderer(ctx, atlas, {
          fx,
          fy,
          R,
          stemBotX: fx,
          stemBotY,
          elapsed,
          sway,
          shimmerTick,
          cellPx,
          cols,
          rows,
          cursorX,
          cursorY,
          wave
        });
      }
    }

    /* High-Resolution Vertical Instagram Frame Renderer (PNG & Video Recorder) */
    renderIGFrame(outCanvas, opts = {}) {
      const ctx = outCanvas.getContext("2d", { alpha: false });
      const W = outCanvas.width;
      const H = outCanvas.height;
      const pal = PALETTES[opts.palette || this.palette] || PALETTES.botanical;
      const species = opts.species || this.species;
      const roseColor = opts.roseColor || this.roseColor || "classic";
      const bouquetItems = opts.bouquetItems || this.bouquetItems;
      const elapsed = typeof opts.elapsed === "number" ? opts.elapsed : 5.2;
      const cellPx = Math.max(10, Math.round(W / 76));
      const cols = Math.ceil(W / cellPx);
      const rows = Math.ceil(H / cellPx);

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, W, H);

      if ((opts.palette || this.palette) === "cyanotype") {
        ctx.save();
        ctx.strokeStyle = "rgba(76, 232, 255, 0.08)";
        ctx.lineWidth = 1.5;
        const step = cellPx * 6;
        ctx.beginPath();
        for (let x = step; x < W; x += step) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
        for (let y = step; y < H; y += step) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
        ctx.stroke();
        ctx.restore();
      }

      const primarySp =
        species === "bouquet_mix"
          ? (bouquetItems[0] || "rose")
          : species === "rose" && roseColor === "black"
            ? "black_rose"
            : species;
      const ambAtlas = this.getAtlas(primarySp, cellPx, 1, pal.id);

      // Ambient IG micro-dot matrices & marks
      const igDots = [
        { nx: 0.06, ny: 0.11, cols: 5, rows: 5 },
        { nx: 0.80, ny: 0.14, cols: 5, rows: 3 },
        { nx: 0.07, ny: 0.81, cols: 5, rows: 4 },
        { nx: 0.80, ny: 0.82, cols: 5, rows: 4 }
      ];
      igDots.forEach((dg) => {
        const gx0 = Math.round((dg.nx * W) / cellPx);
        const gy0 = Math.round((dg.ny * H) / cellPx);
        for (let r = 0; r < dg.rows; r++) {
          for (let c = 0; c < dg.cols; c++) {
            const gx = gx0 + c * 2;
            const gy = gy0 + r * 2;
            if (gx >= 0 && gx < cols && gy >= 0 && gy < rows) {
              drawTileAt(ctx, ambAtlas, gx, gy, "dot_sm");
            }
          }
        }
      });

      const igMarks = [
        { nx: 0.16, ny: 0.24, tile: "cross_hi" },
        { nx: 0.86, ny: 0.28, tile: "cross_ink" },
        { nx: 0.12, ny: 0.62, tile: "amb_sq" },
        { nx: 0.88, ny: 0.60, tile: "cross_hi" }
      ];
      igMarks.forEach((m) => {
        const gx = Math.round((m.nx * W) / cellPx);
        const gy = Math.round((m.ny * H) / cellPx);
        if (gx >= 0 && gx < cols && gy >= 0 && gy < rows) {
          drawTileAt(ctx, ambAtlas, gx, gy, m.tile);
        }
      });

      // Top subtle spec code (localized ES / EN)
      const spObj = SPECIES_CATALOG.find((s) => s.id === species) || SPECIES_CATALOG[0];
      const codeLabel =
        species === "rose" && roseColor === "black"
          ? (opts.lang === "en" ? "FLORA-01 // BLACK ROSE" : "FLORA-01 // ROSA NEGRA")
          : (opts.lang === "en" ? (spObj.codeEn || spObj.code) : (spObj.codeEs || spObj.code));
      ctx.save();
      ctx.fillStyle = pal.inkSoft;
      ctx.globalAlpha = 0.65;
      ctx.font = `500 ${Math.round(W * 0.020)}px "IBM Plex Mono", monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(codeLabel, W * 0.5, H * 0.068);
      ctx.restore();

      // Main Blooming Flower / Bouquet in portrait framing
      const includeQuote = Boolean(opts.includeQuote && (opts.salutation || opts.message));
      const fy = includeQuote ? H * 0.36 : H * 0.43;
      const R = W * (species === "bouquet_mix" ? 0.30 : 0.34);
      const stemBotY = includeQuote ? H * 0.66 : H * 0.82;
      const sway = Math.sin(elapsed * 1.15) * 0.022;

      this._drawSpecimenSet(ctx, {
        species,
        roseColor,
        bouquetItems,
        fx: W * 0.5,
        fy,
        R,
        stemBotY,
        elapsed,
        sway,
        shimmerTick: Math.floor(elapsed * 3.5),
        cellPx,
        cols,
        rows,
        cursorX: -9999,
        cursorY: -9999,
        wave: { radius: -1, alpha: 0 },
        dpr: 1,
        palette: pal.id
      });

      // Optional romantic excerpt card in lower third
      if (includeQuote) {
        const sal = (opts.salutation || "").trim();
        const firstPara = (opts.message || "").split(/\n\s*\n/)[0]?.trim() || "";
        const excerpt = firstPara.length > 155 ? firstPara.slice(0, 152).trim() + "…" : firstPara;
        const sender = (opts.senderName || "").trim();

        ctx.save();
        ctx.textAlign = "center";
        ctx.fillStyle = pal.ink;

        // Subtle divider
        ctx.globalAlpha = 0.25;
        ctx.fillRect(W * 0.36, H * 0.70, W * 0.28, 1.5);
        ctx.globalAlpha = 1;

        let curY = H * 0.745;
        if (sal) {
          ctx.font = `500 ${Math.round(W * 0.048)}px "Familjen Grotesk", sans-serif`;
          ctx.fillText(sal, W * 0.5, curY);
          curY += W * 0.062;
        }
        if (excerpt) {
          ctx.font = `400 ${Math.round(W * 0.030)}px "Literata", Georgia, serif`;
          ctx.fillStyle = pal.ink;
          const maxLineW = W * 0.76;
          const words = excerpt.split(/\s+/);
          let line = "";
          const lines = [];
          for (const word of words) {
            const test = line ? `${line} ${word}` : word;
            if (ctx.measureText(test).width > maxLineW && line) {
              lines.push(line);
              line = word;
            } else {
              line = test;
            }
          }
          if (line) lines.push(line);
          lines.slice(0, 4).forEach((ln) => {
            ctx.fillText(ln, W * 0.5, curY);
            curY += W * 0.046;
          });
        }
        if (sender) {
          ctx.fillStyle = pal.inkSoft;
          ctx.font = `italic 400 ${Math.round(W * 0.026)}px "IBM Plex Mono", monospace`;
          ctx.fillText(`— ${sender}`, W * 0.5, curY + W * 0.025);
        }
        ctx.restore();
      }

      // Very subtle tasteful `gardencode` watermark at bottom margin
      ctx.save();
      const wmColor = pal.ink;
      const wmY = H * 0.946;
      const heartSz = Math.round(W * 0.026);
      const fontSz = Math.round(W * 0.020);
      ctx.font = `500 ${fontSz}px "IBM Plex Mono", monospace`;
      const label = "Gardencode";
      const textW = ctx.measureText(label).width;
      const gap = Math.round(W * 0.012);
      const totalW = heartSz + gap + textW;
      const startX = (W - totalW) * 0.5;

      ctx.globalAlpha = 0.36;
      drawBrandHeartOnCanvas(ctx, startX, wmY - heartSz * 0.52, heartSz, wmColor);
      ctx.fillStyle = wmColor;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(label, startX + heartSz + gap, wmY);
      ctx.restore();
    }

    /* Ultra-High-Quality Text-Free Mobile Wallpaper (1440x3120, subtle isotype ONLY at bottom) */
    renderWallpaperFrame(outCanvas, opts = {}) {
      const ctx = outCanvas.getContext("2d", { alpha: false });
      const W = outCanvas.width;
      const H = outCanvas.height;
      const pal = PALETTES[opts.palette || this.palette] || PALETTES.botanical;
      const species = opts.species || this.species;
      const roseColor = opts.roseColor || this.roseColor || "classic";
      const bouquetItems = opts.bouquetItems || this.bouquetItems;
      const elapsed = 5.4;
      // Ultra-crisp fine matrix cells for flagship phone wallpaper clarity
      const cellPx = Math.max(10, Math.round(W / 96));
      const cols = Math.ceil(W / cellPx);
      const rows = Math.ceil(H / cellPx);

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, W, H);

      const primarySp =
        species === "bouquet_mix"
          ? (bouquetItems[0] || "rose")
          : species === "rose" && roseColor === "black"
            ? "black_rose"
            : species;
      const ambAtlas = this.getAtlas(primarySp, cellPx, 1, pal.id);

      // Subtle atmospheric dot-matrix accents framing the wallpaper edges
      const wpDots = [
        { nx: 0.06, ny: 0.16, cols: 5, rows: 5 },
        { nx: 0.82, ny: 0.20, cols: 5, rows: 4 },
        { nx: 0.07, ny: 0.78, cols: 5, rows: 4 },
        { nx: 0.80, ny: 0.80, cols: 5, rows: 4 }
      ];
      wpDots.forEach((dg) => {
        const gx0 = Math.round((dg.nx * W) / cellPx);
        const gy0 = Math.round((dg.ny * H) / cellPx);
        for (let r = 0; r < dg.rows; r++) {
          for (let c = 0; c < dg.cols; c++) {
            const gx = gx0 + c * 2;
            const gy = gy0 + r * 2;
            if (gx >= 0 && gx < cols && gy >= 0 && gy < rows) {
              drawTileAt(ctx, ambAtlas, gx, gy, "dot_sm");
            }
          }
        }
      });

      const wpMarks = [
        { nx: 0.15, ny: 0.28, tile: "cross_hi" },
        { nx: 0.86, ny: 0.32, tile: "cross_ink" },
        { nx: 0.12, ny: 0.66, tile: "amb_sq" },
        { nx: 0.88, ny: 0.64, tile: "cross_hi" }
      ];
      wpMarks.forEach((m) => {
        const gx = Math.round((m.nx * W) / cellPx);
        const gy = Math.round((m.ny * H) / cellPx);
        if (gx >= 0 && gx < cols && gy >= 0 && gy < rows) {
          drawTileAt(ctx, ambAtlas, gx, gy, m.tile);
        }
      });

      // Center flower gracefully below phone lock-screen clock area (no text anywhere!)
      const fy = H * 0.49;
      const R = W * (species === "bouquet_mix" ? 0.31 : 0.36);
      const stemBotY = H * 0.86;

      this._drawSpecimenSet(ctx, {
        species,
        roseColor,
        bouquetItems,
        fx: W * 0.5,
        fy,
        R,
        stemBotY,
        elapsed,
        sway: 0.014,
        shimmerTick: 12,
        cellPx,
        cols,
        rows,
        cursorX: -9999,
        cursorY: -9999,
        wave: { radius: -1, alpha: 0 },
        dpr: 1,
        palette: pal.id
      });

      // ONLY the subtle modular pixel-heart isotype centered very faintly at the very bottom!
      ctx.save();
      const heartSz = Math.round(W * 0.044);
      const hx = (W - heartSz) * 0.5;
      const hy = H * 0.942 - heartSz * 0.5;
      ctx.globalAlpha = 0.22;
      drawBrandHeartOnCanvas(ctx, hx, hy, heartSz, pal.ink, "#E63950");
      ctx.restore();
    }

    /* Authentic Gardencode Pixel-Matrix WhatsApp Gift Preview (1200x630)
       Real pixel-matrix botanical plants flanking a larger centered sealed envelope
       stamped with the exact Gardencode modular pixel-heart logo! */
    renderOGGiftCard(outCanvas) {
      const ctx = outCanvas.getContext("2d", { alpha: false });
      const W = outCanvas.width;
      const H = outCanvas.height;
      const cellPx = 8;
      const cols = Math.ceil(W / cellPx);
      const rows = Math.ceil(H / cellPx);

      // 1) Cool archival paper + subtle pixel dot-matrix background
      ctx.fillStyle = "#F9FAFC";
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = "rgba(19, 20, 26, 0.09)";
      for (let y = 16; y < H; y += 24) {
        for (let x = 16; x < W; x += 24) {
          ctx.fillRect(x, y, 2, 2);
        }
      }

      // A few tiny matrix marks matching Gardencode's visual language
      const ambAtlas = this.getAtlas("rose", cellPx, 1, "botanical");
      const marks = [
        { gx: 22, gy: 8, tile: "cross_hi" },
        { gx: cols - 22, gy: 9, tile: "cross_ink" },
        { gx: 30, gy: rows - 10, tile: "amb_sq" },
        { gx: cols - 28, gy: rows - 9, tile: "cross_hi" }
      ];
      marks.forEach((m) => drawTileAt(ctx, ambAtlas, m.gx, m.gy, m.tile));

      // 3) Larger Dead-Centered Sealed Envelope (tactile crisp paper + pixel-art corner accents)
      const envW = Math.round(W * 0.56); // 672px wide — bold, prominent, centered!
      const envH = Math.round(H * 0.66); // 416px tall
      const envX = Math.round((W - envW) * 0.5);
      const envY = Math.round((H - envH) * 0.5);

      ctx.save();
      // Soft Scandinavian studio shadow beneath envelope
      ctx.shadowColor = "rgba(19, 20, 26, 0.15)";
      ctx.shadowBlur = 46;
      ctx.shadowOffsetY = 18;
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.roundRect(envX, envY, envW, envH, 18);
      ctx.fill();
      ctx.restore();

      // Subtle archival dot-grid texture inside the envelope paper
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(envX, envY, envW, envH, 18);
      ctx.clip();

      ctx.fillStyle = "rgba(19, 20, 26, 0.045)";
      for (let y = envY + 18; y < envY + envH; y += 20) {
        for (let x = envX + 18; x < envX + envW; x += 20) {
          ctx.fillRect(x, y, 1.8, 1.8);
        }
      }

      // Lower side fold creases
      ctx.strokeStyle = "rgba(19, 20, 26, 0.08)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(envX + 12, envY + envH - 10);
      ctx.lineTo(W * 0.5, envY + envH * 0.48);
      ctx.lineTo(envX + envW - 12, envY + envH - 10);
      ctx.stroke();

      // Top triangular envelope flap with subtle tonal paper shift + shadow
      ctx.save();
      ctx.shadowColor = "rgba(19, 20, 26, 0.09)";
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 6;
      ctx.fillStyle = "#F8F9FC";
      ctx.beginPath();
      ctx.moveTo(envX, envY);
      ctx.lineTo(envX + envW, envY);
      ctx.lineTo(W * 0.5, envY + envH * 0.54);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = "rgba(19, 20, 26, 0.13)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(envX, envY);
      ctx.lineTo(W * 0.5, envY + envH * 0.54);
      ctx.lineTo(envX + envW, envY);
      ctx.stroke();

      // Outer crisp paper border
      ctx.strokeStyle = "rgba(19, 20, 26, 0.14)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(envX + 1, envY + 1, envW - 2, envH - 2, 18);
      ctx.stroke();
      ctx.restore();

      // Tiny pixel sprigs tucked at the envelope corners (small and quiet, not big blooms)
      const SPRIG_COLORS = { s: "#5E8C5A", l: "#7FB069", L: "#B5D99C", b: "#B996FC", B: "#D6C4FD", r: "#E63950", c: "#F88450" };
      const SPRIGS = {
        lavender: ["....B....", "...bbb...", "....b....", "...bsb...", "....s....", "...bsb...", "....s....", "..l.s....", "..lls.L..", "....sLL..", "....s....", "..l.s....", "..lls....", "....s....", "....s...."],
        fern: ["...L...", "..LsL..", ".l.s.l.", ".lls.l.", "...sll.", ".lls...", "...sll.", ".lls...", "...sl..", "...s...", "...s...", "...s..."],
        berry: [".r...c.", ".s.r.s.", "..sss..", "...s...", ".l.s...", ".lls.l.", "...sll.", "...s...", "..ls...", "...s...", "...s..."]
      };
      const u = 10; // sprig pixel size: small, but still readable in a chat thumbnail
      // Draws a sprig with its stem base at (baseX, baseY); mirror flips it horizontally
      const drawSprig = (art, baseX, baseY, mirror = false) => {
        const w = art[0].length;
        art.forEach((line, r) => {
          [...line].forEach((ch, c) => {
            if (!SPRIG_COLORS[ch]) return;
            const col = mirror ? w - 1 - c : c;
            ctx.fillStyle = SPRIG_COLORS[ch];
            ctx.beginPath();
            ctx.roundRect(baseX + (col - (w >> 1)) * u + 1, baseY - (art.length - r) * u + 1, u - 2, u - 2, 2);
            ctx.fill();
          });
        });
      };
      const envR = envX + envW;
      const envB = envY + envH;
      // Bottom-left bouquet peeking from the envelope corner
      drawSprig(SPRIGS.lavender, envX - 28, envB + 26);
      drawSprig(SPRIGS.fern, envX + 6, envB + 34, true);
      drawSprig(SPRIGS.berry, envX + 40, envB + 22);
      // Top-right sprigs tucked behind the flap corner
      drawSprig(SPRIGS.fern, envR - 4, envY + 70);
      drawSprig(SPRIGS.lavender, envR + 30, envY + 92, true);

      // 4) Larger Centered Matte-Charcoal Wax Seal stamped with EXACT Gardencode Logo (with red dots!)
      const sealX = W * 0.5;
      const sealY = envY + envH * 0.51;
      const sealR = 68;

      ctx.save();
      ctx.shadowColor = "rgba(19, 20, 26, 0.28)";
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 10;
      ctx.fillStyle = "#16171E";
      ctx.beginPath();
      ctx.arc(sealX, sealY, sealR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Inner embossed wax rim ring
      ctx.save();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(sealX, sealY, sealR - 10, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Exact Gardencode 9x9 modular pixel-heart logo centered inside the wax seal!
      const logoSz = 74;
      drawBrandHeartOnCanvas(ctx, sealX - logoSz * 0.5, sealY - logoSz * 0.48, logoSz, "#F9FAFC", "#E63950");

      // Subtle tiny Gardencode wordmark tucked discreetly at bottom-center below envelope
      ctx.save();
      ctx.globalAlpha = 0.42;
      ctx.fillStyle = "#13141A";
      ctx.font = `500 16px "IBM Plex Mono", monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Gardencode", W * 0.5, H - 36);
      ctx.restore();
    }

    /* One landing slide: backdrop, drifting clouds, water shimmer, swaying blooms (+ ducks on the pond) */
    _drawLandingScene(ctx, idx, gardenAlpha, { gardenElapsed, minDim, isCompact, shimmerTick }) {
      if (gardenAlpha <= 0.001) return;
      const scene = LANDING_SCENES[idx];
      const bed = scene.bed;
      const springs = this.sceneSprings[idx];
      const clouds = scene.clouds || [];
      const bank = scene.bankY ? scene.bankY(this.width) : 0;
      const water = scene.bankY ? [bank + 0.01, 0.99] : scene.water;
      // 1A) Cached pixel-matrix backdrop of this slide
      const backdrop = this.getSceneBackdrop(scene);
      ctx.globalAlpha = gardenAlpha;
      ctx.drawImage(backdrop, 0, 0);

      // 1B) Drifting pastel sunset pixel clouds gliding across the upper sky
      const s = Math.max(5, Math.round(this.cellPx * this.dpr));
      const cloudColors =
        this.palette === "terminal_mono"
          ? ["#163B24", "#1F5735"]
          : this.palette === "cyanotype"
            ? ["#1E4B6E", "#2A6692"]
            : scene.id === "hills" ? ["#FFFFFF", "#E1E7F2"] : ["#FDE5DB", "#E8DCF9"];
      for (let ci = 0; ci < clouds.length; ci++) {
        const cl = clouds[ci];
        const cxNorm = ((cl.nx + gardenElapsed * cl.spd) % 1.32) - 0.16;
        const gx0 = Math.max(0, Math.floor((cxNorm - cl.rx) * this.cols));
        const gx1 = Math.min(this.cols - 1, Math.ceil((cxNorm + cl.rx) * this.cols));
        const gy0 = Math.max(0, Math.floor((cl.ny - cl.ry) * this.rows));
        const gy1 = Math.min(Math.floor(this.rows * scene.cloudMaxY), Math.ceil((cl.ny + cl.ry) * this.rows));

        for (let gy = gy0; gy <= gy1; gy++) {
          const dy = (gy / this.rows - cl.ny) / cl.ry;
          for (let gx = gx0; gx <= gx1; gx++) {
            const dx = (gx / this.cols - cxNorm) / cl.rx;
            const puff = Math.sin(dx * 3.1 + ci) * 0.22;
            const d = dx * dx + (dy - puff) * (dy - puff);
            if (d > 1) continue;
            const density = 1 - d;
            if (density > bayer(gx, gy) * 1.12) {
              ctx.fillStyle = dy < 0.05 ? cloudColors[0] : cloudColors[1];
              ctx.globalAlpha = gardenAlpha * Math.min(1, (scene.id === "hills" ? 0.8 : 0.55) + density * 0.35);
              ctx.fillRect(gx * s + 1, gy * s + 1, s - 2, s - 2);
            }
          }
        }
      }
      ctx.globalAlpha = gardenAlpha;

      // 1C) Living shimmering lake / pond ripples (horizontal sparkling reflections)
      const lakeGy0 = water ? Math.floor(this.rows * water[0]) : 1;
      const lakeGy1 = water ? Math.floor(this.rows * water[1]) : 0;
      ctx.fillStyle = this.palette === "terminal_mono" ? "#00FF66" : this.palette === "cyanotype" ? "#B5F2FF" : "#FFF8F3";
      for (let gy = lakeGy0; gy <= lakeGy1; gy++) {
        const waveShift = Math.sin(gardenElapsed * 1.45 + gy * 0.9) * 3.5;
        for (let gx = 0; gx < this.cols; gx += 3) {
          const sparkle = Math.sin(gx * 0.32 + waveShift + gy * 1.7);
          if (sparkle > 0.78) {
            ctx.globalAlpha = gardenAlpha * 0.42;
            ctx.fillRect(gx * s, gy * s + s * 0.35, s * 1.8, Math.max(1.5, s * 0.24));
          }
        }
      }
      ctx.globalAlpha = gardenAlpha;

      // 1D) 12 Layered Wildflower Specimens with silky damped spring physics when brushed by mouse!
      const gR = minDim * (isCompact ? 0.24 : 0.26);
      const gBotY = this.height + this.cellPx * 3;
      const springDt = 0.016;
      for (let i = 0; i < bed.length; i++) {
        const item = bed[i];
        const spRenderer = SPECIES_RENDERERS[item.species];
        if (!spRenderer) continue;
        const spAtlas = this.getAtlas(item.species);
        const sp = springs[i];

        // Traveling wind wave sweeping naturally across the meadow from left to right
        // On phones, pull the bed toward the center so edge blooms aren't cut off and it reads balanced
        const baseGx = this.width * (isCompact ? 0.5 + (item.nx - 0.5) * 0.8 : item.nx);
        const shift = item.bot ? bank - item.bot : 0; // bank blooms follow the responsive bank line
        const baseGy = this.height * (item.ny + shift);
        const gust =
          Math.sin(gardenElapsed * 1.02 - item.nx * 5.0) * 0.042 +
          Math.sin(gardenElapsed * 1.95 - item.nx * 9.2 + i) * 0.016 +
          Math.sin(gardenElapsed * 0.45 + i * 0.7) * 0.014;

        // Continuous smooth Gaussian-derivative mouse push + velocity breeze (zero sudden snapping!)
        let targetPush = 0;
        if (this.pointer.x > -9000) {
          const dxM = baseGx - this.pointer.x;
          const dyM = baseGy - this.pointer.y;
          const rad = minDim * 0.34;
          const d2 = dxM * dxM + dyM * dyM;
          const prox = Math.exp(-d2 / (rad * rad));
          // Smooth parting force (0 at exact center, peaking softly at 0.7*rad, zero abrupt sign flip!)
          const smoothPart = (dxM / rad) * 0.14 * prox;
          const dragWind = this.pointer.smoothVx * 0.95 * prox;
          targetPush = clamp(smoothPart + dragWind, -0.22, 0.22);
        }

        // Harmonic damped spring integration (silky follow-through & organic settling)
        const stiffness = 18.0;
        const damping = 0.87;
        const accel = (targetPush - sp.angle) * stiffness;
        sp.vel = (sp.vel + accel * springDt) * damping;
        sp.angle = clamp(sp.angle + sp.vel * springDt, -0.26, 0.26);

        const localSway = (gust + sp.angle) * (0.78 + item.depth * 0.34);
        const gFx = baseGx + localSway * gR * 0.92 + this.pointer.nx * (4 + item.depth * 6);
        const gFy = baseGy + Math.cos(gardenElapsed * 0.78 + i) * 3 + Math.abs(sp.angle) * 14 + this.pointer.ny * (2.5 + item.depth * 3.5);

        const bloom = {
          fx: gFx,
          fy: gFy,
          R: gR * item.sc,
          stemBotX: baseGx + this.width * item.botOff,
          stemBotY: item.bot ? this.height * bank : gBotY,
          elapsed: Math.max(0, gardenElapsed - item.delay),
          sway: localSway,
          shimmerTick,
          cellPx: this.cellPx,
          cols: this.cols,
          rows: this.rows,
          cursorX: this.pointer.x,
          cursorY: this.pointer.y,
          wave: this.wave
        };
        // Bank blooms get a faint upside-down twin in the water
        if (item.bot) {
          const mirrorY = 2 * this.height * bank * this.dpr;
          ctx.save();
          ctx.translate(0, mirrorY);
          ctx.scale(1, -1);
          ctx.globalAlpha = gardenAlpha * 0.26;
          spRenderer(ctx, spAtlas, bloom);
          ctx.restore();
        }
        spRenderer(ctx, spAtlas, bloom);
      }

      // 1E) Two little ducks gliding on the pond
      if (scene.ducks) {
        const u = Math.max(4, Math.round(this.cellPx * this.dpr * 0.95));
        for (let d = 0; d < 2; d++) {
          const phase = gardenElapsed * (0.05 + d * 0.012) + d * 2.4;
          const nx = (isCompact ? 0.5 : 0.42) + Math.sin(phase) * (isCompact ? 0.3 : 0.34) + d * 0.08;
          const facing = Math.cos(phase) >= 0 ? 1 : -1;
          const ny = bank + (1 - bank) * (0.42 + d * 0.3);
          const bob = Math.round(Math.sin(gardenElapsed * 2.2 + d * 1.3) * u * 0.25);
          const ox = Math.round((nx * this.width * this.dpr) / u) * u;
          const oy = Math.round((ny * this.height * this.dpr) / u) * u + bob;
          const w = DUCK_SPRITE[0].length;
          for (let r = 0; r < DUCK_SPRITE.length; r++) {
            for (let c = 0; c < w; c++) {
              const ch = DUCK_SPRITE[r][c];
              if (ch === ".") continue;
              const col = facing > 0 ? c : w - 1 - c;
              ctx.fillStyle = DUCK_COLORS[ch];
              ctx.fillRect(ox + (col - w / 2) * u, oy + (r - DUCK_SPRITE.length) * u, u - 0.5, u - 0.5);
            }
          }
          // Soft wake ripples trailing behind
          ctx.fillStyle = "#FFF8F3";
          for (let k = 1; k <= 3; k++) {
            ctx.globalAlpha = gardenAlpha * (0.4 - k * 0.1);
            ctx.fillRect(ox - facing * (w / 2 + k * 1.6) * u - u, oy + u * 0.2, u * 1.6, Math.max(1.5, u * 0.3));
          }
          ctx.globalAlpha = gardenAlpha;
        }
      }
      ctx.globalAlpha = gardenAlpha;
    }

    render(now) {
      const elapsed = (now - this.bloomStart) / 1000;
      const gardenElapsed = (now - this.gardenStart) / 1000;
      const pal = PALETTES[this.palette] || PALETTES.botanical;
      const ctx = this.ctx;

      // Smooth camera zoom & horizontal bias interpolation
      this.zoomT += (this.targetZoomT - this.zoomT) * 0.075;
      if (Math.abs(this.targetZoomT - this.zoomT) < 0.002) this.zoomT = this.targetZoomT;

      this.centerBiasX += (this.targetCenterBiasX - this.centerBiasX) * 0.1;
      this.centerBiasY += (this.targetCenterBiasY - this.centerBiasY) * 0.1;
      this.focusScaleMul += (this.targetFocusScaleMul - this.focusScaleMul) * 0.1;

      // Smooth pointer parallax & silky damped velocity for organic meadow breeze
      this.pointer.nx += (this.pointer.targetNx - this.pointer.nx) * 0.055;
      this.pointer.ny += (this.pointer.targetNy - this.pointer.ny) * 0.055;
      this.pointer.smoothVx += (this.pointer.vx - this.pointer.smoothVx) * 0.16;
      this.pointer.vx *= 0.84;

      // Clear background
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

      // Subtle Cyanotype blueprint coordinate hairlines
      if (this.palette === "cyanotype") {
        ctx.save();
        ctx.strokeStyle = "rgba(76, 232, 255, 0.07)";
        ctx.lineWidth = Math.max(1, this.dpr);
        const step = this.cellPx * 8 * this.dpr;
        ctx.beginPath();
        for (let x = step; x < this.canvas.width; x += step) {
          ctx.moveTo(x, 0);
          ctx.lineTo(x, this.canvas.height);
        }
        for (let y = step; y < this.canvas.height; y += step) {
          ctx.moveTo(0, y);
          ctx.lineTo(this.canvas.width, y);
        }
        ctx.stroke();
        ctx.restore();
      }

      const minDim = Math.min(this.width, this.height);
      const isCompact = this.width <= 820;
      const baseX = this.width * (isCompact ? 0.5 : this.centerBiasX);
      const baseY = this.height * this.centerBiasY;
      const R = minDim * (isCompact ? 0.28 : 0.265) * this.focusScaleMul;
      // Multi-frequency organic gusting breeze + smooth pointer wind lean
      const naturalWind =
        Math.sin(gardenElapsed * 0.92) * 0.028 +
        Math.sin(gardenElapsed * 1.78 + 0.7) * 0.014 +
        Math.sin(gardenElapsed * 0.41) * 0.012;
      const sway = naturalWind + this.pointer.nx * 0.036 + this.pointer.vx * 0.22;
      const shimmerTick = Math.floor(gardenElapsed * 3.5);

      const fx = baseX + Math.sin(gardenElapsed * 0.85) * (R * 0.032) + Math.sin(gardenElapsed * 1.6) * (R * 0.010) + this.pointer.nx * 11;
      const fy = baseY + Math.cos(gardenElapsed * 0.68) * (R * 0.018) + this.pointer.ny * 7;

      // Update pulse wave
      if (this.wave.active) {
        const wt = (now - this.wave.start) / 1000;
        if (wt > 1.25) {
          this.wave.active = false;
          this.wave.radius = -1;
          this.wave.alpha = 0;
        } else {
          this.wave.radius = wt * R * 1.9;
          this.wave.alpha = 1 - wt / 1.25;
        }
      }

      const primarySpecies =
        this.species === "bouquet_mix"
          ? (this.bouquetItems[0] || "rose")
          : this.species === "rose" && this.roseColor === "black"
            ? "black_rose"
            : this.species;
      const ambAtlas = this.getAtlas(primarySpecies);

      /* --------------------------------------------------------------------
         LAYER 1: ALPINE WILDFLOWER MEADOW LANDSCAPE (visible when zoomT < 0.96)
         Sunset clouds + Twin snow peaks + Pines + Shimmering Lake + 12 Gusting Blooms
         -------------------------------------------------------------------- */
      if (this.zoomT < 0.96) {
        const gardenAlpha = clamp(1 - this.zoomT * 1.25, 0, 1);
        const camScale = 1 + this.zoomT * 0.62;
        ctx.save();
        ctx.globalAlpha = gardenAlpha;
        // Camera lens pushes forward down into the wildflower clearing
        const pivotX = this.canvas.width * 0.5;
        const pivotY = this.canvas.height * 0.68;
        ctx.translate(pivotX, pivotY);
        ctx.scale(camScale, camScale);
        ctx.translate(-pivotX, -pivotY);

        // 1A-1E) Current landing slide, cross-fading from the previous one
        const env = { gardenElapsed, minDim, isCompact, shimmerTick };
        if (this.viewMode === "garden" && this.zoomT < 0.05 && now - this.sceneSwitchAt > SCENE_HOLD_MS + SCENE_FADE_MS) {
          this.sceneFrom = this.sceneIdx;
          this.sceneIdx = (this.sceneIdx + 1) % LANDING_SCENES.length;
          this.sceneSwitchAt = now;
        }
        const fadeT = this.sceneFrom === this.sceneIdx ? 1 : clamp((now - this.sceneSwitchAt) / SCENE_FADE_MS, 0, 1);
        if (fadeT < 1) this._drawLandingScene(ctx, this.sceneFrom, gardenAlpha, env);
        else this.sceneFrom = this.sceneIdx;
        this._drawLandingScene(ctx, this.sceneIdx, gardenAlpha * (fadeT * fadeT * (3 - 2 * fadeT)), env);
        ctx.restore();
      }

      /* --------------------------------------------------------------------
         LAYER 2: MACRO CLOSE-UP FOCUS FLOWER / BOUQUET (visible when zoomT > 0.04)
         -------------------------------------------------------------------- */
      if (this.zoomT > 0.04) {
        const focusAlpha = clamp((this.zoomT - 0.08) / 0.72, 0, 1);
        const focusScale = 0.76 + 0.24 * easeOutCubic(this.zoomT);

        // Ambient studio dot matrices & marks (only in focus view so landing stays pure alpine landscape!)
        ctx.save();
        ctx.globalAlpha = focusAlpha;
        const bgFade = easeOutCubic(clamp(elapsed / 0.95, 0, 1));
        if (bgFade > 0.02) {
          for (let i = 0; i < DOT_GRIDS.length; i++) {
            const dg = DOT_GRIDS[i];
            const gx0 = Math.round((dg.nx * this.width) / this.cellPx);
            const gy0 = Math.round((dg.ny * this.height) / this.cellPx);
            for (let r = 0; r < dg.rows; r++) {
              for (let c = 0; c < dg.cols; c++) {
                if (bgFade < ((r * dg.cols + c) / (dg.rows * dg.cols)) * 0.85) continue;
                const gx = gx0 + c * 2;
                const gy = gy0 + r * 2;
                if (gx >= 0 && gx < this.cols && gy >= 0 && gy < this.rows) {
                  drawTileAt(ctx, ambAtlas, gx, gy, "dot_sm");
                }
              }
            }
          }
          for (let p = 0; p < STRIPE_PATCHES.length; p++) {
            const sp = STRIPE_PATCHES[p];
            const ox = Math.round((sp.nx * this.width) / this.cellPx);
            const oy = Math.round((sp.ny * this.height) / this.cellPx);
            for (let dx = 0; dx < sp.w; dx++) {
              const colH = Math.round(sp.h * (0.45 + 0.55 * Math.sin((dx / sp.w) * Math.PI + p)));
              for (let dy = 0; dy < colH; dy++) {
                if (bgFade < 0.4 + (dx / sp.w) * 0.45) continue;
                const gx = ox + dx;
                const gy = oy - dy;
                if (gx >= 0 && gx < this.cols && gy >= 0 && gy < this.rows) {
                  drawTileAt(ctx, ambAtlas, gx, gy, "amb_bar");
                }
              }
            }
          }
          for (let i = 0; i < FLOATING_MARKS.length; i++) {
            const m = FLOATING_MARKS[i];
            if (bgFade < (i / FLOATING_MARKS.length) * 0.8) continue;
            const driftY = Math.round(Math.sin(gardenElapsed * 0.9 + i * 1.7) * 0.35);
            const gx = Math.round((m.nx * this.width) / this.cellPx);
            const gy = Math.round((m.ny * this.height) / this.cellPx) + driftY;
            if (gx >= 0 && gx < this.cols && gy >= 0 && gy < this.rows) {
              drawTileAt(ctx, ambAtlas, gx, gy, m.tile);
            }
          }
        }

        if (this.zoomT < 0.995) {
          const pxPivot = fx * this.dpr;
          const pyPivot = fy * this.dpr;
          ctx.translate(pxPivot, pyPivot);
          ctx.scale(focusScale, focusScale);
          ctx.translate(-pxPivot, -pyPivot);
        }

        const stemBotY = Math.min(this.height + this.cellPx, fy + R * 1.56);
        const specArgs = {
          species: this.species,
          roseColor: this.roseColor,
          bouquetItems: this.bouquetItems,
          fx,
          fy,
          R,
          stemBotY,
          elapsed,
          sway,
          shimmerTick,
          cellPx: this.cellPx,
          cols: this.cols,
          rows: this.rows,
          cursorX: this.pointer.x,
          cursorY: this.pointer.y,
          wave: this.wave,
          dpr: this.dpr,
          palette: this.palette
        };
        // While morphing (and briefly after) the flower holds the pose its pixels flew to, then eases back to the live sway
        const pose = this.morph ? this.morph.pose : this.settle ? this.settle.pose : null;
        if (pose) {
          let k = 0;
          if (!this.morph) {
            k = clamp((now - this.settle.start) / SETTLE_MS, 0, 1);
            k = k * k * (3 - 2 * k);
            if (k >= 1) this.settle = null;
          }
          for (const key of ["fx", "fy", "sway", "stemBotY"]) specArgs[key] = lerp(pose[key], specArgs[key], k);
        }
        if (this.morph) this._drawMorph(ctx, specArgs, now);
        else this._drawSpecimenSet(ctx, specArgs);
        ctx.restore();

        // Bloom milestone callbacks (only in focus mode)
        if (this.viewMode === "focus") {
          if (this.onBloomProgress) {
            this.onBloomProgress(clamp(elapsed / 3.9, 0, 1));
          }
          if (!this.burstFired && elapsed > 3.3) {
            this.burstFired = true;
            this.spawnBurst(fx, fy, 20);
          }
          if (!this.bloomCompleteFired && elapsed > 3.85) {
            this.bloomCompleteFired = true;
            if (this.onBloomComplete) this.onBloomComplete();
          }
        }
      }

      // Occasional visiting pixel-matrix bumblebee on the landing meadow
      if (this.zoomT < 0.45) {
        const bee = this.bee;
        if (!bee.active && now >= bee.nextTime) {
          bee.active = true;
          bee.startTime = now;
          bee.duration = 8200 + Math.random() * 2800;
          bee.dir = Math.random() < 0.5 ? 1 : -1;
          // Pick one of the foreground meadow flowers to visit briefly!
          const fg = LANDING_SCENES[this.sceneIdx].bed.slice(-6);
          const pick = fg[Math.floor(Math.random() * fg.length)];
          bee.targetNx = pick.nx;
          bee.targetNy = pick.ny - 0.07;
        }
        if (bee.active) {
          const p = (now - bee.startTime) / bee.duration;
          if (p >= 1) {
            bee.active = false;
            bee.nextTime = now + 7500 + Math.random() * 6500;
          } else {
            // Smooth 3-phase flight: enter -> hover playfully near flower -> fly away!
            const startX = bee.dir > 0 ? -36 : this.width + 36;
            const endX = bee.dir > 0 ? this.width + 36 : -36;
            const hoverX = this.width * bee.targetNx;
            const hoverY = this.height * bee.targetNy;
            const entryY = this.height * (0.42 + Math.sin(bee.startTime) * 0.06);
            const exitY = this.height * 0.36;

            let bx, by, facing = bee.dir;
            if (p < 0.34) {
              const t = easeOutCubic(p / 0.34);
              bx = lerp(startX, hoverX, t);
              by = lerp(entryY, hoverY, t) + Math.sin(t * Math.PI * 3) * 16;
            } else if (p < 0.68) {
              // Playful hovering figure-8 right above the flower
              const ht = (p - 0.34) / 0.34;
              bx = hoverX + Math.sin(ht * Math.PI * 2) * 26 * bee.dir;
              by = hoverY + Math.sin(ht * Math.PI * 4) * 10 - 6;
              facing = Math.cos(ht * Math.PI * 2) * bee.dir >= 0 ? 1 : -1;
              if (now - bee.lastPollenMs > 340) {
                bee.lastPollenMs = now;
                this.mouseTrail.push({
                  x: bx, y: by + 8, vx: (Math.random() - 0.5) * 10, vy: 12 + Math.random() * 10,
                  life: 1, decay: 0.9, color: "#FFD43B", shape: "dot", size: 0.7
                });
              }
            } else {
              const t = (p - 0.68) / 0.32;
              const et = t * t * (3 - 2 * t);
              bx = lerp(hoverX, endX, et);
              by = lerp(hoverY, exitY, et) - Math.sin(et * Math.PI * 2.5) * 18;
            }

            // Adorable higher-craft pixel-matrix bumblebee with rounded body, wings, eye & antennae!
            const u = Math.max(4, Math.round(this.cellPx * this.dpr * 0.64));
            const cxB = Math.round((bx * this.dpr) / u) * u;
            const cyB = Math.round((by * this.dpr) / u) * u;
            const flap = Math.sin(now * 0.058);
            const wingLift = flap * u * 0.45;
            const d = facing > 0 ? 1 : -1;

            ctx.save();
            ctx.globalAlpha = clamp(1 - this.zoomT * 2.2, 0, 1);

            // Soft shadow / translucent twin oval flutter wings above back
            ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
            ctx.strokeStyle = "rgba(96, 114, 152, 0.36)";
            ctx.lineWidth = Math.max(1, u * 0.16);
            // Back wing
            ctx.beginPath();
            ctx.roundRect(cxB - u * 0.85 * d - u * 0.6, cyB - u * 2.55 - wingLift, u * 1.45, u * 1.45, u * 0.55);
            ctx.fill();
            ctx.stroke();
            // Front wing (slightly offset & shimmering sky tint)
            ctx.fillStyle = "rgba(238, 245, 255, 0.92)";
            ctx.beginPath();
            ctx.roundRect(cxB + u * 0.25 * d - u * 0.55, cyB - u * 2.35 + wingLift * 0.65, u * 1.35, u * 1.35, u * 0.5);
            ctx.fill();
            ctx.stroke();

            // Plump fuzzy 3-row rounded bumblebee body (honey gold + amber + charcoal stripes)
            const stripes = ["#1B1A22", "#FFD43B", "#1B1A22", "#FFC42E", "#1B1A22"];
            for (let bi = 0; bi < 5; bi++) {
              const colX = cxB + (bi - 2) * u * d - u * 0.45;
              const isEnd = bi === 0 || bi === 4;
              const colH = isEnd ? u * 1.5 : u * 2.15;
              const colY = cyB - colH * 0.5;
              ctx.fillStyle = stripes[bi];
              ctx.beginPath();
              ctx.roundRect(colX, colY, u * 0.95, colH, u * 0.32);
              ctx.fill();
            }
            // Warm belly highlight pixel
            ctx.fillStyle = "#FFF0A6";
            ctx.fillRect(cxB - u * 0.55, cyB - u * 0.72, u * 0.75, u * 0.42);

            // Tiny trailing stinger dot
            ctx.fillStyle = "#1B1A22";
            ctx.fillRect(cxB - d * u * 2.85, cyB - u * 0.18, u * 0.55, u * 0.42);

            // Cute leading head with bright eye sparkle + bobbing antennae
            const headCenterX = cxB + d * u * 2.4;
            ctx.fillStyle = "#1B1A22";
            ctx.beginPath();
            ctx.roundRect(headCenterX - u * 0.55, cyB - u * 0.78, u * 1.15, u * 1.48, u * 0.42);
            ctx.fill();
            // Cute eye sparkle
            ctx.fillStyle = "#FFFFFF";
            ctx.fillRect(headCenterX + d * u * 0.12 - u * 0.15, cyB - u * 0.38, u * 0.36, u * 0.36);
            // Tiny pink blush cheek pixel
            ctx.fillStyle = "#FF8FA3";
            ctx.fillRect(headCenterX + d * u * 0.05 - u * 0.15, cyB + u * 0.12, u * 0.34, u * 0.28);
            // Delicate 2-pixel curved antennae
            ctx.fillStyle = "#1B1A22";
            const antBob = Math.sin(now * 0.012) * u * 0.2;
            ctx.fillRect(headCenterX + d * u * 0.35, cyB - u * 1.25 + antBob, u * 0.28, u * 0.5);
            ctx.fillRect(headCenterX + d * u * 0.65, cyB - u * 1.55 + antBob, u * 0.34, u * 0.34);

            ctx.restore();
          }
        }
      }

      // Delicate luminous pixel-pollen mouse trail + soft matrix cursor cross
      const dt = 0.016;
      if (this.mouseTrail.length) {
        const sCell = Math.max(5, Math.round(this.cellPx * this.dpr));
        ctx.save();
        for (let i = this.mouseTrail.length - 1; i >= 0; i--) {
          const mt = this.mouseTrail[i];
          mt.x += mt.vx * dt;
          mt.y += mt.vy * dt;
          mt.vx *= 0.95;
          mt.vy *= 0.96;
          mt.life -= mt.decay * dt;
          if (mt.life <= 0) {
            this.mouseTrail.splice(i, 1);
            continue;
          }
          const gx = Math.round(mt.x / this.cellPx) * sCell;
          const gy = Math.round(mt.y / this.cellPx) * sCell;
          const sz = Math.max(2.5, sCell * mt.size * clamp(mt.life * 1.2, 0.2, 1));
          ctx.globalAlpha = clamp(mt.life * 0.78, 0, 0.8);
          ctx.fillStyle = mt.color;
          if (mt.shape === "dot") {
            ctx.beginPath();
            ctx.arc(gx + sCell * 0.5, gy + sCell * 0.5, sz * 0.45, 0, Math.PI * 2);
            ctx.fill();
          } else if (mt.shape === "plus") {
            const cX = gx + sCell * 0.5;
            const cY = gy + sCell * 0.5;
            const arm = sz * 0.52;
            const th = Math.max(1.4, sz * 0.24);
            ctx.fillRect(cX - arm, cY - th * 0.5, arm * 2, th);
            ctx.fillRect(cX - th * 0.5, cY - arm, th, arm * 2);
          } else {
            ctx.fillRect(gx + (sCell - sz) * 0.5, gy + (sCell - sz) * 0.5, sz, sz);
          }
        }
        ctx.restore();
      }

      // Subtle snapped matrix cursor glow reticle
      if (this.pointer.x > -9000) {
        const sCell = Math.max(5, Math.round(this.cellPx * this.dpr));
        const cxP = Math.floor(this.pointer.x / this.cellPx) * sCell;
        const cyP = Math.floor(this.pointer.y / this.cellPx) * sCell;
        ctx.save();
        ctx.strokeStyle = pal.accent;
        ctx.globalAlpha = 0.34;
        ctx.lineWidth = Math.max(1, this.dpr);
        ctx.strokeRect(cxP + 0.5, cyP + 0.5, sCell - 1, sCell - 1);
        ctx.restore();
      }

      // Floating grid-snapped micro-pixel particles
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vx *= 0.962;
        pt.vy *= 0.962;
        pt.vy -= 4 * dt;
        pt.life -= pt.decay * dt;
        if (pt.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }
        const gx = Math.round(pt.x / this.cellPx);
        const gy = Math.round(pt.y / this.cellPx);
        if (gx >= 0 && gx < this.cols && gy >= 0 && gy < this.rows) {
          drawTileAt(ctx, ambAtlas, gx, gy, pt.tile);
        }
      }

      if ((this.viewMode === "garden" || elapsed > 3.9) && Math.random() < 0.045) {
        const sx = this.viewMode === "garden" ? this.width * (0.1 + Math.random() * 0.8) : fx + Math.cos(Math.random() * 6.28) * R * 0.8;
        const sy = this.viewMode === "garden" ? this.height * (0.35 + Math.random() * 0.5) : fy + Math.sin(Math.random() * 6.28) * R * 0.8;
        this.spawnBurst(sx, sy, 1);
      }
    }
  }

  global.FloraMatrix = {
    SPECIES_CATALOG,
    SPECIES_DOT_COLORS,
    PALETTES,
    FloraEngine,
    drawBrandHeartOnCanvas
  };
})(window);
