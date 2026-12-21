export const categories = [
  "residential",
  "hospitality",
  "masterplan",
  "workplace",
  "pavilion",
  "interior",
  "tinyLiving",
] as const;

export type Category = (typeof categories)[number];
export type LocaleCode = "en" | "es";

export type LocalizedString = Record<LocaleCode, string>;

export type ProjectCaseStudy = {
  context?: LocalizedString;
  site?: LocalizedString;
  designApproach?: LocalizedString;
  materials?: LocalizedString;
  landscapeStrategy?: LocalizedString;
  sustainability?: LocalizedString;
  construction?: LocalizedString;
  scope?: LocalizedString;
};

export type Project = {
  slug: string;
  year: number;
  latitude: number;
  longitude: number;
  area: string;
  /** Primary typology shown on project cards and detail pages. */
  category: Category;
  /** Additional filter memberships. A tiny house can be Residential and Tiny Living. */
  categories?: Category[];
  images: string[];
  /** Portrait/vertical frames preferred for tall collage tiles. */
  portraitImages?: string[];
  /** CSS object-position for the grid cover — keep the building centered. */
  coverFocus?: string;
  name: LocalizedString;
  city: LocalizedString;
  country: LocalizedString;
  description: LocalizedString;
  /** Optional credit / collaboration line shown after the description. */
  credit?: LocalizedString;
  /** Optional press / publication link shown on the project page. */
  publication?: {
    label: LocalizedString;
    url: string;
  };
  /** Optional status (e.g. under construction) — only when real. */
  status?: LocalizedString;
  /** Optional scope when the studio contributed only part of the work. */
  scope?: LocalizedString;
  /** Optional editorial sections for future, fact-checked case studies. */
  caseStudy?: ProjectCaseStudy;
  seoTitle: LocalizedString;
  seoDescription: LocalizedString;
};

export type GridTileShape = "square" | "landscape" | "portrait";

/** Pick a frame that fits the collage tile shape. */
export function getGridImage(
  project: Project,
  shape: GridTileShape,
): string {
  return getImagePool(project, shape)[0] ?? project.images[0];
}

/** Images suited to a tile shape — used for random cover cycling. */
export function getImagePool(
  project: Project,
  shape: GridTileShape = "landscape",
): string[] {
  const portraits = project.portraitImages ?? [];
  if (shape === "portrait" && portraits.length > 0) {
    return portraits;
  }
  if (shape !== "portrait" && portraits.length > 0) {
    const portraitSet = new Set(portraits);
    const landscape = project.images.filter((image) => !portraitSet.has(image));
    if (landscape.length > 0) return landscape;
  }
  return project.images;
}

