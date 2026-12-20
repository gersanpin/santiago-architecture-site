import type { Locale } from "@/i18n/routing";
import { blogSlugs, type BlogPostId } from "@/lib/blog-slugs";

/**
 * Blog articles. General knowledge only: they do not describe the studio's
 * projects or claim the studio uses a technique unless Gerardo confirmed it.
 */
export type BlogBlock =
  | { h2: string }
  | { p: string }
  | { ul: string[] }
  /** Links to the studio's own projects, by slug (src/data/projects.ts). */
  | { projects: string[] };

export type BlogPost = {
  id: BlogPostId;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  title: Record<Locale, string>;
  /** Title shown in Google results, when it should differ from the page heading. */
  seoTitle?: Record<Locale, string>;
  description: Record<Locale, string>;
  body: Record<Locale, BlogBlock[]>;
};

const posts: BlogPost[] = [
  {
    id: "nosara",
    date: "2026-12-08",
    title: {
      es: "Construir una casa en Nosara, Costa Rica: lo que debes saber antes de empezar",
      en: "Building a home in Nosara, Costa Rica: what to know before you start",
    },
    description: {
      es: "Lo que conviene revisar antes de comprar un terreno o diseñar una casa en Nosara: uso de suelo, disponibilidad de agua, zona marítimo terrestre, reglas del Refugio de Ostional, permisos y clima.",
      en: "What to check before buying land or designing a home in Nosara: land use, water availability, the maritime-terrestrial zone, the Ostional refuge rules, permits, and climate.",
    },
    seoTitle: {
      es: "Construir una casa en Nosara: terreno, agua y permisos",
      en: "Building a home in Nosara, Costa Rica: land, water, permits",
    },
    body: {
      es: [
        { p: "Nosara, en la costa pacífica de la península de Nicoya, en Guanacaste, se ha convertido en uno de los lugares de Costa Rica donde más personas quieren construir una casa. Sus playas, su bosque y su ritmo tranquilo son justamente lo que lo hace valioso, y también la razón por la que construir ahí requiere más planeación que en otros lugares. Estos son los puntos que conviene revisar antes de comprar un terreno o empezar un diseño." },
        { h2: "1. Revisar el terreno antes de comprar" },
        { p: "En Costa Rica, el primer documento que conviene pedir es el certificado de uso de suelo, que indica qué se puede construir en la propiedad. Nosara pertenece al cantón de Nicoya, así que se solicita en la Municipalidad de Nicoya. Lo recomendable es obtenerlo antes de firmar cualquier compromiso de compra. También conviene revisar:" },
        { ul: [
          "La certificación literal de la propiedad en el Registro Nacional y su plano catastrado.",
          "El acceso por un camino público y cómo llega a la propiedad.",
          "La topografía, los cauces de agua y las zonas que se inundan en la temporada de lluvias.",
          "Si una parte del terreno está dentro de la zona marítimo terrestre o de un área protegida.",
        ] },
        { h2: "2. El agua: la pregunta clave en Nosara" },
        { p: "Para obtener un permiso de construcción se necesita una carta de disponibilidad de agua. En Nosara, el agua la administran asociaciones comunales (ASADAS), supervisadas por el Instituto Costarricense de Acueductos y Alcantarillados (AyA). En los últimos años, varias ASADAS del cantón de Nicoya no han podido emitir cartas nuevas porque sus sistemas o sus acuíferos estaban al límite. Antes de comprar, pregunta a la ASADA que da servicio a la propiedad si puede emitir la carta, y pide la respuesta por escrito." },
        { p: "La captación de lluvia, los equipos ahorradores y el tratamiento de aguas residuales en el sitio no sustituyen la carta, pero reducen la presión sobre un acuífero que comparte toda la comunidad." },
        { h2: "3. La zona marítimo terrestre" },
        { p: "Según la Ley 6043, los primeros 200 metros tierra adentro, medidos desde la línea de pleamar ordinaria, pertenecen al Estado. Los primeros 50 metros son zona pública, donde nadie puede construir ni reclamar derechos. Los 150 metros restantes son zona restringida y solo pueden usarse mediante una concesión municipal, siempre que exista un plan regulador costero aprobado. Por eso, un terreno frente al mar en Nosara no es necesariamente una propiedad titulada: conviene revisar qué parte queda dentro de esos 200 metros." },
        { h2: "4. El Refugio de Ostional y su zona de amortiguamiento" },
        { p: "Buena parte de la costa de Nosara, incluidas playa Guiones y playa Pelada, está dentro de la zona de amortiguamiento del Refugio Nacional de Vida Silvestre Ostional, una de las playas de anidación más importantes de la tortuga lora. La Municipalidad de Nicoya ha aplicado reglas de construcción específicas para esta zona: límites de cobertura del lote y de altura, tratamiento de aguas residuales y una iluminación que no se vea desde la playa, porque la luz artificial desorienta a las tortugas que anidan y a las crías." },
        { p: "Estas reglas han pasado por impugnaciones y suspensiones en los tribunales, y Nosara todavía no tiene un plan regulador propio aprobado. Antes de diseñar, pregunta a la municipalidad qué normativa está vigente para tu propiedad. Organizaciones locales como la Asociación Cívica de Nosara también publican información y actualizaciones." },
        { h2: "5. Permisos: el camino habitual" },
        { ul: [
          "Certificado de uso de suelo de la Municipalidad de Nicoya.",
          "Planos elaborados por profesionales incorporados al Colegio Federado de Ingenieros y de Arquitectos (CFIA) y presentados en su plataforma digital, APC.",
          "Trámite ambiental ante la SETENA: para la mayoría de las viviendas unifamiliares es un formulario simplificado, mientras que los proyectos mayores requieren una viabilidad ambiental formal.",
          "Carta de disponibilidad de agua.",
          "Póliza de riesgos del trabajo del Instituto Nacional de Seguros (INS) y, al final, la licencia de construcción municipal.",
        ] },
        { p: "Los requisitos cambian entre municipalidades y con el tiempo, así que conviene confirmar la lista vigente con la municipalidad y con los profesionales a cargo del proyecto." },
        { h2: "6. El clima: temporada seca y temporada verde" },
        { p: "Nosara tiene una temporada seca de diciembre a abril y una temporada de lluvias de mayo a noviembre; las lluvias más fuertes suelen caer en septiembre y octubre. La lluvia afecta el movimiento de tierra, la cimentación y los caminos de acceso, que en su mayoría son de lastre. Muchos proyectos programan los trabajos más delicados para la temporada seca." },
        { p: "El diseño debe responder a las dos temporadas: sombra profunda y ventilación cruzada para el calor; cubiertas amplias y buenos drenajes para la lluvia; y materiales que resistan la humedad, el salitre y las termitas." },
        { h2: "7. Diseñar con el bosque, no contra él" },
        { p: "En Nosara, el bosque es parte del valor de la propiedad y del carácter de la comunidad. Conservar los árboles existentes, ubicar la casa donde menos afecte al terreno y tratar bien las aguas residuales protegen tanto el entorno como el valor de la casa a largo plazo. Además, en Costa Rica la tala de árboles requiere, por lo general, un permiso." },
        { h2: "Antes de empezar" },
        { p: "Antes de comprar un terreno en Nosara, vale la pena que un arquitecto y un abogado local revisen la propiedad: uso de suelo, agua, normativa y accesos. Unas semanas de revisión pueden evitar años de problemas." },
      ],
      en: [
        { p: "Nosara, on the Pacific coast of the Nicoya Peninsula in Guanacaste, has become one of the places in Costa Rica where more and more people want to build a home. Its beaches, forest, and quiet pace are exactly what make it valuable, and also why building there takes more planning than in many other places. These are the points worth checking before buying land or starting a design." },
        { h2: "1. Check the land before you buy" },
        { p: "In Costa Rica, the first document to request is the land-use certificate (certificado de uso de suelo), which states what can be built on the property. Nosara belongs to the canton of Nicoya, so the request goes to the Municipality of Nicoya. Ideally, get it before signing any purchase agreement. It is also worth checking:" },
        { ul: [
          "The property's registry certificate from the National Registry and its survey plan (plano catastrado).",
          "Access from a public road and how it reaches the property.",
          "Topography, streams, and areas that flood in the rainy season.",
          "Whether part of the land lies within the maritime-terrestrial zone or a protected area.",
        ] },
        { h2: "2. Water: the key question in Nosara" },
        { p: "A building permit requires a water availability letter. In Nosara, water is managed by community water associations (ASADAs), supervised by the national water institute, AyA. In recent years, several ASADAs in the canton of Nicoya have been unable to issue new letters because their systems or aquifers were at capacity. Before buying, ask the ASADA that serves the property whether it can issue a letter, and get the answer in writing." },
        { p: "Rainwater harvesting, efficient fixtures, and on-site wastewater treatment do not replace the letter, but they reduce the pressure on an aquifer the whole community shares." },
        { h2: "3. The maritime-terrestrial zone" },
        { p: "Under Law 6043, the first 200 meters inland from the ordinary high-tide line belong to the State. The first 50 meters are a public zone where no one may build or claim rights. The remaining 150 meters are a restricted zone that can only be used through a municipal concession, and only where an approved coastal zoning plan exists. A beachfront lot in Nosara is therefore not necessarily titled land: check how much of it lies within those 200 meters." },
        { h2: "4. The Ostional refuge and its buffer zone" },
        { p: "Much of Nosara's coast, including Playa Guiones and Playa Pelada, lies within the buffer zone of the Ostional National Wildlife Refuge, one of the most important nesting beaches for olive ridley sea turtles. The Municipality of Nicoya has applied specific building rules in this zone: limits on lot coverage and height, wastewater treatment, and lighting that cannot be seen from the beach, because artificial light disorients nesting turtles and hatchlings." },
        { p: "These rules have gone through court challenges and suspensions, and Nosara does not yet have its own approved zoning plan (plan regulador). Before designing, ask the municipality which rules are in force for your property. Local organizations such as the Nosara Civic Association also publish information and updates." },
        { h2: "5. Permits: the usual path" },
        { ul: [
          "Land-use certificate from the Municipality of Nicoya.",
          "Plans by professionals registered with the Colegio Federado de Ingenieros y de Arquitectos (CFIA), submitted through its online platform, APC.",
          "Environmental review with SETENA: for most single-family homes it is a simplified form, while larger projects require a formal environmental viability.",
          "Water availability letter.",
          "Workers' compensation insurance from the Instituto Nacional de Seguros (INS) and, finally, the municipal building permit.",
        ] },
        { p: "Requirements vary between municipalities and change over time, so confirm the current list with the municipality and with the professionals in charge of the project." },
        { h2: "6. Climate: dry season and green season" },
        { p: "Nosara has a dry season from December to April and a rainy season from May to November, with the heaviest rain usually in September and October. Rain affects earthworks, foundations, and access roads, most of which are gravel. Many projects schedule the most delicate work for the dry season." },
        { p: "The design has to respond to both seasons: deep shade and cross ventilation for the heat; wide roofs and good drainage for the rain; and materials that withstand humidity, salt air, and termites." },
        { h2: "7. Design with the forest, not against it" },
        { p: "In Nosara, the forest is part of the property's value and of the community's character. Keeping existing trees, placing the house where it affects the land least, and treating wastewater properly protect both the environment and the long-term value of the home. In Costa Rica, cutting down trees also generally requires a permit." },
        { h2: "Before you start" },
        { p: "Before buying land in Nosara, it is worth having an architect and a local lawyer review the property: land use, water, zoning rules, and access. A few weeks of checks can prevent years of problems." },
      ],
    },
  },
  {
    id: "chukum",
    date: "2026-12-08",
    title: {
      es: "Qué es el chukum: el acabado maya que define la arquitectura de Tulum",
      en: "What is chukum: the Maya finish that defines Tulum's architecture",
    },
    description: {
      es: "El chukum es un acabado maya de cal y resina de un árbol de Yucatán. Cómo se prepara, sus ventajas, sus cuidados y dónde usarlo: muros, pisos y albercas.",
      en: "Chukum is a Maya finish made with lime and the resin of a Yucatán tree. How it is made, its pros and cons, and where to use it: walls, floors, and pools.",
    },
    seoTitle: {
      es: "Chukum: qué es, cómo se prepara y dónde usarlo",
      en: "Chukum: what it is, how it is made, and where to use it",
    },
    body: {
      es: [
        { p: "Si has visto fotos de Tulum, has visto chukum: esos muros, pisos y albercas de tono arena cálido, con una textura suave que parece hecha a mano. No es una moda reciente. Es una técnica de origen maya que se volvió a usar en la arquitectura contemporánea de la península de Yucatán." },
        { h2: "De dónde viene" },
        { p: "El chukum es un árbol nativo de la península de Yucatán (Havardia albicans). Su corteza se hierve en agua durante varios días hasta obtener un líquido oscuro, rico en resinas y taninos. Ese líquido se mezcla con cal y un agregado fino de piedra caliza para preparar un recubrimiento que repele el agua. Los mayas lo usaban para proteger construcciones y depósitos de agua." },
        { h2: "Por qué se usa tanto hoy" },
        { ul: [
          "Resistencia al agua: por eso se usa en baños, regaderas, lavabos y albercas.",
          "Color y textura: tonos que van del crema al café claro, que combinan con la piedra, la madera y la vegetación.",
          "Superficies continuas: permite cubrir muros curvos, bancas y pisos sin juntas, algo muy útil en la arquitectura de formas orgánicas.",
          "Identidad local: es un material con historia en la región, no una importación.",
        ] },
        { h2: "Lo que conviene saber antes de elegirlo" },
        { ul: [
          "Depende de la mano de obra. La calidad final varía mucho según la experiencia de quien lo aplica.",
          "No hay dos acabados iguales. El tono cambia según la mezcla, el clima y la aplicación; es parte de su encanto, pero hay que aceptarlo.",
          "Requiere mantenimiento. Como otros recubrimientos a base de cal, puede presentar fisuras finas o manchas con el tiempo, y suele sellarse y repararse por zonas.",
          "Existen versiones industriales. Hay productos premezclados que se venden como chukum; conviene preguntar de qué están hechos, porque algunos usan cemento y se comportan de forma distinta.",
        ] },
        { h2: "Dónde funciona mejor" },
        { p: "Funciona muy bien en climas cálidos, en espacios que se abren al exterior y en proyectos que buscan una relación directa con el paisaje. En albercas y zonas húmedas es donde más se aprecia su resistencia al agua, siempre que la base esté bien impermeabilizada y el aplicador conozca el material." },
        { p: "Más que un acabado, el chukum es una forma de conectar un proyecto con su lugar: un material de la región, preparado con una técnica de la región." },
      ],
      en: [
        { p: "If you have seen photos of Tulum, you have seen chukum: walls, floors, and pools in a warm sand tone, with a soft, handmade texture. It is not a recent trend. It is a technique of Maya origin that has returned to contemporary architecture on the Yucatán Peninsula." },
        { h2: "Where it comes from" },
        { p: "Chukum is a tree native to the Yucatán Peninsula (Havardia albicans). Its bark is boiled in water for several days to obtain a dark liquid rich in resins and tannins. That liquid is mixed with lime and a fine limestone aggregate to make a water-repellent finish. The Maya used it to protect buildings and water reservoirs." },
        { h2: "Why it is so widely used today" },
        { ul: [
          "Water resistance: that is why it is used in bathrooms, showers, sinks, and pools.",
          "Color and texture: tones from cream to light brown that work with stone, timber, and vegetation.",
          "Continuous surfaces: it can cover curved walls, benches, and floors without joints, which is very useful in organic architecture.",
          "Local identity: it is a material with history in the region, not an import.",
        ] },
        { h2: "What to know before choosing it" },
        { ul: [
          "It depends on craftsmanship. The final quality varies a lot with the experience of the person applying it.",
          "No two finishes are the same. The tone changes with the mix, the weather, and the application; it is part of its charm, but you have to accept it.",
          "It needs maintenance. Like other lime-based finishes, it can show fine cracks or stains over time, and it is usually sealed and repaired in patches.",
          "Industrial versions exist. Some premixed products are sold as chukum; ask what they are made of, because some use cement and behave differently.",
        ] },
        { h2: "Where it works best" },
        { p: "It works very well in warm climates, in spaces that open to the outdoors, and in projects that seek a direct relationship with the landscape. Pools and wet areas are where its water resistance shows most, as long as the base is properly waterproofed and the applicator knows the material." },
        { p: "More than a finish, chukum is a way to connect a project with its place: a material from the region, prepared with a technique from the region." },
      ],
    },
  },
  {
    id: "ferrocement",
    date: "2026-12-08",
    title: {
      es: "Ferrocemento: cómo construir formas orgánicas con muy poco material",
      en: "Ferrocement: building organic forms with very little material",
    },
    description: {
      es: "Qué es el ferrocemento: un sistema constructivo de mortero y malla metálica para cubiertas, cúpulas y muros curvos muy delgados. Su historia, ventajas y límites.",
      en: "What ferrocement is: a building system of mortar and steel mesh for very thin curved roofs, domes, and walls. Its history, advantages, and limits in the tropics.",
    },
    seoTitle: {
      es: "Ferrocemento: qué es, cómo se construye, ventajas y límites",
      en: "Ferrocement: what it is, how it is built, pros and cons",
    },
    body: {
      es: [
        { p: "El ferrocemento es una de las técnicas más interesantes para quien busca arquitectura de formas curvas. Con capas delgadas de mortero y malla metálica se pueden construir cáscaras, cúpulas, muros ondulados y cubiertas que serían muy difíciles o costosos de construir con otros sistemas." },
        { h2: "Qué es" },
        { p: "Es un mortero de cemento y arena reforzado con varias capas de malla metálica fina, distribuidas en todo el espesor del elemento. A menudo la malla se fija sobre un esqueleto de varillas que define la forma. El resultado es una lámina delgada, de pocos centímetros, pero resistente, porque el refuerzo está repartido en lugar de concentrado." },
        { h2: "Un poco de historia" },
        { p: "A mediados del siglo XIX, el francés Joseph-Louis Lambot construyó un bote con mortero y malla de hierro, considerado uno de los primeros ejemplos de esta técnica. En el siglo XX, el ingeniero italiano Pier Luigi Nervi la desarrolló a fondo y la usó en grandes cubiertas y salas de exposición. Hoy se usa en tanques de agua, embarcaciones, cubiertas y viviendas en muchas partes del mundo." },
        { h2: "Ventajas" },
        { ul: [
          "Libertad de forma: se adapta a curvas dobles, cúpulas y superficies continuas.",
          "Poco material: los elementos son delgados y ligeros en comparación con el concreto armado convencional.",
          "Poca cimbra: la propia malla funciona como molde, por lo que se necesita muy poca obra falsa.",
          "Herramientas sencillas: se construye con mano de obra y equipo básico, lo que lo hace accesible en sitios remotos.",
        ] },
        { h2: "Límites y cuidados" },
        { ul: [
          "Mucha mano de obra: armar las mallas y aplanar el mortero es un trabajo lento y artesanal.",
          "Corrosión: si el recubrimiento de mortero es insuficiente o aparecen fisuras, la malla se puede oxidar, sobre todo cerca del mar y en climas húmedos.",
          "Curado: el mortero necesita mantenerse húmedo durante varios días para alcanzar su resistencia.",
          "Aislamiento: al ser tan delgado, aísla poco del calor. En el trópico conviene combinarlo con ventilación, sombra, cubiertas verdes u otras capas aislantes.",
          "Cálculo estructural: las formas deben ser revisadas por un ingeniero estructural.",
        ] },
        { h2: "Cuándo tiene sentido" },
        { p: "El ferrocemento tiene sentido cuando la forma es protagonista: cubiertas curvas, cúpulas, muros escultóricos o elementos que se integran al terreno. Bien diseñado y bien ejecutado, permite que la geometría de un proyecto responda al paisaje sin multiplicar el material." },
        { h2: "Proyectos de Santiago Architecture en ferrocemento" },
        { p: "En Santiago Architecture hemos diseñado varios proyectos en ferrocemento: una casa de playa en Yucatán, una casa en la selva de Tulum, una villa en la selva de Costa Rica, pabellones de retiro, un restaurante en Nosara y el acceso a un fraccionamiento en Tulum. En todos, el ferrocemento permite que las cubiertas y los muros sigan formas curvas que responden al paisaje." },
        { projects: ["casa-sisal", "jungle-house-tulum", "villa-nosara", "sensual-sanctuary", "el-eden-tulum", "restaurante-nosara"] },
      ],
      en: [
        { p: "Ferrocement is one of the most interesting techniques for anyone looking for curved architecture. With thin layers of mortar and wire mesh you can build shells, domes, undulating walls, and roofs that would be very difficult or expensive with other systems." },
        { h2: "What it is" },
        { p: "It is a cement and sand mortar reinforced with several layers of fine wire mesh, spread through the whole thickness of the element. The mesh is often fixed over a skeleton of steel bars that defines the shape. The result is a thin sheet, just a few centimeters thick, but strong, because the reinforcement is distributed rather than concentrated." },
        { h2: "A little history" },
        { p: "In the mid-19th century, the Frenchman Joseph-Louis Lambot built a boat with mortar and iron mesh, considered one of the first examples of the technique. In the 20th century, the Italian engineer Pier Luigi Nervi developed it in depth and used it in large roofs and exhibition halls. Today it is used for water tanks, boats, roofs, and homes in many parts of the world." },
        { h2: "Advantages" },
        { ul: [
          "Freedom of form: it adapts to double curves, domes, and continuous surfaces.",
          "Little material: elements are thin and light compared to conventional reinforced concrete.",
          "Little formwork: the mesh itself acts as the mold, so very little falsework is needed.",
          "Simple tools: it is built with labor and basic equipment, which makes it workable on remote sites.",
        ] },
        { h2: "Limits and care" },
        { ul: [
          "Labor-intensive: building up the mesh and plastering the mortar is slow, handmade work.",
          "Corrosion: if the mortar cover is too thin or cracks appear, the mesh can rust, especially near the sea and in humid climates.",
          "Curing: the mortar has to be kept moist for several days to reach its strength.",
          "Insulation: being so thin, it insulates little against heat. In the tropics it should be combined with ventilation, shade, green roofs, or other insulating layers.",
          "Structural design: the shapes must be checked by a structural engineer.",
        ] },
        { h2: "When it makes sense" },
        { p: "Ferrocement makes sense when form is the protagonist: curved roofs, domes, sculptural walls, or elements that merge with the ground. Well designed and well built, it lets a project's geometry respond to the landscape without multiplying the material." },
        { h2: "Santiago Architecture's ferrocement projects" },
        { p: "At Santiago Architecture we have designed several projects in ferrocement: a beach house in Yucatán, a jungle house in Tulum, a jungle villa in Costa Rica, retreat pavilions, a restaurant in Nosara, and the entrance to a residential development in Tulum. In each of them, ferrocement lets the roofs and walls follow curved forms that respond to the landscape." },
        { projects: ["casa-sisal", "jungle-house-tulum", "villa-nosara", "sensual-sanctuary", "el-eden-tulum", "restaurante-nosara"] },
      ],
    },
  },
  {
    id: "naturalBuilding",
    date: "2026-12-08",
    title: {
      es: "Bioconstrucción: qué es y qué materiales naturales se usan",
      en: "Natural building: what it is and which materials it uses",
    },
    description: {
      es: "Qué es la bioconstrucción y qué materiales usa: tierra (adobe, tapial, bajareque), madera, bambú, piedra y cal. Sus ventajas, sus retos y cómo adaptarla al trópico.",
      en: "What natural building is and which materials it uses: earth (adobe, rammed earth, cob), timber, bamboo, stone, and lime. Its benefits, challenges, and use in the tropics.",
    },
    seoTitle: {
      es: "Bioconstrucción: qué es, materiales, ventajas y retos",
      en: "Natural building: materials, techniques, pros and cons",
    },
    body: {
      es: [
        { p: "La bioconstrucción es una forma de construir que prioriza materiales naturales, locales y poco procesados, y que cuida tanto la salud de quienes habitan los espacios como el entorno. No es una técnica única, sino un conjunto de técnicas, muchas de ellas tradicionales, que hoy se combinan con conocimiento técnico contemporáneo." },
        { h2: "Materiales más comunes" },
        { ul: [
          "Tierra: adobe, tapial (tierra apisonada), bajareque (estructura de madera o carrizo rellena de barro) y técnicas de tierra moldeada.",
          "Madera: estructura, cubiertas, pisos y celosías, idealmente de origen responsable y bien protegida de la humedad y los insectos.",
          "Fibras vegetales: paja, palma y zacate para cubiertas; bambú en las regiones donde crece de forma natural.",
          "Piedra: cimientos, muros y pisos con piedra del lugar.",
          "Cal: morteros, aplanados y pinturas que dejan respirar los muros, en lugar del cemento.",
        ] },
        { h2: "Ventajas" },
        { ul: [
          "Menor energía incorporada: los materiales requieren poca transformación industrial y poco transporte.",
          "Confort: los muros de tierra regulan la humedad y la temperatura interior.",
          "Salud: menos químicos y compuestos volátiles dentro de la casa.",
          "Economía local: se aprovechan materiales y oficios de la región.",
        ] },
        { h2: "Retos" },
        { ul: [
          "El agua es el gran enemigo: la tierra y las fibras deben protegerse con buenos aleros y una base elevada. Un dicho de la bioconstrucción lo resume: «buenas botas y buen sombrero».",
          "Mano de obra especializada: no todos los constructores conocen estas técnicas.",
          "Normativa y permisos: algunos reglamentos no contemplan estos sistemas, lo que puede requerir cálculo y documentación adicionales.",
          "Mantenimiento: los acabados naturales piden revisiones periódicas.",
        ] },
        { h2: "Bioconstrucción en el trópico" },
        { p: "En climas cálidos y húmedos no siempre conviene copiar técnicas de climas secos. Los muros gruesos de tierra funcionan muy bien donde hay grandes diferencias de temperatura entre el día y la noche; en el trópico húmedo suele importar más la ventilación cruzada, la sombra, las cubiertas ligeras y bien ventiladas y los materiales que resisten la humedad y los insectos." },
        { h2: "Un enfoque híbrido" },
        { p: "Hoy es común combinar lo natural con lo convencional: cimientos de concreto con muros de tierra, estructura metálica con cubiertas de palma, o concreto con acabados de cal. La clave es usar cada material donde mejor funciona, y diseñar a partir del clima y del sitio." },
      ],
      en: [
        { p: "Natural building is a way of building that favors natural, local, minimally processed materials, and that cares for the health of the people who live in the spaces and for the environment. It is not a single technique but a set of techniques, many of them traditional, now combined with contemporary technical knowledge." },
        { h2: "Most common materials" },
        { ul: [
          "Earth: adobe, rammed earth, wattle and daub (a timber or reed frame filled with mud), and cob.",
          "Timber: structure, roofs, floors, and screens, ideally from responsible sources and well protected from moisture and insects.",
          "Plant fibers: straw, palm, and grass thatch for roofs; bamboo in regions where it grows naturally.",
          "Stone: foundations, walls, and floors with local stone.",
          "Lime: mortars, plasters, and paints that let walls breathe, instead of cement.",
        ] },
        { h2: "Benefits" },
        { ul: [
          "Lower embodied energy: the materials need little industrial processing and little transport.",
          "Comfort: earth walls regulate indoor humidity and temperature.",
          "Health: fewer chemicals and volatile compounds inside the home.",
          "Local economy: it uses materials and crafts from the region.",
        ] },
        { h2: "Challenges" },
        { ul: [
          "Water is the main enemy: earth and fibers must be protected with good overhangs and a raised base. A natural-building saying sums it up: “good boots and a good hat”.",
          "Specialized labor: not every builder knows these techniques.",
          "Codes and permits: some building codes do not cover these systems, which can require extra engineering and documentation.",
          "Maintenance: natural finishes need regular checks.",
        ] },
        { h2: "Natural building in the tropics" },
        { p: "In hot, humid climates it is not always wise to copy techniques from dry climates. Thick earth walls work very well where there are big temperature differences between day and night; in the humid tropics, cross ventilation, shade, light and well-ventilated roofs, and materials that resist moisture and insects usually matter more." },
        { h2: "A hybrid approach" },
        { p: "Today it is common to combine natural and conventional: concrete foundations with earth walls, steel structure with palm roofs, or concrete with lime finishes. The key is to use each material where it works best, and to design from the climate and the site." },
      ],
    },
  },
  {
    id: "ecovillages",
    date: "2026-12-08",
    title: {
      es: "Cómo diseñar una ecoaldea: claves del plan maestro",
      en: "How to design an eco-village: keys to the masterplan",
    },
    description: {
      es: "Cómo diseñar una ecoaldea paso a paso: terreno, agua y energía, densidad, espacios comunes, movilidad, forma legal y crecimiento por etapas del plan maestro.",
      en: "How to design an eco-village step by step: land, water and energy, density, shared spaces, mobility, legal structure, and phased growth of the masterplan.",
    },
    seoTitle: {
      es: "Cómo diseñar una ecoaldea: guía del plan maestro",
      en: "Eco-village design: how to plan an ecovillage masterplan",
    },
    body: {
      es: [
        { p: "Una ecoaldea es una comunidad diseñada para vivir de forma más sostenible, tanto en lo ambiental como en lo social. La Red Global de Ecoaldeas (Global Ecovillage Network) las describe como comunidades que se diseñan de manera participativa para regenerar su entorno social y natural. Cada vez más personas e inversionistas buscan este modelo, sobre todo en regiones tropicales como México y Costa Rica." },
        { p: "El éxito de una ecoaldea se decide en buena parte antes de construir la primera casa: en el plan maestro." },
        { h2: "1. Entender el terreno" },
        { p: "Antes de dibujar lotes hay que leer el sitio: topografía, escurrimientos de agua, tipo de suelo, vegetación existente, árboles importantes, vistas, vientos y asoleamiento. Las mejores zonas para construir suelen ser las que menos afectan al ecosistema, y las más valiosas para conservar deben quedar fuera del desarrollo." },
        { h2: "2. Agrupar en lugar de dispersar" },
        { p: "Agrupar las viviendas en conjuntos permite conservar más superficie natural, acortar caminos e instalaciones y crear vida comunitaria. Es preferible una densidad bien pensada en pocas zonas que casas repartidas por todo el terreno." },
        { h2: "3. Agua y energía como sistema" },
        { ul: [
          "Captación de agua de lluvia y almacenamiento.",
          "Tratamiento de aguas grises y negras dentro del sitio, por ejemplo con humedales construidos o biodigestores.",
          "Energía solar y diseño bioclimático para reducir la demanda desde el inicio.",
          "Manejo de residuos y compostaje.",
        ] },
        { h2: "4. Espacios comunes" },
        { p: "Una casa común, huertos, cocina compartida, talleres o espacios de bienestar son el corazón social de una ecoaldea. Su ubicación dentro del plan maestro define cómo se encuentran y conviven los habitantes." },
        { h2: "5. Movilidad" },
        { p: "Muchas ecoaldeas concentran el estacionamiento en el acceso y dejan el interior para recorridos a pie o en bicicleta. Así se reduce la superficie pavimentada y el núcleo se mantiene tranquilo." },
        { h2: "6. Reglas, forma legal y etapas" },
        { p: "Además de la arquitectura, hay que definir cómo se toman decisiones, qué es privado y qué es común, y bajo qué figura legal se organiza la comunidad, algo que cambia según el país. Planear el crecimiento por etapas permite empezar con una inversión menor y ajustar el proyecto conforme se habita." },
        { h2: "Arquitectura con identidad" },
        { p: "Un buen plan maestro también define un lenguaje arquitectónico común: materiales locales, alturas, colores y relación con la vegetación. Eso permite que cada casa sea distinta y, al mismo tiempo, que la ecoaldea se sienta como un lugar coherente, integrado a su paisaje." },
      ],
      en: [
        { p: "An eco-village is a community designed to live more sustainably, both environmentally and socially. The Global Ecovillage Network describes them as communities designed through participatory processes to regenerate their social and natural environments. More and more people and investors are looking at this model, especially in tropical regions such as Mexico and Costa Rica." },
        { p: "Much of an eco-village's success is decided before the first house is built: in the masterplan." },
        { h2: "1. Understand the land" },
        { p: "Before drawing lots, you have to read the site: topography, water runoff, soil type, existing vegetation, important trees, views, winds, and sun. The best areas to build are usually those that affect the ecosystem least, and the most valuable areas to protect should stay out of the development." },
        { h2: "2. Cluster instead of scattering" },
        { p: "Clustering homes conserves more natural land, shortens paths and utilities, and creates community life. A well-planned density in a few areas is better than houses spread across the whole property." },
        { h2: "3. Water and energy as a system" },
        { ul: [
          "Rainwater harvesting and storage.",
          "On-site treatment of grey and black water, for example with constructed wetlands or biodigesters.",
          "Solar energy and bioclimatic design to reduce demand from the start.",
          "Waste management and composting.",
        ] },
        { h2: "4. Shared spaces" },
        { p: "A common house, gardens, a shared kitchen, workshops, or wellness spaces are the social heart of an eco-village. Where they sit in the masterplan shapes how residents meet and live together." },
        { h2: "5. Mobility" },
        { p: "Many eco-villages concentrate parking at the entrance and keep the interior for walking and cycling. This reduces paved surfaces and keeps the core quiet." },
        { h2: "6. Rules, legal form, and phases" },
        { p: "Beyond the architecture, you need to define how decisions are made, what is private and what is shared, and under which legal structure the community is organized, which varies by country. Planning growth in phases lets you start with a smaller investment and adjust the project as it is lived in." },
        { h2: "Architecture with identity" },
        { p: "A good masterplan also defines a shared architectural language: local materials, heights, colors, and the relationship with vegetation. That lets every house be different while the eco-village still feels like one coherent place, integrated with its landscape." },
      ],
    },
  },
  {
    id: "organicArchitecture",
    date: "2026-12-08",
    title: {
      es: "Qué es la arquitectura orgánica",
      en: "What is organic architecture",
    },
    description: {
      es: "Qué es la arquitectura orgánica (organic architecture): sus principios y referentes, de Frank Lloyd Wright y Gaudí a Javier Senosiain, y cómo se aplica en el trópico.",
      en: "What organic architecture means: its principles and key architects, from Frank Lloyd Wright and Gaudí to Javier Senosiain, and why it suits tropical climates.",
    },
    seoTitle: {
      es: "Arquitectura orgánica: qué es, principios y referentes",
      en: "Organic architecture: meaning, principles, and key architects",
    },
    body: {
      es: [
        { p: "La arquitectura orgánica busca que un edificio forme parte de su lugar, en lugar de imponerse a él. A menudo se asocia con curvas y formas inspiradas en la naturaleza, pero su idea central es más profunda: que el sitio, el clima, los materiales y la forma de habitar definan la arquitectura." },
        { h2: "Origen del término" },
        { p: "El término fue popularizado por el arquitecto estadounidense Frank Lloyd Wright, influido por su maestro Louis Sullivan. Para Wright, un edificio orgánico crece desde su terreno, usa los materiales de forma honesta y une el interior con el exterior. Su Casa de la Cascada (Fallingwater), construida sobre un arroyo en Pensilvania en los años treinta, es uno de los ejemplos más conocidos." },
        { h2: "Principios" },
        { ul: [
          "Relación con el sitio: el edificio responde a la topografía, la vegetación, el sol y el viento.",
          "Unidad: estructura, espacio y detalle forman un todo coherente.",
          "Materiales naturales y expresados tal como son.",
          "Continuidad entre interior y exterior.",
          "Formas que se inspiran en la naturaleza, ya sea en su geometría o en su forma de crecer.",
        ] },
        { h2: "Algunos referentes" },
        { p: "Antoni Gaudí suele considerarse un precursor por su estudio de las formas naturales. A lo largo del siglo XX, arquitectos como Bruce Goff, Imre Makovecz y Bart Prince desarrollaron lenguajes propios dentro de esta corriente. En México, Javier Senosiain es uno de sus principales exponentes, con obras como la Casa Orgánica y la Casa Nautilus." },
        { h2: "Arquitectura orgánica en el trópico" },
        { p: "En climas tropicales, los principios orgánicos tienen una razón práctica además de estética. Las cubiertas amplias dan sombra y protegen de la lluvia; las formas curvas pueden guiar la ventilación; la vegetación integrada refresca y da privacidad; y los materiales de la región suelen ser los que mejor responden al clima." },
        { h2: "Más que curvas" },
        { p: "Una casa con curvas no es necesariamente orgánica, y una casa de líneas rectas puede serlo si nace de su lugar. Lo que define a la arquitectura orgánica es el proceso: estudiar el sitio, entender cómo se quiere vivir y dejar que la forma surja de esas condiciones." },
        { h2: "Proyectos de Santiago Architecture" },
        { p: "En Santiago Architecture diseñamos arquitectura orgánica en distintos climas y paisajes: casas frente al mar, villas en la selva, pabellones de retiro y espacios para la hospitalidad. En cada proyecto, la forma responde al sitio, al clima y a la manera en que se quiere vivir." },
        { projects: ["casa-sisal", "awen", "villa-nosara", "sensual-sanctuary", "casa-nosara", "hexodome-cancun"] },
      ],
      en: [
        { p: "Organic architecture seeks to make a building part of its place instead of imposing on it. It is often associated with curves and nature-inspired forms, but its central idea goes deeper: letting the site, the climate, the materials, and the way of living define the architecture." },
        { h2: "Origin of the term" },
        { p: "The term was popularized by the American architect Frank Lloyd Wright, influenced by his mentor Louis Sullivan. For Wright, an organic building grows from its ground, uses materials honestly, and unites inside and outside. His Fallingwater house, built over a stream in Pennsylvania in the 1930s, is one of the best-known examples." },
        { h2: "Principles" },
        { ul: [
          "Relationship with the site: the building responds to topography, vegetation, sun, and wind.",
          "Unity: structure, space, and detail form a coherent whole.",
          "Natural materials, expressed as they are.",
          "Continuity between inside and outside.",
          "Forms inspired by nature, whether in their geometry or in the way they grow.",
        ] },
        { h2: "Some references" },
        { p: "Antoni Gaudí is often considered a forerunner for his study of natural forms. Through the 20th century, architects such as Bruce Goff, Imre Makovecz, and Bart Prince developed their own languages within this movement. In Mexico, Javier Senosiain is one of its leading figures, with works such as the Organic House and the Nautilus House." },
        { h2: "Organic architecture in the tropics" },
        { p: "In tropical climates, organic principles have a practical reason as well as an aesthetic one. Wide roofs give shade and protect from rain; curved forms can guide ventilation; integrated vegetation cools and gives privacy; and regional materials are usually the ones that respond best to the climate." },
        { h2: "More than curves" },
        { p: "A house with curves is not necessarily organic, and a house with straight lines can be if it grows from its place. What defines organic architecture is the process: studying the site, understanding how people want to live, and letting form emerge from those conditions." },
        { h2: "Santiago Architecture's projects" },
        { p: "At Santiago Architecture we design organic architecture across different climates and landscapes: beachfront houses, jungle villas, retreat pavilions, and hospitality spaces. In each project, form responds to the site, the climate, and the way people want to live." },
        { projects: ["casa-sisal", "awen", "villa-nosara", "sensual-sanctuary", "casa-nosara", "hexodome-cancun"] },
      ],
    },
  },
  {
    id: "jungle",
    date: "2026-12-08",
    title: {
      es: "Construir en la selva: qué considerar antes de diseñar",
      en: "Building in the jungle: what to consider before designing",
    },
    description: {
      es: "Siete claves para diseñar una casa en la selva: estudiar el sitio, conservar los árboles, el agua, la sombra y la ventilación, los materiales, los huracanes y el mantenimiento.",
      en: "Seven keys to designing a home in the jungle: studying the site, keeping the trees, water, shade and ventilation, durable materials, hurricanes, and maintenance.",
    },
    seoTitle: {
      es: "Construir en la selva: 7 claves antes de diseñar tu casa",
      en: "Building in the jungle: 7 things to know before designing",
    },
    body: {
      es: [
        { p: "Construir en la selva es un privilegio y una responsabilidad. El paisaje es el gran valor del terreno, y un mal proyecto puede destruirlo en semanas. Estas son algunas de las preguntas que conviene hacerse antes de empezar a diseñar." },
        { h2: "1. Estudiar el sitio antes de dibujar" },
        { p: "Un levantamiento topográfico y de vegetación permite ubicar los árboles más valiosos, las pendientes, las zonas que se inundan y las mejores vistas. Con esa información se decide dónde construir, y casi siempre la respuesta es «donde menos se afecta»." },
        { h2: "2. Conservar los árboles" },
        { p: "Los árboles existentes dan sombra, frescura, privacidad y carácter. Diseñar alrededor de ellos, o incluso dejar que atraviesen la arquitectura, suele dar mejores proyectos que desmontar y replantar. Además, en muchos lugares retirar vegetación requiere permisos ambientales, así que conviene informarse antes." },
        { h2: "3. Agua: la de arriba y la de abajo" },
        { ul: [
          "Lluvia: cubiertas amplias, buenos aleros y drenajes pensados para lluvias intensas.",
          "Humedad del suelo: elevar los pisos o separar la construcción del terreno ayuda a evitar humedad y plagas.",
          "Agua subterránea: en la península de Yucatán el suelo es kárstico, con cenotes y ríos subterráneos, y el agua del subsuelo es muy vulnerable. Tratar bien las aguas residuales es indispensable.",
        ] },
        { h2: "4. Clima: sombra y ventilación" },
        { p: "En el trópico, la mejor climatización es la que no se necesita. Orientar bien los espacios, permitir la ventilación cruzada, dar sombra profunda y aprovechar la vegetación reducen la dependencia del aire acondicionado." },
        { h2: "5. Materiales que resistan" },
        { p: "La humedad, el salitre cerca de la costa, los hongos y las termitas ponen a prueba cualquier material. La madera debe estar bien tratada y protegida, los metales necesitan protección contra la corrosión y los acabados deben elegirse pensando en el mantenimiento." },
        { h2: "6. Tormentas y huracanes" },
        { p: "En el Caribe, la temporada de huracanes va de junio a noviembre. La estructura, las cubiertas, la cancelería y las conexiones deben diseñarse para vientos fuertes, y conviene revisar qué exige la normativa local." },
        { h2: "7. Pensar en el mantenimiento" },
        { p: "La selva siempre intenta recuperar su espacio. Un buen proyecto considera desde el inicio cómo se va a limpiar, revisar y reparar, y elige materiales y detalles que envejezcan bien en ese entorno." },
        { p: "Diseñar en la selva es, ante todo, escuchar al lugar: la arquitectura se adapta al entorno, no al revés." },
        { h2: "Proyectos de Santiago Architecture en la selva" },
        { p: "En Santiago Architecture hemos diseñado varios proyectos en la selva de México y Costa Rica: una casa en Tulum organizada alrededor de patios sombreados, una villa en Nosara donde los árboles existentes atraviesan la arquitectura, un spa con terrazas integradas al paisaje y un refugio compacto bajo el dosel tropical." },
        { projects: ["jungle-house-tulum", "villa-nosara", "costa-rica-spa", "cabin-tulum"] },
      ],
      en: [
        { p: "Building in the jungle is a privilege and a responsibility. The landscape is the land's greatest asset, and a bad project can destroy it in weeks. These are some of the questions worth asking before starting to design." },
        { h2: "1. Study the site before drawing" },
        { p: "A topographic and vegetation survey shows where the most valuable trees, the slopes, the flood-prone areas, and the best views are. With that information you decide where to build, and the answer is almost always “where it causes least harm”." },
        { h2: "2. Keep the trees" },
        { p: "Existing trees give shade, coolness, privacy, and character. Designing around them, or even letting them pass through the architecture, usually gives better projects than clearing and replanting. In many places, removing vegetation also requires environmental permits, so it is worth checking first." },
        { h2: "3. Water: from above and from below" },
        { ul: [
          "Rain: wide roofs, good overhangs, and drainage designed for heavy downpours.",
          "Ground moisture: raising floors or separating the building from the ground helps avoid damp and pests.",
          "Groundwater: on the Yucatán Peninsula the ground is karst, with cenotes and underground rivers, and the groundwater is very vulnerable. Treating wastewater properly is essential.",
        ] },
        { h2: "4. Climate: shade and ventilation" },
        { p: "In the tropics, the best cooling is the cooling you don't need. Orienting spaces well, allowing cross ventilation, giving deep shade, and using vegetation reduce the reliance on air conditioning." },
        { h2: "5. Materials that last" },
        { p: "Humidity, salt air near the coast, mold, and termites test every material. Timber must be properly treated and protected, metals need protection against corrosion, and finishes should be chosen with maintenance in mind." },
        { h2: "6. Storms and hurricanes" },
        { p: "In the Caribbean, hurricane season runs from June to November. Structure, roofs, windows, and connections must be designed for strong winds, and local building requirements should be checked." },
        { h2: "7. Plan for maintenance" },
        { p: "The jungle always tries to take its space back. A good project considers from the start how it will be cleaned, inspected, and repaired, and chooses materials and details that age well in that setting." },
        { p: "Designing in the jungle is, above all, listening to the place: the architecture adapts to its surroundings, not the other way around." },
        { h2: "Santiago Architecture's jungle projects" },
        { p: "At Santiago Architecture we have designed several projects in the jungles of Mexico and Costa Rica: a house in Tulum organized around shaded courtyards, a villa in Nosara where existing trees rise through the architecture, a spa with terraces integrated into the landscape, and a compact retreat under the tropical canopy." },
        { projects: ["jungle-house-tulum", "villa-nosara", "costa-rica-spa", "cabin-tulum"] },
      ],
    },
  },
  {
    id: "prefabTinyHomes",
    date: "2026-12-08",
    title: {
      es: "Tiny homes prefabricadas: lo que debes saber antes de empezar",
      en: "Prefab tiny homes: what to know before you start",
    },
    description: {
      es: "Ventajas de las tiny homes prefabricadas, cómo se transportan e instalan, cimentación, servicios, permisos y cómo diseñarlas para que puedan crecer.",
      en: "The advantages of prefab tiny homes, how they are transported and installed, foundations, utilities, permits, and how to design them so they can grow.",
    },
    seoTitle: {
      es: "Tiny homes prefabricadas: transporte, cimentación y permisos",
      en: "Prefab tiny homes: transport, foundations, and permits",
    },
    body: {
      es: [
        { p: "Las tiny homes, o viviendas compactas, se han vuelto una opción para quien busca una casa de descanso, una primera etapa en un terreno, cabañas para renta o una forma de vida más sencilla. Cuando además son prefabricadas, se construyen en taller y se llevan terminadas o casi terminadas al sitio." },
        { h2: "Ventajas de prefabricar" },
        { ul: [
          "Calidad: trabajar en taller, bajo techo, permite controlar mejor los detalles y los materiales.",
          "Tiempo: mientras se fabrica la casa se puede preparar el terreno, y el montaje en sitio es rápido.",
          "Menos impacto en el terreno: hay menos obra, menos ruido y menos desperdicio en el lugar.",
          "Sitios remotos: es útil donde es difícil conseguir mano de obra o materiales.",
        ] },
        { h2: "Transporte e instalación" },
        { p: "El tamaño de cada módulo lo define cómo va a llegar: el ancho y la altura permitidos en carretera, los caminos de acceso al terreno y si se necesita grúa. Por eso muchas tiny homes se diseñan en varios módulos que se ensamblan en sitio." },
        { h2: "Cimentación" },
        { p: "Al ser ligeras, suelen apoyarse sobre pilotes, zapatas aisladas o tornillos de cimentación, lo que reduce el movimiento de tierra y permite conservar mejor la vegetación. Elevar la casa también ayuda contra la humedad y los insectos en climas tropicales." },
        { h2: "Servicios: conectadas o autónomas" },
        { p: "Pueden conectarse a la red de agua, luz y drenaje, o funcionar de forma autónoma con paneles solares, captación de lluvia y sanitarios secos o biodigestores. La decisión depende del terreno y del uso que se le dará." },
        { h2: "Permisos" },
        { p: "Las reglas cambian mucho de un lugar a otro. En algunos sitios una tiny home sobre ruedas se trata como vehículo y una sobre cimentación como vivienda; en otros existen superficies mínimas o requisitos específicos. Conviene revisarlo con las autoridades locales antes de comprar o fabricar." },
        { h2: "Diseñar para crecer" },
        { p: "Una buena estrategia es diseñar la tiny home como un sistema: un primer módulo para empezar y otros que se agregan después, como recámaras o terrazas. Así la casa crece con las necesidades y el presupuesto." },
        { h2: "Pequeña, pero bien diseñada" },
        { p: "En una casa pequeña cada decisión cuenta: la altura, la luz natural, la ventilación, el almacenamiento y la relación con el exterior. Bien diseñada, una tiny home puede sentirse amplia porque se abre al paisaje." },
        { h2: "Tiny homes de Santiago Architecture" },
        { p: "En Santiago Architecture hemos diseñado varias tiny homes: un refugio prefabricado de dos niveles que se transporta en dos módulos, una vivienda de una recámara pensada como sistema modular que puede crecer, un estudio prefabricado que es la unidad más compacta de la serie y una tiny home que se remolca con un automóvil para cambiarla de lugar." },
        { projects: ["tiny-home-costa-rica", "tiny-home-1-bedroom", "tiny-house-costa-rica", "tiny-home-spain"] },
      ],
      en: [
        { p: "Tiny homes, or compact homes, have become an option for people looking for a holiday house, a first phase on a property, rental cabins, or a simpler way of living. When they are also prefabricated, they are built in a workshop and delivered finished or nearly finished to the site." },
        { h2: "Advantages of prefabrication" },
        { ul: [
          "Quality: working indoors in a workshop gives better control over details and materials.",
          "Time: the site can be prepared while the house is being built, and assembly on site is fast.",
          "Less impact on the land: less construction, noise, and waste on site.",
          "Remote sites: useful where labor or materials are hard to find.",
        ] },
        { h2: "Transport and installation" },
        { p: "The size of each module is set by how it will arrive: the width and height allowed on the road, the access roads to the property, and whether a crane is needed. That is why many tiny homes are designed in several modules assembled on site." },
        { h2: "Foundations" },
        { p: "Because they are light, they usually rest on piles, isolated footings, or screw piles, which reduces earthworks and helps preserve vegetation. Raising the house also helps against humidity and insects in tropical climates." },
        { h2: "Utilities: connected or off-grid" },
        { p: "They can connect to water, power, and sewage, or run off-grid with solar panels, rainwater harvesting, and composting toilets or biodigesters. The choice depends on the property and how the house will be used." },
        { h2: "Permits" },
        { p: "Rules vary a lot from place to place. In some places a tiny home on wheels is treated as a vehicle and one on a foundation as a dwelling; elsewhere there are minimum areas or specific requirements. Check with local authorities before buying or building." },
        { h2: "Designing to grow" },
        { p: "A good strategy is to design the tiny home as a system: a first module to start with and others added later, such as bedrooms or terraces. That way the house grows with your needs and budget." },
        { h2: "Small, but well designed" },
        { p: "In a small house every decision counts: ceiling height, daylight, ventilation, storage, and the connection to the outdoors. Well designed, a tiny home can feel spacious because it opens to the landscape." },
        { h2: "Santiago Architecture's tiny homes" },
        { p: "At Santiago Architecture we have designed several tiny homes: a two-level prefabricated retreat transported in two modules, a one-bedroom home designed as a modular system that can grow, a prefabricated studio that is the most compact unit in the series, and a tiny home that can be towed by car to a new site." },
        { projects: ["tiny-home-costa-rica", "tiny-home-1-bedroom", "tiny-house-costa-rica", "tiny-home-spain"] },
      ],
    },
  },
];

export function getBlogPosts(): BlogPost[] {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function getBlogPost(id: BlogPostId): BlogPost | undefined {
  return posts.find((post) => post.id === id);
}

export function getBlogSlug(id: BlogPostId, locale: Locale): string {
  return blogSlugs[id][locale];
}

/** Rough reading time, at about 200 words a minute. */
export function getReadingMinutes(post: BlogPost, locale: Locale): number {
  const words = post.body[locale]
    .map((block) =>
      "ul" in block
        ? block.ul.join(" ")
        : "h2" in block
          ? block.h2
          : "p" in block
            ? block.p
            : "",
    )
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}
