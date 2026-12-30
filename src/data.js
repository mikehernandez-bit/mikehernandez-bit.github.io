export const profile = {
  name: "Jhoan Hernandez",
  email: "ing.mikehernandez@gmail.com",
  github: "https://github.com/mikehernandez-bit",
  linkedin: "https://www.linkedin.com/in/jhoan-hern%C3%A1ndez-10a779230",
};

const projectAssets = {
  gicagen: {
    id: "gicagen", name: "GicaGen", category: "backend",
    image: "/img/gicagen-app.png",
    tags: ["Python", "FastAPI", "SQLite", "Docker"],
    codeUrl: "https://github.com/mikehernandez-bit/Proyecto2TesisAI",
  },
  gicatesis: {
    id: "gicatesis", name: "GicaTesis", category: "backend",
    image: "/img/gicatesis-app.png",
    tags: ["Python", "FastAPI", "DOCX / PDF", "Docker"],
    codeUrl: "https://github.com/mikehernandez-bit/gicateca_tesis",
  },
  tourismcloud: {
    id: "tourismcloud", name: "TourismCloud AI", category: "web",
    image: "/img/tourismcloud-app.jpg",
    tags: ["Laravel", "PHP 8.4", "PostgreSQL", "Tailwind CSS"],
  },
  siget: {
    id: "siget", name: "SIGET-UNS", category: "web", visualType: "requests",
    tags: ["React", "TypeScript", "SQLite", "Docker"],
    codeUrl: "https://github.com/mikehernandez-bit/SIGAT",
  },
  alcentimo: {
    id: "alcentimo", name: "AlCéntimo", category: "mobile", visualType: "finance",
    tags: ["Kotlin", "Jetpack Compose", "Room", "SQLCipher"],
  },
  vocabulario: {
    id: "vocabulario", category: "research", visualType: "subtitles",
    tags: ["Python", "spaCy", "SudachiPy", "SQLite"],
  },
  radar: {
    id: "radar", name: "Radar IA", category: "web",
    image: "/img/radar-ia-dashboard.png",
    tags: ["Python", "Flask", "MongoDB", "ETL"],
  },
  bazar: {
    id: "bazar", name: "Bazar · El Karnaval", category: "web",
    image: "/img/bazar-karnaval.png",
    tags: ["Java", "Spring Boot", "PostgreSQL", "Stripe"],
  },
  yolo: {
    id: "yolo", name: "YOLO · EPP", category: "research",
    visualType: "ppe",
    tags: ["YOLO v8 / v5", "Deep Learning", "Edge Computing", "mAP / F1"],
  },
};

// GICA hosts the original record. Its preview hides the ID number.
const internshipRecord = "https://gicaingenieros.com/certificados/practicantes-sistemas/constancia_practicas-hernandez_chala.pdf";
const hokkaidoCertificate = "/certs/pasantia-hokkaido.pdf";
const placementCertificate = "/certs/pasantia-uns.pdf";
const certificateAssets = [
  { id: "hokkaido", pdf: hokkaidoCertificate, preview: "/certs/previews/pasantia-hokkaido-p1.png" },
  { id: "gica", pdf: internshipRecord, preview: "/certs/previews/constancia-gica-p1.png" },
  { id: "scrum", pdf: "/certs/ScrumFundamentalsCertified.pdf", preview: "/certs/previews/scrumfundamentalscertified-p1.png" },
  { id: "sql", pdf: "/certs/sql-server-uni.pdf", preview: "/certs/previews/sql-server-uni-p1.png" },
  { id: "networks", pdf: "/certs/cisco-redes.pdf", preview: "/certs/previews/cisco-redes-p1.png" },
  { id: "packet-tracer", pdf: "/certs/cisco-packet-tracer.pdf", preview: "/certs/previews/cisco-packet-tracer-p1.png" },
  { id: "uns", pdf: placementCertificate, preview: "/certs/previews/pasantia-uns-p1.png" },
  { id: "drones", pdf: "/certs/drones-uns.pdf", preview: "/certs/previews/drones-uns-p1.png" },
];