const projectsData: Project[] = [
  {
    slug: "tiny-home-costa-rica",
    year: 2024,
    latitude: 10.471,
    longitude: -84.645,
    area: "—",
    category: "residential",
    categories: ["tinyLiving"],
    images: [
      "/projects/tiny-home-costa-rica/04.png",
      "/projects/tiny-home-costa-rica/01.png",
      "/projects/tiny-home-costa-rica/02.png",
      "/projects/tiny-home-costa-rica/03.png",
      "/projects/tiny-home-costa-rica/05.png",
      "/projects/tiny-home-costa-rica/06.png",
      "/projects/tiny-home-costa-rica/07.png",
      "/projects/tiny-home-costa-rica/08.png",
      "/projects/tiny-home-costa-rica/09.png",
      "/projects/tiny-home-costa-rica/10.png",
    ],
    coverFocus: "50% 46%",
    name: {
      en: "Tiny Home Costa Rica",
      es: "Tiny Home Costa Rica",
    },
    city: {
      en: "",
      es: "",
    },
    country: {
      en: "Costa Rica",
      es: "Costa Rica",
    },
    description: {
      en: "A two-level prefabricated retreat with curved roofs and warm wood, transported as separate upper and lower modules and assembled on site.",
      es: "Un refugio prefabricado de dos niveles con cubiertas curvas y madera cálida, transportado en dos módulos —superior e inferior— y ensamblado en sitio.",
    },
    seoTitle: {
      en: "Two-level prefab tiny home in Costa Rica",
      es: "Tiny home prefabricada de dos niveles en Costa Rica",
    },
    seoDescription: {
      en: "A two-level prefabricated retreat with curved roofs and warm wood, transported in two modules and assembled on site. Designed by Santiago Architecture.",
      es: "Refugio prefabricado de dos niveles con cubiertas curvas y madera cálida, transportado en dos módulos y ensamblado en sitio. Diseño de Santiago Architecture.",
    },
  },
  {
    slug: "tiny-home-1-bedroom",
    year: 2025,
    latitude: 10.6342,
    longitude: -85.4377,
    area: "—",
    category: "residential",
    categories: ["tinyLiving"],
    images: [
      "/projects/tiny-home-1-bedroom/01.png",
      "/projects/tiny-home-1-bedroom/02.png",
      "/projects/tiny-home-1-bedroom/03.png",
      "/projects/tiny-home-1-bedroom/04.png",
      "/projects/tiny-home-1-bedroom/05.png",
      "/projects/tiny-home-1-bedroom/06.png",
      "/projects/tiny-home-1-bedroom/07.png",
      "/projects/tiny-home-1-bedroom/08.png",
      "/projects/tiny-home-1-bedroom/09.png",
    ],
    coverFocus: "50% 48%",
    name: {
      en: "Tiny Home 1 Bedroom",
      es: "Tiny Home 1 Bedroom",
    },
    city: {
      en: "",
      es: "",
    },
    country: {
      en: "Costa Rica",
      es: "Costa Rica",
    },
    description: {
      en: "A compact one-bedroom home under a curved roof, designed as a modular system that can grow over time by adding more rooms.",
      es: "Una vivienda compacta de una recámara bajo una cubierta curva, diseñada como un sistema modular que puede crecer con el tiempo al añadir más habitaciones.",
    },
    seoTitle: {
      en: "Modular one-bedroom tiny home in Costa Rica",
      es: "Tiny home modular de una recámara en Costa Rica",
    },
    seoDescription: {
      en: "A compact one-bedroom home under a curved roof, designed as a modular system that grows by adding rooms. Designed by Santiago Architecture.",
      es: "Vivienda compacta de una recámara bajo una cubierta curva, diseñada como sistema modular que crece al añadir habitaciones. Diseño de Santiago Architecture.",
    },
  },
  {
    slug: "tiny-house-costa-rica",
    year: 2025,
    latitude: 9.9765,
    longitude: -84.8384,
    area: "—",
    category: "residential",
    categories: ["tinyLiving"],
    images: [
      "/projects/tiny-house-costa-rica/01.png",
      "/projects/tiny-house-costa-rica/02.png",
      "/projects/tiny-house-costa-rica/03.png",
    ],
    coverFocus: "50% 48%",
    name: {
      en: "Tiny House Costa Rica",
      es: "Tiny House Costa Rica",
    },
    city: {
      en: "",
      es: "",
    },
    country: {
      en: "Costa Rica",
      es: "Costa Rica",
    },
    description: {
      en: "A prefabricated studio with a curved roof and a timber interior: the most compact unit in the series, sized for essential living.",
      es: "Un estudio prefabricado con cubierta curva e interior de madera: la unidad más compacta de la serie, dimensionada para lo esencial.",
    },
    seoTitle: {
      en: "Prefab studio tiny house in Costa Rica",
      es: "Tiny house prefabricada tipo estudio en Costa Rica",
    },
    seoDescription: {
      en: "A prefabricated studio with a curved roof and timber interior: the most compact unit in the series, sized for essential living. Designed by Santiago Architecture.",
      es: "Estudio prefabricado con cubierta curva e interior de madera: la unidad más compacta de la serie, pensada para lo esencial. Diseño de Santiago Architecture.",
    },
  },
  {
    slug: "casa-manglar",
    year: 2026,
    latitude: 21.1619,
    longitude: -86.8515,
    area: "—",
    category: "residential",
    images: [
      "/projects/casa-manglar/01.png",
      "/projects/casa-manglar/02.png",
      "/projects/casa-manglar/03.png",
      "/projects/casa-manglar/04.png",
      "/projects/casa-manglar/05.png",
      "/projects/casa-manglar/06.png",
    ],
    portraitImages: [
      "/projects/casa-manglar/03.png",
      "/projects/casa-manglar/05.png",
      "/projects/casa-manglar/06.png",
    ],
    coverFocus: "42% 40%",
    name: {
      en: "Casa Manglar",
      es: "Casa Manglar",
    },
    city: {
      en: "Cancún",
      es: "Cancún",
    },
    country: {
      en: "Mexico",
      es: "México",
    },
    description: {
      en: "Façade design for a residential project in Cancún, conceived as a continuous architectural skin of curved balconies, vegetation and horizontal layers.",
      es: "Diseño de fachada para un proyecto residencial en Cancún, concebida como una envolvente continua de balcones curvos, vegetación y capas horizontales.",
    },
    credit: {
      en: "Project by Carlo Ávila; façade by Santiago Architecture.",
      es: "Proyecto de Carlo Ávila; fachada por Santiago Architecture.",
    },
    scope: {
      en: "Façade design",
      es: "Diseño de fachada",
    },
    seoTitle: {
      en: "Residential façade design in Cancún — Casa Manglar",
      es: "Diseño de fachada residencial en Cancún — Casa Manglar",
    },
    seoDescription: {
      en: "Façade for a residential project in Cancún: a continuous skin of curved balconies, vegetation and horizontal layers. Project by Carlo Ávila; façade by Santiago Architecture.",
      es: "Fachada para un proyecto residencial en Cancún: una envolvente continua de balcones curvos, vegetación y capas horizontales. Proyecto de Carlo Ávila; fachada por Santiago Architecture.",
    },
  },
  {
    slug: "el-eden-tulum",
    year: 2025,
    latitude: 20.2119,
    longitude: -87.4653,
    area: "—",
    category: "masterplan",
    images: [
      "/projects/el-eden-tulum/01.png",
      "/projects/el-eden-tulum/02.png",
      "/projects/el-eden-tulum/03.png",
      "/projects/el-eden-tulum/04.png",
      "/projects/el-eden-tulum/05.png",
      "/projects/el-eden-tulum/06.png",
      "/projects/el-eden-tulum/07.png",
      "/projects/el-eden-tulum/08.png",
      "/projects/el-eden-tulum/09.png",
    ],
    coverFocus: "50% 42%",
    name: {
      en: "El Edén Tulum",
      es: "El Edén Tulum",
    },
    city: {
      en: "Tulum",
      es: "Tulum",
    },
    country: {
      en: "Mexico",
      es: "México",
    },
    description: {
      en: "Remodeling of the entrance sequence to a residential development in Tulum, shaped by curved canopies, stone walls and water as the threshold between the road and the site.",
      es: "Remodelación del acceso a un fraccionamiento en Tulum, definida por cubiertas curvas, muros de piedra y agua como umbral entre la vialidad y el predio.",
    },
    scope: {
      en: "Access remodeling",
      es: "Remodelación de acceso",
    },
    seoTitle: {
      en: "Residential development entrance in Tulum — El Edén",
      es: "Remodelación del acceso a un fraccionamiento en Tulum",
    },
    seoDescription: {
      en: "Remodeling of the entrance to El Edén, a residential development in Tulum, with curved canopies, stone walls and water as the threshold to the site. By Santiago Architecture.",
      es: "Nuevo acceso para El Edén, un fraccionamiento en Tulum, con cubiertas curvas, muros de piedra y agua como umbral entre la calle y el predio. Diseño de Santiago Architecture.",
    },
  },
  {
    slug: "aldea-uh-may",
    year: 2023,
    latitude: 20.3647,
    longitude: -87.5903,
    area: "8 ha",
    category: "masterplan",
    images: [
      "/projects/aldea-uh-may/01.png",
      "/projects/aldea-uh-may/WhatsApp_Image_2026-08-13_at_12.52.48_PM.png",
      "/projects/aldea-uh-may/location_slide_1.png",
    ],
    coverFocus: "42% 48%",
    name: {
      en: "Aldea Uh May",
      es: "Aldea Uh May",
    },
    city: {
      en: "Uh May",
      es: "Uh May",
    },
    country: {
      en: "Mexico",
      es: "México",
    },
    description: {
      en: "Collaboration on the conceptualization of an eight-hectare masterplan in Uh May, arranged as white volumes with green roofs within retained jungle canopy.",
      es: "Colaboración en la conceptualización de un plan maestro de ocho hectáreas en Uh May, organizado como volúmenes blancos con cubiertas verdes dentro del dosel de la selva conservado.",
    },
    credit: {
      en: "In collaboration with Rodrigo Lepez Vela and other architects.",
      es: "En colaboración con Rodrigo Lepez Vela y otros arquitectos.",
    },
    scope: {
      en: "Masterplan conceptualization",
      es: "Conceptualización del plan maestro",
    },
    seoTitle: {
      en: "8-hectare jungle masterplan in Uh May, Mexico",
      es: "Plan maestro de 8 hectáreas en la selva — Aldea Uh May",
    },
    seoDescription: {
      en: "Collaboration on the concept for an eight-hectare masterplan in Uh May: white volumes with green roofs set within the retained jungle canopy.",
      es: "Colaboración en la conceptualización de un plan maestro de ocho hectáreas en Uh May: volúmenes blancos con cubiertas verdes dentro de la selva conservada.",
    },
  },
  {
    slug: "casa-sisal",
    year: 2024,
    latitude: 21.1658,
    longitude: -90.0315,
    area: "—",
    category: "residential",
    images: [
      "/projects/casa-sisal/00.png",
      "/projects/casa-sisal/01.png",
      "/projects/casa-sisal/02.png",
      "/projects/casa-sisal/03.png",
      "/projects/casa-sisal/04.png",
      "/projects/casa-sisal/05.png",
      "/projects/casa-sisal/06.png",
      "/projects/casa-sisal/07.png",
      "/projects/casa-sisal/08.png",
      "/projects/casa-sisal/09.png",
      "/projects/casa-sisal/10.png",
      "/projects/casa-sisal/11.png",
    ],
    coverFocus: "50% 48%",
    name: {
      en: "Casa Sisal",
      es: "Casa Sisal",
    },
    city: {
      en: "Sisal",
      es: "Sisal",
    },
    country: {
      en: "Mexico",
      es: "México",
    },
    description: {
      en: "A beachfront residence shaped by sculpted white volumes, curved walls and a sunken living area, with indoor-outdoor rooms open to sea breeze and a continuous relationship to the Yucatán coast.",
      es: "Una residencia frente al mar definida por volúmenes blancos esculpidos, muros curvos y una sala hundida, con espacios interior-exterior abiertos a la brisa y una relación continua con la costa de Yucatán.",
    },
    seoTitle: {
      en: "Beachfront house in Sisal, Yucatán — Casa Sisal",
      es: "Casa frente al mar en Sisal, Yucatán — Casa Sisal",
    },
    seoDescription: {
      en: "A beachfront residence with sculpted white volumes, curved walls, a sunken living area and rooms open to the Yucatán sea breeze. Designed by Santiago Architecture.",
      es: "Residencia frente al mar con volúmenes blancos esculpidos, muros curvos, sala hundida y espacios abiertos a la brisa de la costa de Yucatán. Diseño de Santiago Architecture.",
    },
  },
  {
    slug: "hexodome-cancun",
    year: 2024,
    latitude: 21.079,
    longitude: -86.851,
    area: "—",
    category: "pavilion",
    images: [
      "/projects/hexodome-cancun/01.png",
      "/projects/hexodome-cancun/02.png",
      "/projects/hexodome-cancun/03.png",
      "/projects/hexodome-cancun/04.png",
      "/projects/hexodome-cancun/05.png",
    ],
    coverFocus: "50% 52%",
    name: {
      en: "Hexodome Cancún",
      es: "Hexodome Cancún",
    },
    city: {
      en: "Cancún",
      es: "Cancún",
    },
    country: {
      en: "Mexico",
      es: "México",
    },
    description: {
      en: "A pavilion defined by a white cellular shell, curved geometry and timber screens that filter light while creating a distinctive spatial enclosure.",
      es: "Un pabellón definido por una envolvente celular blanca, geometrías curvas y celosías de madera que filtran la luz y construyen un recinto espacial distintivo.",
    },
    seoTitle: {
      en: "Pavilion with a cellular shell in Cancún — Hexodome",
      es: "Pabellón con envolvente celular en Cancún — Hexodome",
    },
    seoDescription: {
      en: "A pavilion with a white cellular shell, curved geometry and timber screens that filter the light. Designed by Santiago Architecture in Cancún.",
      es: "Pabellón con una envolvente celular blanca, geometrías curvas y celosías de madera que filtran la luz. Diseño de Santiago Architecture en Cancún.",
    },
  },
  {
    slug: "tiny-home-spain",
    year: 2025,
    latitude: 36.7213,
    longitude: -4.4214,
    area: "—",
    category: "residential",
    categories: ["tinyLiving"],
    images: [
      "/projects/tiny-home-spain/01.png",
      "/projects/tiny-home-spain/02.png",
      "/projects/tiny-home-spain/03.png",
      "/projects/tiny-home-spain/04.png",
      "/projects/tiny-home-spain/05.png",
      "/projects/tiny-home-spain/06.png",
    ],
    coverFocus: "50% 48%",
    name: {
      en: "Tiny Home Spain",
      es: "Tiny Home Spain",
    },
    city: {
      en: "",
      es: "",
    },
    country: {
      en: "Spain",
      es: "España",
    },
    description: {
      en: "A tiny home defined by a curved white shell, designed to be towed by car and relocated to a new site.",
      es: "Una tiny home definida por un cascarón blanco curvo, diseñada para ser remolcada por un automóvil y trasladada a otro lugar.",
    },
    seoTitle: {
      en: "Towable tiny home with a curved shell in Spain",
      es: "Tiny home remolcable con cascarón curvo en España",
    },
    seoDescription: {
      en: "A tiny home with a curved white shell, designed to be towed by car and moved to a new site. Designed by Santiago Architecture.",
      es: "Tiny home con un cascarón blanco curvo, diseñada para remolcarse con un automóvil y trasladarse a otro lugar. Diseño de Santiago Architecture.",
    },
  },
  {
    slug: "casa-nosara",
    year: 2024,
    latitude: 9.974,
    longitude: -85.649,
    area: "—",
    category: "residential",
    images: [
      "/projects/casa-nosara/01.png",
      "/projects/casa-nosara/02.png",
    ],
    coverFocus: "50% 48%",
    name: {
      en: "Casa Nosara",
      es: "Casa Nosara",
    },
    city: {
      en: "Nosara",
      es: "Nosara",
    },
    country: {
      en: "Costa Rica",
      es: "Costa Rica",
    },
    description: {
      en: "A sustainable tropical residence built with locally sourced stone, adobe, palm thatch and wood, with elevated walkways connecting its living spaces through the site.",
      es: "Una residencia tropical sostenible construida con materiales locales —piedra, adobe, paja de palma y madera—, con pasarelas elevadas que conectan sus espacios habitables a través del sitio.",
    },
    seoTitle: {
      en: "Sustainable stone, adobe and palm house in Nosara",
      es: "Casa sostenible de piedra, adobe y palma en Nosara",
    },
    seoDescription: {
      en: "A tropical residence in Nosara, Costa Rica, built with local stone, adobe, palm thatch and wood, with elevated walkways between its spaces. Designed by Santiago Architecture.",
      es: "Residencia tropical en Nosara, Costa Rica, construida con piedra, adobe, paja de palma y madera locales, con pasarelas elevadas entre sus espacios. Diseño de Santiago Architecture.",
    },
  },
  {
    slug: "restaurante-nosara",
    year: 2024,
    latitude: 9.981,
    longitude: -85.661,
    area: "—",
    category: "hospitality",
    images: ["/projects/restaurante-nosara/01.png"],
    portraitImages: ["/projects/restaurante-nosara/01.png"],
    coverFocus: "50% 48%",
    name: {
      en: "Restaurante Nosara",
      es: "Restaurante Nosara",
    },
    city: {
      en: "Nosara",
      es: "Nosara",
    },
    country: {
      en: "Costa Rica",
      es: "Costa Rica",
    },
    description: {
      en: "A restaurant pavilion defined by curved geometry, timber screens and open-air spaces responding to Nosara's tropical climate.",
      es: "Un pabellón para restaurante definido por geometrías curvas, celosías de madera y espacios abiertos que responden al clima tropical de Nosara.",
    },
    seoTitle: {
      en: "Curved restaurant pavilion in Nosara, Costa Rica",
      es: "Restaurante de geometrías curvas en Nosara, Costa Rica",
    },
    seoDescription: {
      en: "A restaurant pavilion with curved geometry, timber screens and open-air spaces designed for Nosara's tropical climate. Designed by Santiago Architecture.",
      es: "Pabellón para restaurante con geometrías curvas, celosías de madera y espacios al aire libre pensados para el clima tropical de Nosara. Diseño de Santiago Architecture.",
    },
  },
  {
    slug: "villa-nosara",
    year: 2024,
    latitude: 9.986,
    longitude: -85.654,
    area: "—",
    category: "residential",
    images: [
      "/projects/villa-nosara/01.png",
      "/projects/villa-nosara/02.png",
      "/projects/villa-nosara/03.png",
      "/projects/villa-nosara/04.png",
      "/projects/villa-nosara/05.png",
    ],
    portraitImages: [
      "/projects/villa-nosara/01.png",
      "/projects/villa-nosara/04.png",
    ],
    coverFocus: "50% 48%",
    name: {
      en: "Villa Nosara",
      es: "Villa Nosara",
    },
    city: {
      en: "Nosara",
      es: "Nosara",
    },
    country: {
      en: "Costa Rica",
      es: "Costa Rica",
    },
    description: {
      en: "A jungle villa composed of sculpted earth-toned volumes, open living spaces and existing trees that rise through the architecture.",
      es: "Una villa en la selva compuesta por volúmenes esculpidos en tonos tierra, espacios abiertos y árboles existentes que atraviesan la arquitectura.",
    },
    seoTitle: {
      en: "Jungle villa in Nosara, Costa Rica — Villa Nosara",
      es: "Villa en la selva de Nosara, Costa Rica — Villa Nosara",
    },
    seoDescription: {
      en: "A jungle villa with sculpted earth-toned volumes, open living spaces and existing trees rising through the architecture. Designed by Santiago Architecture.",
      es: "Villa en la selva con volúmenes esculpidos en tonos tierra, espacios abiertos y árboles existentes que atraviesan la arquitectura. Diseño de Santiago Architecture.",
    },
  },
  {
    slug: "oficinas-mountain-nazca",
    year: 2017,
    latitude: 19.4326,
    longitude: -99.1332,
    area: "—",
    category: "workplace",
    images: [
      "/projects/oficinas-mountain-nazca/01.png",
      "/projects/oficinas-mountain-nazca/02.png",
      "/projects/oficinas-mountain-nazca/03.png",
      "/projects/oficinas-mountain-nazca/04.png",
      "/projects/oficinas-mountain-nazca/05.png",
      "/projects/oficinas-mountain-nazca/06.png",
      "/projects/oficinas-mountain-nazca/07.png",
      "/projects/oficinas-mountain-nazca/08.png",
      "/projects/oficinas-mountain-nazca/09.png",
      "/projects/oficinas-mountain-nazca/10.png",
      "/projects/oficinas-mountain-nazca/11.png",
      "/projects/oficinas-mountain-nazca/12.png",
      "/projects/oficinas-mountain-nazca/13.png",
    ],
    coverFocus: "50% 48%",
    name: {
      en: "Mountain Nazca Offices",
      es: "Mountain Nazca Offices",
    },
    city: {
      en: "Mexico City",
      es: "Ciudad de México",
    },
    country: {
      en: "Mexico",
      es: "México",
    },
    description: {
      en: "Santiago Architecture designed and oversaw the fabrication of the prefabricated furniture for this workplace. Each plywood piece was produced off site and assembled through joinery alone, without screws or glue.",
      es: "Santiago Architecture diseñó y supervisó la fabricación del mobiliario prefabricado para este espacio de trabajo. Cada pieza de madera contrachapada se produjo fuera de sitio y se armó únicamente mediante ensambles, sin tornillos ni pegamento.",
    },
    scope: {
      en: "Furniture design and fabrication",
      es: "Diseño y fabricación de mobiliario",
    },
    credit: {
      en: "In collaboration with Esteban Sepúlveda and Rodolfo Anaya.",
      es: "En colaboración con Esteban Sepúlveda y Rodolfo Anaya.",
    },
    publication: {
      label: {
        en: "Published on ArchDaily",
        es: "Publicado en ArchDaily",
      },
      url: "https://www.archdaily.com/es/889449/mountain-nazca-mar-arquitectos-plus-xamploo",
    },
    seoTitle: {
      en: "Screwless prefab office furniture in Mexico City",
      es: "Mobiliario prefabricado sin tornillos para oficinas en CDMX",
    },
    seoDescription: {
      en: "Plywood furniture designed and prefabricated for the Mountain Nazca offices, assembled through joinery alone, without screws or glue. By Santiago Architecture.",
      es: "Mobiliario de madera contrachapada diseñado y fabricado fuera de sitio para las oficinas de Mountain Nazca, armado solo con ensambles, sin tornillos ni pegamento.",
    },
  },
  {
    slug: "cabin-tulum",
    year: 2023,
    latitude: 20.178,
    longitude: -87.455,
    area: "—",
    category: "residential",
    categories: ["tinyLiving"],
    images: [
      "/projects/cabin-tulum/01.png",
      "/projects/cabin-tulum/02.png",
      "/projects/cabin-tulum/03.png",
    ],
    portraitImages: [
      "/projects/cabin-tulum/01.png",
      "/projects/cabin-tulum/02.png",
      "/projects/cabin-tulum/03.png",
    ],
    coverFocus: "50% 48%",
    name: {
      en: "Cabin Tulum",
      es: "Cabin Tulum",
    },
    city: {
      en: "Tulum",
      es: "Tulum",
    },
    country: {
      en: "Mexico",
      es: "México",
    },
    description: {
      en: "A compact thatched retreat defined by an expressive timber framework, stone, glass and curved geometry, set in close relation to the tropical canopy.",
      es: "Un refugio compacto de cubierta de paja definido por un entramado expresivo de madera, piedra, vidrio y geometrías curvas, en relación cercana con el dosel tropical.",
    },
    seoTitle: {
      en: "Thatched-roof jungle cabin in Tulum",
      es: "Cabaña con techo de paja en la selva de Tulum",
    },
    seoDescription: {
      en: "A compact thatched retreat with an expressive timber frame, stone, glass and curved geometry, set close to the Tulum jungle canopy. Designed by Santiago Architecture.",
      es: "Refugio compacto con cubierta de paja, entramado de madera, piedra, vidrio y geometrías curvas, en relación cercana con la selva de Tulum. Diseño de Santiago Architecture.",
    },
  },
  {
    slug: "bali-resort",
    year: 2024,
    latitude: -8.5069,
    longitude: 115.2625,
    area: "—",
    category: "hospitality",
    images: [
      "/projects/bali-resort/01.png",
      "/projects/bali-resort/02.png",
      "/projects/bali-resort/03.png",
      "/projects/bali-resort/04.png",
      "/projects/bali-resort/05.png",
    ],
    portraitImages: [
      "/projects/bali-resort/04.png",
      "/projects/bali-resort/05.png",
    ],
    coverFocus: "48% 42%",
    name: {
      en: "Bali Resort",
      es: "Bali Resort",
    },
    city: {
      en: "Bali",
      es: "Bali",
    },
    country: {
      en: "Indonesia",
      es: "Indonesia",
    },
    description: {
      en: "A bamboo eco-resort composed of elevated pavilions, woven canopies and terraced pools distributed through the Balinese landscape.",
      es: "Un eco-resort de bambú compuesto por pabellones elevados, cubiertas tejidas y piscinas en terrazas distribuidas a través del paisaje balinés.",
    },
    seoTitle: {
      en: "Bamboo eco-resort in Bali, Indonesia",
      es: "Eco-resort de bambú en Bali, Indonesia",
    },
    seoDescription: {
      en: "A bamboo eco-resort of elevated pavilions, woven canopies and terraced pools spread across the Balinese landscape. Designed by Santiago Architecture.",
      es: "Eco-resort de bambú con pabellones elevados, cubiertas tejidas y piscinas en terrazas a través del paisaje de Bali. Diseño de Santiago Architecture.",
    },
  },
  {
    slug: "costa-rica-spa",
    year: 2025,
    latitude: 9.75,
    longitude: -83.75,
    area: "—",
    category: "hospitality",
    images: [
      "/projects/costa-rica-spa/ChatGPT_Image_19_ago_2026__02_08_54_a.m.__4_.png",
      "/projects/costa-rica-spa/ChatGPT_Image_19_ago_2026__02_08_51_a.m.__1_.png",
      "/projects/costa-rica-spa/ChatGPT_Image_19_ago_2026__02_09_00_a.m.__3_.png",
      "/projects/costa-rica-spa/eb8375fb-1b32-41c6-8db5-bd69dce8e693-2a1ca555-333b-4839-a155-f49be36604fb.png",
      "/projects/costa-rica-spa/ChatGPT_Image_19_ago_2026__02_08_59_a.m.__1_.png",
      "/projects/costa-rica-spa/ChatGPT_Image_19_ago_2026__02_09_01_a.m.__4_.png",
    ],
    coverFocus: "50% 50%",
    name: {
      en: "Costa Rica Spa",
      es: "Costa Rica Spa",
    },
    city: {
      en: "",
      es: "",
    },
    country: {
      en: "Costa Rica",
      es: "Costa Rica",
    },
    description: {
      en: "A spa immersed in the Costa Rican jungle, whose form is based on sacred geometry — a curved multi-level building with terraces, pools and pathways integrated into the landscape.",
      es: "Un spa inmerso en la selva de Costa Rica, cuya forma se basa en geometría sagrada: un edificio curvo de varios niveles con terrazas, piscinas y recorridos integrados al paisaje.",
    },
    credit: {
      en: "In collaboration with Christopher Landeros.",
      es: "En colaboración con Christopher Landeros.",
    },
    seoTitle: {
      en: "Jungle spa in Costa Rica based on sacred geometry",
      es: "Spa en la selva de Costa Rica con geometría sagrada",
    },
    seoDescription: {
      en: "A curved, multi-level spa in the Costa Rican jungle based on sacred geometry, with terraces, pools and pathways woven into the landscape. With Christopher Landeros.",
      es: "Spa curvo de varios niveles en la selva de Costa Rica, basado en geometría sagrada, con terrazas, piscinas y recorridos integrados al paisaje. Con Christopher Landeros.",
    },
  },
  {
    slug: "punta-cana",
    year: 2026,
    latitude: 18.5601,
    longitude: -68.3725,
    area: "—",
    category: "residential",
    images: [
      "/projects/punta-cana/ChatGPT_Image_19_ago_2026__12_27_47_a.m.__1_.png",
      "/projects/punta-cana/ChatGPT_Image_19_ago_2026__12_27_48_a.m.__5_.png",
      "/projects/punta-cana/ChatGPT_Image_19_ago_2026__12_27_48_a.m.__4_.png",
      "/projects/punta-cana/ChatGPT_Image_19_ago_2026__12_27_49_a.m.__6_.png",
      "/projects/punta-cana/ChatGPT_Image_19_ago_2026__12_27_48_a.m.__3_.png",
      "/projects/punta-cana/ChatGPT_Image_19_ago_2026__12_27_48_a.m.__2_.png",
    ],
    coverFocus: "50% 50%",
    name: {
      en: "Punta Cana",
      es: "Punta Cana",
    },
    city: {
      en: "Punta Cana",
      es: "Punta Cana",
    },
    country: {
      en: "Dominican Republic",
      es: "República Dominicana",
    },
    description: {
      en: "Conceptual façade design for a residential building in Punta Cana.",
      es: "Diseño conceptual de fachada para un edificio residencial en Punta Cana.",
    },
    credit: {
      en: "In collaboration with architect Miguel Braun.",
      es: "En colaboración con el arquitecto Miguel Braun.",
    },
    scope: {
      en: "Conceptual façade design",
      es: "Diseño conceptual de fachada",
    },
    seoTitle: {
      en: "Residential building façade concept in Punta Cana",
      es: "Fachada para edificio residencial en Punta Cana",
    },
    seoDescription: {
      en: "Conceptual façade design for a residential building in Punta Cana, Dominican Republic, in collaboration with architect Miguel Braun.",
      es: "Diseño conceptual de fachada para un edificio residencial en Punta Cana, República Dominicana, en colaboración con el arquitecto Miguel Braun.",
    },
  },
  {
    slug: "awen",
    year: 2023,
    latitude: 20.2114,
    longitude: -87.4654,
    area: "—",
    category: "residential",
    images: [
      "/projects/awen/ChatGPT_Image_19_ago_2026__12_42_18_a.m.__1_.png",
      "/projects/awen/ChatGPT_Image_19_ago_2026__12_42_18_a.m.__2_.png",
    ],
    coverFocus: "50% 50%",
    name: {
      en: "Awen",
      es: "Awen",
    },
    city: {
      en: "Tulum",
      es: "Tulum",
    },
    country: {
      en: "Mexico",
      es: "México",
    },
    description: {
      en: "A villa in Tulum shaped by flowing white volumes, generous arched openings and tropical vegetation integrated across its façades.",
      es: "Una villa en Tulum definida por volúmenes blancos fluidos, amplios vanos arqueados y vegetación tropical integrada en sus fachadas.",
    },
    seoTitle: {
      en: "Tulum villa with white volumes and arches — Awen",
      es: "Villa en Tulum con arcos y volúmenes blancos — Awen",
    },
    seoDescription: {
      en: "A villa in Tulum with flowing white volumes, generous arched openings and tropical vegetation across its façades. Designed by Santiago Architecture.",
      es: "Villa en Tulum con volúmenes blancos fluidos, amplios vanos arqueados y vegetación tropical integrada en sus fachadas. Diseño de Santiago Architecture.",
    },
  },
  {
    slug: "veleta-tulum",
    year: 2022,
    latitude: 20.2114,
    longitude: -87.4654,
    area: "—",
    category: "residential",
    images: [
      "/projects/veleta-tulum/ChatGPT_Image_19_ago_2026__12_41_06_a.m.__1_.png",
      "/projects/veleta-tulum/ChatGPT_Image_19_ago_2026__12_41_06_a.m.__2_.png",
    ],
    coverFocus: "50% 50%",
    name: {
      en: "Veleta",
      es: "Veleta",
    },
    city: {
      en: "Tulum",
      es: "Tulum",
    },
    country: {
      en: "Mexico",
      es: "México",
    },
    description: {
      en: "A tropical residential building with curved balconies, a flowing bamboo roof and vegetation integrated throughout its façades.",
      es: "Un edificio residencial tropical con balcones curvos, una cubierta fluida de bambú y vegetación integrada en sus fachadas.",
    },
    seoTitle: {
      en: "Residential building with a bamboo roof in Tulum — Veleta",
      es: "Edificio residencial con techo de bambú en Tulum — Veleta",
    },
    seoDescription: {
      en: "A tropical residential building in Tulum with curved balconies, a flowing bamboo roof and vegetation across its façades. Designed by Santiago Architecture.",
      es: "Edificio residencial tropical en Tulum con balcones curvos, una cubierta fluida de bambú y vegetación integrada en sus fachadas. Diseño de Santiago Architecture.",
    },
  },
  {
    slug: "sensual-sanctuary",
    year: 2025,
    latitude: 9.93,
    longitude: -84.09,
    area: "—",
    category: "hospitality",
    images: [
      "/projects/sensual-sanctuary/ChatGPT_Image_19_ago_2026__01_32_43_a.m.png",
      "/projects/sensual-sanctuary/ChatGPT_Image_19_ago_2026__01_32_51_a.m.__1_.png",
      "/projects/sensual-sanctuary/ChatGPT_Image_19_ago_2026__01_32_51_a.m.__2_.png",
    ],
    coverFocus: "50% 50%",
    name: {
      en: "Sensual Sanctuary",
      es: "Sensual Sanctuary",
    },
    city: {
      en: "",
      es: "",
    },
    country: {
      en: "Costa Rica",
      es: "Costa Rica",
    },
    description: {
      en: "A sanctuary of organic pavilions integrated into a mountainous tropical landscape, with lightweight roofs and intimate units.",
      es: "Un santuario de pabellones orgánicos integrado en un paisaje tropical montañoso, con cubiertas ligeras y unidades íntimas.",
    },
    seoTitle: {
      en: "Organic pavilion sanctuary in Costa Rica",
      es: "Santuario de pabellones orgánicos en Costa Rica",
    },
    seoDescription: {
      en: "A sanctuary of organic pavilions with lightweight roofs and intimate units, set in a mountainous tropical landscape in Costa Rica. Designed by Santiago Architecture.",
      es: "Santuario de pabellones orgánicos con cubiertas ligeras y unidades íntimas, integrado en un paisaje tropical de montaña en Costa Rica. Diseño de Santiago Architecture.",
    },
  },
  {
    slug: "jungle-house-tulum",
    year: 2026,
    latitude: 20.195,
    longitude: -87.448,
    area: "—",
    category: "residential",
    images: [
      "/projects/jungle-house-tulum/01.png",
      "/projects/jungle-house-tulum/02.png",
      "/projects/jungle-house-tulum/03.png",
      "/projects/jungle-house-tulum/04.png",
      "/projects/jungle-house-tulum/05.png",
      "/projects/jungle-house-tulum/06.png",
      "/projects/jungle-house-tulum/07.png",
      "/projects/jungle-house-tulum/08.png",
      "/projects/jungle-house-tulum/09.png",
      "/projects/jungle-house-tulum/10.png",
    ],
    portraitImages: [
      "/projects/jungle-house-tulum/01.png",
      "/projects/jungle-house-tulum/02.png",
      "/projects/jungle-house-tulum/03.png",
      "/projects/jungle-house-tulum/04.png",
      "/projects/jungle-house-tulum/05.png",
      "/projects/jungle-house-tulum/06.png",
      "/projects/jungle-house-tulum/07.png",
      "/projects/jungle-house-tulum/08.png",
      "/projects/jungle-house-tulum/09.png",
      "/projects/jungle-house-tulum/10.png",
    ],
    coverFocus: "50% 42%",
    name: {
      en: "Jungle House Tulum",
      es: "Jungle House Tulum",
    },
    city: {
      en: "Tulum",
      es: "Tulum",
    },
    country: {
      en: "Mexico",
      es: "México",
    },
    description: {
      en: "A residence defined by chukum finishes and soft geometries, designed around shaded courtyards and tropical vegetation in Tulum.",
      es: "Una residencia definida por acabados de chukum y geometrías suaves, organizada alrededor de patios sombreados y vegetación tropical en Tulum.",
    },
    seoTitle: {
      en: "Jungle house in Tulum with chukum finishes",
      es: "Casa en la selva de Tulum con chukum — Jungle House",
    },
    seoDescription: {
      en: "A residence in Tulum with chukum finishes and soft geometries, set around shaded courtyards and tropical vegetation. Designed by Santiago Architecture.",
      es: "Residencia en Tulum con acabados de chukum y geometrías suaves, organizada alrededor de patios sombreados y vegetación tropical. Diseño de Santiago Architecture.",
    },
  },
];

