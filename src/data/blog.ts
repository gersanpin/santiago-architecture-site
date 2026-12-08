import type { Locale } from "@/i18n/routing";
import { blogSlugs, type BlogPostId } from "@/lib/blog-slugs";

/**
 * Blog articles. General knowledge only: they do not describe the studio's
 * projects or claim the studio uses a technique unless Gerardo confirmed it.
 */
export type BlogBlock =
  | { h2: string }
  | { p: string }
  | { ul: string[] };

export type BlogPost = {
  id: BlogPostId;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  body: Record<Locale, BlogBlock[]>;
};

const posts: BlogPost[] = [
  {
    id: "chukum",
    date: "2026-12-08",
    title: {
      es: "Qué es el chukum: el acabado maya que define la arquitectura de Tulum",
      en: "What is chukum: the Maya finish that defines Tulum's architecture",
    },
    description: {
      es: "Qué es el chukum, cómo se prepara, dónde se usa, sus ventajas y lo que conviene saber antes de elegirlo para muros, pisos o albercas.",
      en: "What chukum is, how it is made, where it is used, its advantages, and what to know before choosing it for walls, floors, or pools.",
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
      es: "Qué es el ferrocemento, su historia, por qué permite cubiertas y muros curvos muy delgados, y sus ventajas y límites en climas tropicales.",
      en: "What ferrocement is, its history, why it allows very thin curved roofs and walls, and its advantages and limits in tropical climates.",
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
      es: "Una introducción a la bioconstrucción: tierra, madera, cal, piedra y fibras naturales, sus ventajas, sus retos y cómo adaptarla a climas cálidos y húmedos.",
      en: "An introduction to natural building: earth, timber, lime, stone, and natural fibers, their benefits and challenges, and how to adapt them to hot, humid climates.",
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
      es: "Qué es una ecoaldea y qué decisiones de diseño importan desde el principio: terreno, agua, energía, densidad, espacios comunes, movilidad y crecimiento por etapas.",
      en: "What an eco-village is and which design decisions matter from the start: land, water, energy, density, shared spaces, mobility, and phased growth.",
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
      es: "El origen de la arquitectura orgánica, sus principios y algunos de sus referentes, de Frank Lloyd Wright a Javier Senosiain, y qué significa hoy en climas tropicales.",
      en: "The origins of organic architecture, its principles, and some of its references, from Frank Lloyd Wright to Javier Senosiain, and what it means today in tropical climates.",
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
      es: "Lo que conviene estudiar antes de diseñar una casa o un proyecto en la selva: terreno, árboles, agua, clima, humedad, insectos, huracanes y mantenimiento.",
      en: "What to study before designing a home or project in the jungle: land, trees, water, climate, humidity, insects, hurricanes, and maintenance.",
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
        { p: "En el trópico, la mejor climatización es la que no se necesita. Orientar bien los espacios, permitir la ventilación cruzada, dar sombra profunda y aprovechar la vegetación reduce la dependencia del aire acondicionado." },
        { h2: "5. Materiales que resistan" },
        { p: "La humedad, el salitre cerca de la costa, los hongos y las termitas ponen a prueba cualquier material. La madera debe estar bien tratada y protegida, los metales necesitan protección contra la corrosión y los acabados deben elegirse pensando en el mantenimiento." },
        { h2: "6. Tormentas y huracanes" },
        { p: "En el Caribe, la temporada de huracanes va de junio a noviembre. La estructura, las cubiertas, la cancelería y las conexiones deben diseñarse para vientos fuertes, y conviene revisar qué exige la normativa local." },
        { h2: "7. Pensar en el mantenimiento" },
        { p: "La selva siempre intenta recuperar su espacio. Un buen proyecto considera desde el inicio cómo se va a limpiar, revisar y reparar, y elige materiales y detalles que envejezcan bien en ese entorno." },
        { p: "Diseñar en la selva es, ante todo, escuchar al lugar: la arquitectura se adapta al entorno, no al revés." },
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
        { p: "In the tropics, the best cooling is the cooling you don't need. Orienting spaces well, allowing cross ventilation, giving deep shade, and using vegetation reduces the reliance on air conditioning." },
        { h2: "5. Materials that last" },
        { p: "Humidity, salt air near the coast, mold, and termites test every material. Timber must be properly treated and protected, metals need protection against corrosion, and finishes should be chosen with maintenance in mind." },
        { h2: "6. Storms and hurricanes" },
        { p: "In the Caribbean, hurricane season runs from June to November. Structure, roofs, windows, and connections must be designed for strong winds, and local building requirements should be checked." },
        { h2: "7. Plan for maintenance" },
        { p: "The jungle always tries to take its space back. A good project considers from the start how it will be cleaned, inspected, and repaired, and chooses materials and details that age well in that setting." },
        { p: "Designing in the jungle is, above all, listening to the place: the architecture adapts to its surroundings, not the other way around." },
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
      "ul" in block ? block.ul.join(" ") : "h2" in block ? block.h2 : block.p,
    )
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}