const content = {
  es: {
    cv: "/docs/CV-Jhoan-Hernandez.pdf",
    experience: [
      {
        id: "gica",
        role: "Practicante preprofesional, Área de Sistemas y TICS",
        organization: "GICA Certification S.A.C. (GICA Ingenieros), Trujillo",
        start: { date: "2026-01-12", label: "12 ene." },
        end: { date: "2026-08-01", label: "1 ago. 2026" },
        duration: "600 horas",
        highlights: [
          "Desarrollé los servicios backend de GicaGen, plataforma web que genera borradores de documentos académicos con IA: Python, FastAPI y SQLite, con 45 operaciones de API.",
          "Integré los modelos Gemini y Mistral con generación en segundo plano, avance en tiempo real, reintentos y corte automático ante fallos del proveedor.",
          "Automaticé la verificación con pytest, Ruff, mypy y GitHub Actions: 683 de 685 casos de prueba aprobados, 2 omitidos y ninguno fallido.",
        ],
        certificate: internshipRecord,
        certificateLabel: "Ver constancia",
      },
      {
        id: "hokkaido",
        role: "Pasantía internacional de investigación",
        organization: "Universidad de Hokkaido, Language Media Laboratory, Sapporo, Japón",
        start: { date: "2026-11", label: "nov. 2026" },
        highlights: [
          "Obtuve por concurso la subvención de la Universidad Nacional del Santa para una pasantía grupal de un mes.",
          "Desarrollamos un prototipo que recomienda vocabulario a partir de subtítulos, con Python, spaCy, SudachiPy y SQLite, y lo expusimos en inglés ante el laboratorio.",
        ],
        certificate: hokkaidoCertificate,
      },
      {
        id: "cusco",
        role: "Pasantía nacional universitaria",
        organization: "Universidad Nacional de San Antonio Abad del Cusco",
        start: { date: "2025-09", label: "set. 2025" },
        highlights: [
          "Obtuve por concurso una subvención de la Universidad Nacional del Santa para una pasantía de un mes.",
          "Documenté la infraestructura de 11 laboratorios (equipos, red y software) y entrevisté al personal de soporte y de TI.",
          "Comparé ambas universidades (plan de estudios y plataformas) y propuse mejoras en un informe técnico.",
        ],
        certificate: placementCertificate,
      },
    ],
    projects: [
      {
        ...projectAssets.gicagen,
        label: "Backend + IA",
        subtitle: "Automatización de borradores y planes de tesis con IA.",
        description: "Plataforma web que automatiza con IA la redacción inicial de proyectos de tesis. Desarrollé su backend, con el equipo de sistemas, durante mis prácticas en GICA. Procesa las tareas en segundo plano y controla el consumo de tokens.",
        impact: "Genera el borrador por capítulos, muestra el avance en tiempo real y entrega archivos DOCX y PDF en 9 formatos institucionales mediante GicaTesis.",
        imageAlt: "Captura real del panel de GicaGen con el consumo de tokens y la lista de documentos recientes",
        highlights: [
          "Generación estructurada por capítulos (problema, justificación, objetivos) con control de tokens y presupuesto.",
          "Tareas en segundo plano con seguimiento en tiempo real del progreso de generación.",
          "Persistencia en SQLite y exportación a formatos institucionales mediante servicio DOCX/PDF.",
        ],
        codeLabel: "Ver repositorio",
      },
      {
        ...projectAssets.gicatesis,
        label: "Automatización documental",
        subtitle: "Formatos universitarios con una estructura consistente.",
        description: "Plataforma para consultar formatos académicos y producir documentos DOCX/PDF. Un motor de bloques transforma datos estructurados en archivos con reglas de formato definidas.",
        impact: "Centraliza formatos y reglas para generar documentos consistentes a partir de datos reutilizables.",
        imageAlt: "Captura real del catálogo de GicaTesis con sus formatos académicos disponibles",
        highlights: [
          "Catálogo de formatos, referencias y administración.",
          "Motor de documentos por bloques y API web.",
          "Validación de datos, pruebas y documentación técnica.",
        ],
        codeLabel: "Ver repositorio",
      },
      {
        ...projectAssets.tourismcloud,
        label: "Web · Proyecto académico",
        subtitle: "Planificación de viajes con actividades, rutas e itinerarios.",
        description: "Desarrollamos la plataforma en un equipo de cinco personas. Completé los módulos de actividades y rutas, integré el panel, los itinerarios y la agenda, y rediseñé la interfaz y los mapas.",
        impact: "Permite elegir actividades y organizar las rutas de cada día del viaje.",
        imageAlt: "Captura real de la portada de TourismCloud AI con su buscador de actividades y rutas",
        highlights: [
          "Integré el panel con la agenda y los itinerarios de viaje.",
          "El equipo desplegó la versión final en Google Cloud y AWS.",
        ],
      },
      {
        ...projectAssets.siget,
        label: "Web · Demo académica",
        subtitle: "Portal de demostración para trámites universitarios.",
        description: "Desarrollamos esta demostración académica en equipo. Preparé el proyecto para ejecutarlo con Docker y documenté su arquitectura y uso. No es un sistema oficial de la universidad.",
        impact: "Permite enviar, revisar, derivar y responder solicitudes de prueba.",
        highlights: [
          "Interfaz en React y TypeScript y datos en SQLite.",
          "Ejecución con Docker y documentación de arquitectura y uso.",
        ],
        codeLabel: "Ver repositorio",
      },
      {
        ...projectAssets.alcentimo,
        label: "Android · En pruebas",
        subtitle: "Finanzas personales para el Perú.",
        description: "Desarrollé esta aplicación Android de forma individual. Está en versión de prueba y aún no se ha publicado.",
        impact: "Registra gastos, ingresos y transferencias, también desde las notificaciones de Yape y Plin. Guarda los datos cifrados en el teléfono.",
        highlights: [
          "Interfaz en Kotlin con Jetpack Compose.",
          "Almacenamiento local con Room y cifrado con SQLCipher.",
        ],
      },
      {
        ...projectAssets.vocabulario,
        name: "Recomendador de vocabulario",
        label: "Investigación · Prototipo",
        subtitle: "Una palabra nueva por oración.",
        description: "Creamos este prototipo en grupo durante la pasantía en Hokkaido. Es una primera versión y todavía no se ha probado con estudiantes.",
        impact: "Elige oraciones de subtítulos con una sola palabra nueva para el estudiante y programa repasos.",
        highlights: [
          "Procesamiento de subtítulos en Python con spaCy y SudachiPy.",
          "Selección de oraciones y programación de repasos.",
        ],
      },
      {
        ...projectAssets.radar,
        label: "Analítica web",
        subtitle: "Conversaciones sobre IA convertidas en información explorable.",
        description: "Dashboard que reúne publicaciones y comentarios de comunidades de IA en Reddit. Un pipeline en Python recolecta los datos, calcula sentimiento y alimenta las visualizaciones.",
        impact: "Permite explorar actividad y sentimiento desde una vista con indicadores, gráficos y filtros.",
        imageAlt: "Dashboard de Radar IA con indicadores, gráficos de actividad y análisis de sentimiento",
        highlights: [
          "Pipeline de extracción, almacenamiento y actualización.",
          "API para consultar indicadores y filtrar por fecha.",
          "Gráficos y tablas conectados a los datos recolectados.",
        ],
      },
      {
        ...projectAssets.bazar,
        label: "E-commerce · Demo",
        subtitle: "Una experiencia de compra de principio a fin.",
        description: "Tienda demo full-stack con Spring Boot y Thymeleaf. Integra autenticación, catálogo, carrito de compras y un checkout con Stripe en modo de prueba.",
        impact: "Conecta las etapas de una compra en un entorno de demostración, desde el catálogo hasta el pago de prueba.",
        imageAlt: "Captura de la tienda de demostración Bazar El Karnaval",
        highlights: [
          "Autenticación, panel de administración y catálogo.",
          "Carrito de compras con interacciones en JavaScript.",
          "Persistencia en PostgreSQL e integración de pagos de prueba.",
        ],
      },
      {
        id: "portfolio", name: "Portafolio profesional", category: "web", visualType: "portfolio",
        tags: ["React", "Vite", "CSS", "Accesibilidad", "SEO"],
        label: "Producto web",
        subtitle: "Una presentación técnica pensada para quien evalúa talento.",
        description: "Sitio web personal desarrollado en React para presentar proyectos, capturas reales, formación y formas de contacto en una experiencia clara y adaptable.",
        impact: "Convierte el perfil, las habilidades y la evidencia de cada proyecto en un recorrido directo para reclutadores y equipos técnicos.",
        highlights: [
          "Interfaz bilingüe con tema y preferencia de movimiento persistentes.",
          "Filtros de proyectos, galería de capturas y navegación con teclado.",
          "Metadatos SEO, datos estructurados y diseño adaptable.",
        ],
      },
      {
        ...projectAssets.yolo,
        label: "Investigación · 2025 – 2026",
        subtitle: "Visión por computadora aplicada a la seguridad industrial.",
        description: "Investigación sobre detección de equipos de protección personal con modelos YOLO. Explora inferencia en tiempo real y compara arquitecturas para detección multiclase.",
        impact: "Explora cómo identificar equipos de protección en video y evaluar el desempeño de distintos modelos.",
        highlights: [
          "Comparación de modelos YOLO v8 y v5.",
          "Detección con webcam y exploración de integración móvil.",
          "Evaluación mediante precisión, recall, F1 y mAP.",
        ],
      },
    ],
    skills: [
      { id: "languages", title: "Lenguajes", items: ["Python", "Java", "JavaScript", "SQL", "HTML", "CSS"] },
      { id: "backend", title: "Backend", items: ["Spring Boot", "Flask", "FastAPI", "REST APIs"] },
      { id: "data", title: "Bases de datos", items: ["PostgreSQL", "SQL Server", "MongoDB", "SQLite"] },
      { id: "ai", title: "Datos e IA", items: ["NumPy", "Pandas", "Matplotlib", "YOLO"] },
      { id: "workflow", title: "Trabajo técnico", items: ["Git", "GitHub", "GitHub Actions", "pytest", "Docker", "Scrum", "Documentación"] },
      { id: "learning", title: "En aprendizaje", items: ["React", "TypeScript", "Kotlin", "PHP", "Laravel"], note: "Tecnologías y prácticas que sigo desarrollando en proyectos." },
    ],
    engineering: [
      { id: "model", title: "Entender antes de construir", description: "Organizo requisitos, modelo la información y defino una estructura modular para abordar el problema.", tags: ["Requisitos", "UML", "POO"] },
      { id: "build", title: "Conectar lógica y datos", description: "Desarrollo APIs y flujos de datos que conectan la interfaz, las reglas del sistema y la persistencia.", tags: ["REST", "SQL", "ETL"] },
      { id: "deliver", title: "Documentar y mejorar", description: "Trabajo con control de versiones, pruebas automatizadas e integración continua, y documento lo que entrego.", tags: ["Git", "Documentación", "Validación"] },
    ],
    certificates: [
      { title: "Pasantía académica en la Universidad de Hokkaido", meta: "Universidad Nacional del Santa · dic. 2026" },
      { title: "Constancia de prácticas preprofesionales", meta: "GICA Certification S.A.C. · 600 horas · oct. 2026", certificateLabel: "Ver constancia" },
      { title: "Scrum Fundamentals Certified", meta: "SCRUMstudy · dic. 2025" },
      { title: "SQL Server · Base de Datos 2", meta: "Universidad Nacional de Ingeniería · mar. 2025" },
      { title: "Conceptos básicos de redes", meta: "Cisco Networking Academy · ago. 2025" },
      { title: "Introducción a Cisco Packet Tracer", meta: "Cisco Networking Academy · ago. 2025" },
      { title: "Pasantía Nacional Universitaria", meta: "Universidad Nacional del Santa · dic. 2025" },
      { title: "Drones: soluciones tecnológicas para ingeniería", meta: "Universidad Nacional del Santa · jun. 2025" },
    ].map((certificate, index) => ({ ...certificateAssets[index], ...certificate })),
  },
  en: {
    cv: "/docs/CV-Jhoan-Hernandez-EN.pdf",
    experience: [
      {
        id: "gica",
        role: "Software Development Intern, Systems and ICT",
        organization: "GICA Certification S.A.C. (GICA Ingenieros), Trujillo, Peru",
        start: { date: "2026-01-12", label: "12 Jan" },
        end: { date: "2026-08-01", label: "1 Aug 2026" },
        duration: "600 hours",
        highlights: [
          "Developed the backend services of GicaGen, a web platform that drafts academic documents with AI: Python, FastAPI and SQLite, with 45 API operations.",
          "Integrated Gemini and Mistral models with background generation, real-time progress, retries and a circuit breaker for provider failures.",
          "Automated quality checks with pytest, Ruff, mypy and GitHub Actions: 683 of 685 test cases passed, 2 skipped and none failed.",
        ],
        certificate: internshipRecord,
        certificateLabel: "View record (Spanish)",
      },
      {
        id: "hokkaido",
        role: "International research stay",
        organization: "Hokkaido University, Language Media Laboratory, Sapporo, Japan",
        start: { date: "2026-11", label: "Nov 2026" },
        highlights: [
          "Won a competitive grant from Universidad Nacional del Santa for a one-month group research stay.",
          "As a team, we built a prototype that recommends vocabulary from subtitles, using Python, spaCy, SudachiPy and SQLite, and presented it in English to the laboratory.",
        ],
        certificate: hokkaidoCertificate,
      },
      {
        id: "cusco",
        role: "National academic stay",
        organization: "Universidad Nacional de San Antonio Abad del Cusco, Peru",
        start: { date: "2025-09", label: "Sep 2025" },
        highlights: [
          "Won a competitive grant from Universidad Nacional del Santa for a one-month academic stay.",
          "Documented the infrastructure of 11 computer labs (hardware, network and software) and interviewed the IT staff.",
          "Compared both universities (curricula and platforms) and proposed improvements in a technical report.",
        ],
        certificate: placementCertificate,
      },
    ],
    projects: [
      {
        ...projectAssets.gicagen,
        label: "Backend + AI",
        subtitle: "AI-assisted thesis proposal and draft automation.",
        description: "A web platform that automates the initial drafting of thesis proposals with AI. I developed its backend, with the systems team, during my internship at GICA. It runs the work in the background and tracks token usage.",
        impact: "Generates the draft chapter by chapter, shows progress in real time and delivers DOCX and PDF files in 9 institutional formats through GicaTesis.",
        imageAlt: "Actual GicaGen dashboard with token usage and the list of recent documents",
        highlights: [
          "Structured chapter-by-chapter generation (problem statement, justification, objectives) with token budget control.",
          "Background task execution with real-time generation progress tracking.",
          "SQLite persistence and export to institutional formats via a DOCX/PDF service.",
        ],
        codeLabel: "View repository",
      },
      {
        ...projectAssets.gicatesis,
        label: "Document automation",
        subtitle: "University templates with a consistent structure.",
        description: "A platform for browsing academic templates and producing DOCX/PDF documents. A block-based engine turns structured data into files with defined formatting rules.",
        impact: "Centralizes templates and formatting rules to generate consistent documents from reusable data.",
        imageAlt: "Actual GicaTesis catalog showing available academic templates",
        highlights: [
          "Template catalog, references and administration.",
          "Block-based document engine and web API.",
          "Data validation, tests and technical documentation.",
        ],
        codeLabel: "View repository",
      },
      {
        ...projectAssets.tourismcloud,
        label: "Web · Academic project",
        subtitle: "Travel planning with activities, routes and itineraries.",
        description: "We built the platform as a team of five. I completed the activities and routes modules, integrated the dashboard, itineraries and trip schedule, and redesigned the interface and maps.",
        impact: "Lets travelers choose activities and organize the routes for each day of a trip.",
        imageAlt: "Actual TourismCloud AI home page with its activity and route search",
        highlights: [
          "I connected the dashboard with the trip schedule and itineraries.",
          "The team deployed the final version on Google Cloud and AWS.",
        ],
      },
      {
        ...projectAssets.siget,
        label: "Web · Academic demo",
        subtitle: "Demo portal for university requests.",
        description: "We built this academic demo as a team. I prepared the project to run with Docker and documented its architecture and use. It is not an official university system.",
        impact: "Lets users submit, review, route and answer sample requests.",
        highlights: [
          "React and TypeScript interface with SQLite data.",
          "Docker setup and documentation of its architecture and use.",
        ],
        codeLabel: "View repository",
      },
      {
        ...projectAssets.alcentimo,
        label: "Android · In testing",
        subtitle: "Personal finance for Peru.",
        description: "I developed this Android app on my own. It is a test version and has not been published yet.",
        impact: "Tracks expenses, income and transfers, including from Yape and Plin notifications. It keeps the data encrypted on the phone.",
        highlights: [
          "Kotlin interface built with Jetpack Compose.",
          "Local storage with Room and encryption with SQLCipher.",
        ],
      },
      {
        ...projectAssets.vocabulario,
        name: "Vocabulary recommender",
        label: "Research · Prototype",
        subtitle: "One new word per sentence.",
        description: "We created this prototype as a group during the research stay in Hokkaido. It is a first version and has not been tested with students yet.",
        impact: "Picks subtitle sentences with a single word that is new to the student and schedules reviews.",
        highlights: [
          "Subtitle processing in Python with spaCy and SudachiPy.",
          "Sentence selection and review scheduling.",
        ],
      },
      {
        ...projectAssets.radar,
        label: "Web analytics",
        subtitle: "AI conversations turned into explorable information.",
        description: "A dashboard for posts and comments from AI communities on Reddit. A Python pipeline collects data, calculates sentiment and powers the visualizations.",
        impact: "Makes activity and sentiment explorable through indicators, charts and filters in one view.",
        imageAlt: "Radar IA dashboard with indicators, activity charts and sentiment analysis",
        highlights: [
          "Data extraction, storage and update pipeline.",
          "API for querying indicators and filtering by date.",
          "Charts and tables connected to collected data.",
        ],
      },
      {
        ...projectAssets.bazar,
        label: "E-commerce · Demo",
        subtitle: "A shopping experience from start to finish.",
        description: "A full-stack demo store built with Spring Boot and Thymeleaf. It combines authentication, a catalog, a shopping cart and a Stripe checkout in test mode.",
        impact: "Connects the stages of a purchase in a demonstration environment, from the catalog to a test payment.",
        imageAlt: "Screenshot of the Bazar El Karnaval demo store",
        highlights: [
          "Authentication, administration dashboard and catalog.",
          "Shopping cart with JavaScript interactions.",
          "PostgreSQL persistence and test payment integration.",
        ],
      },
      {
        id: "portfolio", name: "Professional portfolio", category: "web", visualType: "portfolio",
        tags: ["React", "Vite", "CSS", "Accessibility", "SEO"],
        label: "Web product",
        subtitle: "A technical presentation designed for people evaluating talent.",
        description: "A React personal website for presenting projects, real screenshots, credentials and contact details in a clear, responsive experience.",
        impact: "Turns the profile, skills and evidence from each project into a direct journey for recruiters and technical teams.",
        highlights: [
          "Bilingual interface with persistent theme and motion preferences.",
          "Project filters, screenshot gallery and keyboard navigation.",
          "SEO metadata, structured data and responsive design.",
        ],
      },
      {
        ...projectAssets.yolo,
        label: "Research · 2025 – 2026",
        subtitle: "Computer vision applied to industrial safety.",
        description: "Research into personal protective equipment detection using YOLO models. It explores real-time inference and compares architectures for multiclass detection.",
        impact: "Explores how to identify protective equipment in video and evaluate the performance of different models.",
        highlights: [
          "Comparison of YOLO v8 and v5 models.",
          "Webcam detection and exploration of mobile integration.",
          "Evaluation using precision, recall, F1 and mAP.",
        ],
      },
    ],
    skills: [
      { id: "languages", title: "Languages", items: ["Python", "Java", "JavaScript", "SQL", "HTML", "CSS"] },
      { id: "backend", title: "Backend", items: ["Spring Boot", "Flask", "FastAPI", "REST APIs"] },
      { id: "data", title: "Databases", items: ["PostgreSQL", "SQL Server", "MongoDB", "SQLite"] },
      { id: "ai", title: "Data & AI", items: ["NumPy", "Pandas", "Matplotlib", "YOLO"] },
      { id: "workflow", title: "Technical workflow", items: ["Git", "GitHub", "GitHub Actions", "pytest", "Docker", "Scrum", "Documentation"] },
      { id: "learning", title: "Currently learning", items: ["React", "TypeScript", "Kotlin", "PHP", "Laravel"], note: "Technologies and practices I continue to develop through projects." },
    ],
    engineering: [
      { id: "model", title: "Understand before building", description: "I organize requirements, model information and define a modular structure to approach the problem.", tags: ["Requirements", "UML", "OOP"] },
      { id: "build", title: "Connect logic and data", description: "I develop APIs and data flows that connect the interface, system rules and persistence.", tags: ["REST", "SQL", "ETL"] },
      { id: "deliver", title: "Document and improve", description: "I work with version control, automated tests and continuous integration, and I document what I deliver.", tags: ["Git", "Documentation", "Validation"] },
    ],
    certificates: [
      { title: "Academic Stay at Hokkaido University", meta: "Universidad Nacional del Santa · Dec 2026" },
      { title: "Internship Completion Record", meta: "GICA Certification S.A.C. · 600 hours · Oct 2026", certificateLabel: "View record (Spanish)" },
      { title: "Scrum Fundamentals Certified", meta: "SCRUMstudy · Dec 2025" },
      { title: "SQL Server · Databases 2", meta: "Universidad Nacional de Ingeniería · Mar 2025" },
      { title: "Networking Basics", meta: "Cisco Networking Academy · Aug 2025" },
      { title: "Getting Started with Cisco Packet Tracer", meta: "Cisco Networking Academy · Aug 2025" },
      { title: "National Academic Stay", meta: "Universidad Nacional del Santa · Dec 2025" },
      { title: "Drones: Technology Solutions for Engineering", meta: "Universidad Nacional del Santa · Jun 2025" },
    ].map((certificate, index) => ({ ...certificateAssets[index], ...certificate })),
  },
};

export function getContent(language = "es") {
  return content[language] ?? content.es;
}