/** Most visually striking projects first (list, hero, next-project flow). */
const ATTRACTIVENESS_ORDER = [
  "costa-rica-spa",
  "sensual-sanctuary",
  "casa-sisal",
  "awen",
  "veleta-tulum",
  "punta-cana",
  "jungle-house-tulum",
  "cabin-tulum",
  "casa-manglar",
  "villa-nosara",
  "oficinas-mountain-nazca",
  "el-eden-tulum",
  "hexodome-cancun",
  "bali-resort",
  "restaurante-nosara",
  "casa-nosara",
  "aldea-uh-may",
  "tiny-home-costa-rica",
  "tiny-home-spain",
  "tiny-home-1-bedroom",
  "tiny-house-costa-rica",
] as const;

/** Serve the uploaded files in public/projects — no HD remap or re-encode. */
export const projects: Project[] = (() => {
  const bySlug = new Map(
    projectsData.map((project) => [project.slug, project]),
  );
  const ordered: Project[] = [];
  for (const slug of ATTRACTIVENESS_ORDER) {
    const project = bySlug.get(slug);
    if (project) {
      ordered.push(project);
      bySlug.delete(slug);
    }
  }
  for (const project of bySlug.values()) ordered.push(project);
  return ordered;
})();

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Primary category plus any additional filter memberships, without duplicates. */
export function getProjectCategories(project: Project): Category[] {
  return Array.from(new Set([project.category, ...(project.categories ?? [])]));
}

/** Prefer Tiny Living for SEO titles when a project belongs to that category. */
export function getProjectSeoType(project: Project): Category {
  return getProjectCategories(project).includes("tinyLiving")
    ? "tinyLiving"
    : project.category;
}

export function getLocalized(
  value: LocalizedString,
  locale: LocaleCode,
): string {
  return value[locale] ?? value.en;
}

/** Display as "city, country". */
export function formatPlace(project: Project, locale: LocaleCode): string {
  const country = getLocalized(project.country, locale).trim();
  const city = getLocalized(project.city, locale).trim();
  if (!city) return country;
  if (!country) return city;
  return `${city}, ${country}`;
}

/** True when area should appear in the UI (omit placeholders like "—"). */
export function hasDisplayArea(area: string): boolean {
  const value = area.trim();
  return Boolean(value) && value !== "—" && value !== "-" && value !== "–";
}

/** Location · Year · Area · Status · Scope — omits missing parts. */
export function formatProjectFacts(
  project: Project,
  locale: LocaleCode,
): string {
  const parts: string[] = [];
  const place = formatPlace(project, locale);
  if (place) parts.push(place);
  if (project.year) parts.push(String(project.year));
  if (hasDisplayArea(project.area)) parts.push(project.area.trim());
  if (project.status) parts.push(getLocalized(project.status, locale));
  if (project.scope) parts.push(getLocalized(project.scope, locale));
  return parts.join(" · ");
}

export function getNextProject(slug: string): Project | undefined {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return undefined;
  return projects[(index + 1) % projects.length];
}

export function filterProjects(category?: string | null): Project[] {
  if (!category || category === "all") return projects;
  return projects.filter((project) =>
    getProjectCategories(project).includes(category as Category),
  );
}
