// Todo el contenido del sitio vive aquí. Cada texto visible tiene versión { es, en }.
// `shots` son los pantallazos de public/pantallas; `sample` avisa que los datos son inventados. Nunca subas datos reales.
// Los "cables" agrupan el trabajo: auto = automatización, back = backend, front = frontend, base = soporte.

export const LINKS = {
  email: "sebasq39@gmail.com",
  github: "https://github.com/Sebas-cmd-0917",
  linkedin: "https://www.linkedin.com/in/joan-sebastian-jaimes-quintero-39378b260/",
  cv: "https://drive.google.com/drive/folders/1iF9ulFPEi_8bQVpJnJ0RE3Xi3gaT5Tl3",
};

export const CABLES = {
  auto: { es: "Automatización", en: "Automation" },
  back: { es: "Backend", en: "Backend" },
  front: { es: "Frontend", en: "Frontend" },
  base: { es: "Soporte", en: "Support" },
};

// Trayectoria, en orden. `from` y `to` son [año, mes]; sin `to` sigue en curso.
export const STATIONS = [
  {
    id: "soporte", cables: ["base"], from: [2023, 1], to: [2025, null],
    short: { es: "Soporte técnico", en: "IT support" },
    role: { es: "Técnico de soporte y mantenimiento de equipos", en: "IT support and hardware maintenance technician" },
    org: { es: "Independiente, Colombia", en: "Self-employed, Colombia" },
    line: { es: "Donde empecé: equipos, redes y usuarios con un problema por resolver.", en: "Where I started: machines, networks and users with a problem to solve." },
    points: {
      es: ["Mantenimiento preventivo y correctivo de hardware y software.", "Configuración de redes y sistemas operativos Windows y Linux.", "Atención directa a usuarios."],
      en: ["Preventive and corrective hardware and software maintenance.", "Network setup and Windows and Linux systems.", "Direct user support."],
    },
    stack: ["Windows", "Linux", "Redes"],
  },
  {
    id: "campus", cables: ["back", "front"], from: [2025, 4], to: [2026, 9],
    short: { es: "Campuslands", en: "Campuslands" },
    role: { es: "Desarrollador en formación", en: "Developer in training" },
    org: { es: "Campuslands, Floridablanca", en: "Campuslands, Floridablanca" },
    line: { es: "Aprendí a programar en equipo: Python, bases de datos, Java y Spring Boot.", en: "I learned to build software in a team: Python, databases, Java and Spring Boot." },
    points: {
      es: ["Proyectos en equipo con Java, Spring Boot, MySQL y frontend web.", "Trabajo con Scrum y control de versiones."],
      en: ["Team projects with Java, Spring Boot, MySQL and web frontend.", "Scrum and version control in daily work."],
    },
    stack: ["Java 17", "Spring Boot", "MySQL", "Python"],
  },
  {
    id: "fullservice", cables: ["auto", "back"], from: [2026, 3],
    short: { es: "FullService", en: "FullService" },
    role: { es: "Desarrollador freelance de automatización y backend", en: "Freelance automation and backend developer" },
    org: { es: "FullService, Campuslands", en: "FullService, Campuslands" },
    line: { es: "Agentes y flujos en n8n que hacen trabajo real: certificados, facturación y revisión de código.", en: "n8n agents and workflows that do real work: certificates, invoicing and code review." },
    points: {
      es: ["Agentes en n8n conectados con Telegram, Google Workspace, GitHub y Discord.", "Integración con Siigo, y una API que lo simula para probar sin tocar la real.", "Desde octubre de 2026, desarrollo del Panel de Agentes."],
      en: ["n8n agents connected to Telegram, Google Workspace, GitHub and Discord.", "Siigo integration, plus an API that simulates it for safe testing.", "Since October 2026, development of the Agents Panel."],
    },
    stack: ["n8n", "Node.js", "TypeScript", "PostgreSQL", "Docker"],
  },
  {
    id: "essa", cables: ["back", "front"], from: [2026, 9],
    short: { es: "ESSA", en: "ESSA" },
    role: { es: "Practicante de desarrollo de software", en: "Software development intern" },
    org: { es: "Electrificadora de Santander (ESSA)", en: "Electrificadora de Santander (ESSA)" },
    line: { es: "Lidero al equipo que construye SICTI, la plataforma de contratos de T.I.", en: "I lead the team building SICTI, the IT contracts platform." },
    points: {
      es: ["Organizo el trabajo del equipo, defino el flujo con GitFlow y reviso los pull requests.", "Monté la base del proyecto: React con TypeScript y la estructura de la API en .NET 10.", "Desarrollo pantallas de contratos y el control de sesión y roles en el frontend."],
      en: ["I organize the team's work, set the GitFlow process and review pull requests.", "I set up the project: React with TypeScript and the .NET 10 API structure.", "I build contract screens and the frontend session and role guards."],
    },
    stack: ["React 19", "TypeScript", "Vitest", ".NET 10", "C#"],
  },
  {
    id: "panel", cables: ["auto", "back", "front"], from: [2026, 10],
    short: { es: "Panel de Agentes", en: "Agents Panel" },
    role: { es: "Desarrollador fullstack del Panel de Agentes", en: "Fullstack developer, Agents Panel" },
    org: { es: "FullService, Campuslands", en: "FullService, Campuslands" },
    line: { es: "El tablero que muestra qué hace cada agente de n8n, y avisa cuando uno falla.", en: "The dashboard that shows what every n8n agent is doing, and warns when one fails." },
    points: {
      es: ["Conecté el panel con n8n: sincronización de flujos y ejecuciones, con reintentos y recuperación de datos perdidos.", "Construí registro con aprobación, sesiones, roles y permisos.", "Integré el backend con las pantallas en Vue y cubrí los módulos con pruebas."],
      en: ["I connected the panel to n8n: workflow and execution sync, with retries and recovery of missing data.", "I built sign-up with approval, sessions, roles and permissions.", "I wired the backend to the Vue screens and covered the modules with tests."],
    },
    stack: ["Node.js", "Express 5", "MySQL 8", "Vue 3", "Vitest"],
  },
];

const gh = (p) => `https://github.com/${p}`;

export const FEATURED = [
  {
    id: "redferia", cables: ["front"], date: "2026-12", ongoing: true,
    title: { es: "Ferias Redcol, feria virtual", en: "Ferias Redcol, virtual fair" },
    desc: {
      es: "Una feria de convenios que se recorre desde el navegador: pabellones, stands, charlas y citas con los aliados. La hacemos en equipo y por ahora funciona con datos simulados.",
      en: "A partner fair you visit from the browser: pavilions, stands, talks and meetings with the exhibitors. We build it as a team and it runs on simulated data for now.",
    },
    part: {
      es: ["Pabellones y la lista de stands de cada uno", "Stand del aliado y auditorio", "Agenda y conferencistas", "Red de contactos y citas"],
      en: ["Pavilions and the list of stands in each one", "Exhibitor stand and auditorium", "Agenda and speakers", "Contact network and appointments"],
    },
    stack: ["React 19", "TypeScript", "Vite 8", "Vitest", "Testing Library"],
    sample: true,
    shots: [
      { img: "redferia-1", w: 1600, h: 1000, alt: { es: "Pabellones de la feria", en: "Fair pavilions" } },
      { img: "redferia-2", w: 1600, h: 1000, alt: { es: "Stand de un aliado", en: "Exhibitor stand" } },
      { img: "redferia-3", w: 1600, h: 1000, alt: { es: "Agenda de charlas por día", en: "Talks by day" } },
      { img: "redferia-4", w: 1600, h: 1000, alt: { es: "Mis citas con aliados", en: "My appointments with exhibitors" } },
    ],
  },
  {
    id: "panel-agentes", cables: ["auto", "back", "front"], date: "2026-10", ongoing: true,
    title: { es: "Panel de Agentes", en: "Agents Panel" },
    desc: {
      es: "Cuando una empresa tiene muchos flujos en n8n, necesita saber cuáles funcionan. El panel reúne agentes, ejecuciones y errores en un solo lugar, y organiza quién puede ver qué.",
      en: "A company running many n8n workflows needs to know which ones work. The panel brings agents, executions and errors together, and controls who can see what.",
    },
    part: {
      es: ["Conexión con n8n y sincronización de flujos y ejecuciones", "Bandeja de errores con alertas que se reabren si el fallo vuelve", "Usuarios, empresas, roles y registro con aprobación", "Pruebas unitarias y de integración, y documentación OpenAPI"],
      en: ["n8n connection and sync of workflows and executions", "Error inbox with alerts that reopen if the failure returns", "Users, companies, roles and sign-up with approval", "Unit and integration tests, and OpenAPI docs"],
    },
    stack: ["Node.js", "Express 5", "MySQL 8", "Vue 3", "Pinia", "Tailwind", "Vitest"],
    sample: true,
    shots: [{ img: "panel-1", w: 1600, h: 1000, alt: { es: "Tablero principal", en: "Main dashboard" } }],
  },
  {
    id: "sicti", cables: ["back", "front"], date: "2026-11", ongoing: true,
    title: { es: "SICTI, contratos de T.I. en ESSA", en: "SICTI, IT contracts at ESSA" },
    desc: {
      es: "Plataforma para seguir un contrato de T.I. de principio a fin: ficha, presupuesto, planeación mensual, pagos y alertas. Está en desarrollo y lidero el equipo.",
      en: "A platform to follow an IT contract from start to finish: record, budget, monthly planning, payments and alerts. It is in development and I lead the team.",
    },
    part: {
      es: ["Arranque del proyecto, GitFlow y revisión de pull requests", "Resumen e historial del contrato", "Control de sesión y de acceso por rol en el frontend", "Estructura de la API con Arquitectura Hexagonal y CQRS"],
      en: ["Project setup, GitFlow and pull request review", "Contract summary and history", "Frontend session and role-based access", "API structure with Hexagonal Architecture and CQRS"],
    },
    stack: ["React 19", "TypeScript", "Vite", "Vitest", ".NET 10", "C#"],
    sample: true,
    shots: [{ img: "sicti-1", w: 1600, h: 1000, alt: { es: "Resumen de un contrato", en: "Contract summary" } }],
  },
  {
    id: "meal", cables: ["back", "front"], date: "2026-11", ongoing: true,
    title: { es: "Healthy Meal Planner", en: "Healthy Meal Planner" },
    desc: {
      es: "Guarda tus recetas, lo que hay en la nevera y el plan de la semana, con trabajo y gimnasio incluidos. El siguiente paso es que la IA proponga comidas, también por WhatsApp.",
      en: "It keeps your recipes, what is in the fridge and the weekly plan, work and gym included. The next step is AI meal ideas, also on WhatsApp.",
    },
    part: {
      es: ["Proyecto personal, de principio a fin", "Backend con Arquitectura Hexagonal en TypeScript", "Datos en Supabase con seguridad por filas", "Eventos hacia n8n, la base para conectar la IA"],
      en: ["Personal project, end to end", "Hexagonal Architecture backend in TypeScript", "Supabase data with row-level security", "Events sent to n8n, the base for connecting the AI"],
    },
    stack: ["TypeScript", "Vue 3", "Express 5", "Supabase", "n8n"],
    links: [{ label: { es: "Ver código", en: "View code" }, href: gh("Sebas-cmd-0917/healthy-meal-planner") }],
    sample: true,
    shots: [
      { img: "meal-1", w: 1600, h: 1000, alt: { es: "Plan semanal", en: "Weekly plan" } },
      { img: "meal-2", w: 1600, h: 1000, alt: { es: "El día de hoy y la nevera", en: "Today and the fridge" } },
      { img: "meal-3", w: 1600, h: 1000, alt: { es: "Recetas guardadas", en: "Saved recipes" } },
    ],
  },
];

const code = (href) => [{ label: { es: "Ver código", en: "View code" }, href }];

export const PROJECTS = [
  { id: "pr", cables: ["auto"], date: "2026-08", stack: ["n8n", "GitHub API", "Groq", "Discord"],
    title: { es: "Revisor de pull requests con IA", en: "AI pull request reviewer" },
    desc: { es: "Flujo que lee cada pull request, revisa si cumple la tarea, detecta choques con otras ramas y avisa por Discord antes de la revisión humana.", en: "A workflow that reads each pull request, checks it against the task, detects clashes with other branches and warns on Discord before human review." },
    shots: [{ img: "pr-1", w: 1600, h: 1000, alt: { es: "Comentario automático del revisor en un pull request de prueba", en: "Automatic review comment on a test pull request" } }] },
  { id: "siigo", cables: ["back"], date: "2026-07", stack: ["Node.js", "TypeScript", "PostgreSQL", "Docker", "JWT"],
    title: { es: "Siigo Mock API", en: "Siigo Mock API" },
    desc: { es: "API que simula Siigo (clientes, productos y facturas) para probar integraciones sin tocar la cuenta real.", en: "An API that simulates Siigo (customers, products and invoices) to test integrations without touching the real account." },
    links: code(gh("Sebas-cmd-0917/mockapi-CC-13080")),
    sample: true, shots: [{ img: "siigo-1", w: 1600, h: 1000, alt: { es: "Crear un producto y una factura en la API", en: "Creating a product and an invoice in the API" } }] },
  { id: "certs", cables: ["auto"], date: "2026-07", stack: ["n8n", "Telegram", "Playwright", "Google Workspace"],
    title: { es: "Generador de certificados por Telegram", en: "Certificate generator on Telegram" },
    desc: { es: "Se pide el certificado en un chat de Telegram; el flujo busca los datos, llena la plantilla y devuelve el PDF.", en: "Ask for a certificate in a Telegram chat; the workflow finds the data, fills the template and returns the PDF." } },
  { id: "mapa", cables: ["back", "front"], date: "2026-07", stack: ["Next.js", "React Three Fiber", "Zustand", "TypeScript"],
    title: { es: "Mapa demográfico 3D de Colombia", en: "Colombia 3D demographic map" },
    desc: { es: "Cada departamento se eleva según sus datos demográficos. Si la API falla, el mapa sigue funcionando con datos de respaldo.", en: "Each department rises with its demographic data. If the API fails, the map keeps working with fallback data." },
    links: [{ label: { es: "Ver frontend", en: "View frontend" }, href: gh("Sebas-cmd-0917/frontend-Consultas-demograficas") }, { label: { es: "Ver backend", en: "View backend" }, href: gh("Sebas-cmd-0917/backend-Consultas-demograficas") }],
    sample: true, shots: [{ img: "mapa-1", w: 1600, h: 1000, alt: { es: "Mapa de Colombia con los datos de respaldo", en: "Map of Colombia with the fallback data" } }] },
  { id: "construapp", cables: ["front"], date: "2026-06", stack: ["Kotlin", "Android"],
    title: { es: "ConstruRenta, app Android", en: "ConstruRenta, Android app" },
    desc: { es: "App nativa para alquilar maquinaria, conectada a la API de ConstruRenta.", en: "Native app to rent machinery, connected to the ConstruRenta API." },
    links: code(gh("Sebas-cmd-0917/ContrurrentaAppMobile")),
    sample: true, shots: [{ img: "construapp-1", w: 720, h: 1600, alt: { es: "Catálogo en la app", en: "Catalog in the app" } }, { img: "construapp-2", w: 720, h: 1600, alt: { es: "Detalle de una herramienta", en: "Tool detail" } }] },
  { id: "weather", cables: ["auto", "back", "front"], date: "2026-03", stack: ["Java 17", "Spring Boot", "n8n", "JavaScript"],
    title: { es: "WeatherGo", en: "WeatherGo" },
    desc: { es: "Consulta el clima en cinco puntos de una ruta y recomienda con IA qué ropa llevar según el transporte. Hecho en pareja.", en: "Checks the weather at five points of a route and uses AI to suggest what to wear for your transport. Built in a pair." },
    links: code(gh("Sebas-cmd-0917/weatherassistant-n8n")),
    sample: true, shots: [{ img: "weather-1", w: 1600, h: 1760, alt: { es: "Ruta y recomendación para el viaje", en: "Route and travel recommendation" } }] },
  { id: "construapi", cables: ["back"], date: "2026-01", stack: ["Java 17", "Spring Boot", "MySQL", "Swagger"],
    title: { es: "ConstruRenta, API", en: "ConstruRenta, API" },
    desc: { es: "Alquiler de maquinaria con Arquitectura Hexagonal. Hice la seguridad con JWT, las reservas y el inventario.", en: "Machinery rental with Hexagonal Architecture. I built JWT security, bookings and inventory." },
    links: code(gh("victormoreno-2007/proyecto-spring-boot")),
    sample: true, shots: [{ img: "construapi-1", w: 1600, h: 1000, alt: { es: "Catálogo web que usa la API", en: "Web catalog that uses the API" } }, { img: "construapi-2", w: 1600, h: 1000, alt: { es: "Inventario del proveedor", en: "Supplier inventory" } }, { img: "construapi-3", w: 1600, h: 1000, alt: { es: "Documentación en Swagger", en: "Swagger documentation" } }] },
  { id: "crediya", cables: ["back"], date: "2025-12", stack: ["Java 17", "MySQL", "Docker"],
    title: { es: "CrediYa", en: "CrediYa" },
    desc: { es: "Sistema de préstamos personales con reportes financieros y generación de tickets.", en: "Personal loan system with financial reports and ticket generation." },
    links: code(gh("Sebas-cmd-0917/PROYECTO_JAVA_CREDIYA")),
    sample: true, shots: [{ img: "crediya-1", w: 1600, h: 1000, alt: { es: "Préstamos activos y resumen financiero", en: "Active loans and financial summary" } }] },
  { id: "dbcore", cables: ["back"], date: "2025-10", stack: ["MySQL 8"],
    title: { es: "Base de datos para e-commerce", en: "E-commerce database" },
    desc: { es: "Diseño en equipo con triggers, procedimientos almacenados, funciones y acceso por roles.", en: "Team design with triggers, stored procedures, functions and role-based access." },
    links: code(gh("sarannz0/Proyecto_BD_Avanzada_EquipoNoche")),
    shots: [{ img: "dbcore-1", w: 1468, h: 1600, alt: { es: "Diagrama de la base de datos", en: "Database diagram" } }] },
  { id: "ministore", cables: ["front"], date: "2025-09", stack: ["JavaScript", "HTML", "CSS"],
    title: { es: "MiniStore", en: "MiniStore" },
    desc: { es: "Tienda en línea en equipo, con carrito e historial de pedidos guardado en el navegador.", en: "Team-built online store with a cart and order history saved in the browser." },
    links: code(gh("MarcelaSerrano98/miniStore-JS")),
    shots: [{ img: "ministore-1", w: 1600, h: 1000, alt: { es: "Página principal de la tienda", en: "Store home page" } }] },
  { id: "seyra", cables: ["front"], date: "2025-08", stack: ["HTML", "CSS"],
    title: { es: "SEYRA", en: "SEYRA" },
    desc: { es: "Sitio responsivo para un concesionario de autos de lujo.", en: "Responsive site for a luxury car dealership." },
    links: code(gh("MarcelaSerrano98/project-skill-html-css")),
    shots: [{ img: "seyra-1", w: 1600, h: 1000, alt: { es: "Catálogo de reservas", en: "Booking catalog" } }, { img: "seyra-2", w: 1600, h: 1000, alt: { es: "Panel principal", en: "Main dashboard" } }] },
  { id: "snapbook", cables: ["back"], date: "2025-07", stack: ["Python", "JSON"],
    title: { es: "SnapBook", en: "SnapBook" },
    desc: { es: "Red social de consola hecha en equipo con Scrum.", en: "Console social network built in a team with Scrum." },
    links: code(gh("MarcelaSerrano98/red-social-python-scrum")),
    sample: true, shots: [{ img: "snapbook-1", w: 1600, h: 1000, alt: { es: "Publicaciones en la consola", en: "Posts in the console" } }] },
];

// Nombre, emisor, fecha y horas tomados de cada certificado. `img` está en public/certificados (`ratio` = ancho/alto).
// `href` solo si el emisor ofrece verificación pública. No subas certificados con el número de cédula visible.
export const COURSES = [
  { img: "nodejs", ratio: 1.414, name: "Node.js: De cero a experto", by: "DevTalles", date: "2026-11" },
  { img: "n8n-mcp", ratio: 1.345, name: "n8n + MCP: Automatización y agentes de IA inteligentes", by: "Udemy, DevTalles", date: "2026-02", hours: 17, href: "https://ude.my/UC-a70bb1c2-e24a-4b90-a3e5-413d42f7c505" },
  { img: "java", ratio: 1.345, name: "Club Java Master: Novato a Experto", by: "Udemy", date: "2026-02", hours: 110, href: "https://ude.my/UC-248b911c-d923-4d28-8be2-e9e4d06011b3" },
  { img: "javascript", ratio: 1.345, name: "JavaScript Moderno: Guía para dominar el lenguaje", by: "Udemy, DevTalles", date: "2026-02", hours: 20.5, href: "https://ude.my/UC-ab9645a6-84b2-410b-8052-06440c13e45f" },
  { img: "mysql", ratio: 1.293, name: "Introducción a las Bases de Datos Relacionales (MySQL)", by: "TodoCode", date: "2025-09" },
  { img: "html", ratio: 1.414, name: "HTML desde Cero", by: "midudev", date: "2025-07", href: "https://certificados.midudev.com/97f04f59-ec1d-487b-9019-ae3f6826559b.pdf" },
  { img: "python", ratio: 1.414, name: "Python desde Cero", by: "midudev", date: "2025-06", href: "https://certificados.midudev.com/31447e9a-8b34-4ddb-83a1-343c3fa81f4e.pdf" },
  { img: "html-css", ratio: 1.286, name: "Diseño Web con HTML5 + CSS", by: "Fundación Telefónica Movistar", date: "2025-05", hours: 30 },
];

export const EDUCATION = [
  { name: { es: "Tecnología en Desarrollo de Sistemas Informáticos", en: "Technology degree in Computer Systems Development" }, by: "Unidades Tecnológicas de Santander", when: { es: "2023, en curso", en: "2023, in progress" } },
  { name: { es: "Técnico laboral en Desarrollo de Software", en: "Vocational certificate in Software Development" }, by: "Campuslands, Floridablanca", when: { es: "abr 2025 a sept 2026", en: "Apr 2025 to Sep 2026" } },
  { name: { es: "Bachiller", en: "High school diploma" }, by: "Instituto Educativo las Américas", when: { es: "2020", en: "2020" } },
];

export const SKILLS = [
  { cable: "auto", items: ["n8n", "Agentes de IA", "Telegram", "Google Workspace", "Siigo API", "GitHub API"] },
  { cable: "back", items: ["Node.js", "Express", "Java 17", "Spring Boot", "C# y .NET", "Python", "MySQL", "PostgreSQL", "Supabase", "Docker"] },
  { cable: "front", items: ["TypeScript", "JavaScript", "React", "Vue 3", "Next.js", "Kotlin", "HTML", "CSS"] },
];

export const SKILL_EN = { "Agentes de IA": "AI agents", "C# y .NET": "C# and .NET", Redes: "Networking" };

export const UI = {
  es: {
    title: "Joan Sebastián Jaimes, desarrollador fullstack",
    nav: { trayectoria: "Trayectoria", proyectos: "Proyectos", formacion: "Formación", contacto: "Contacto" },
    skip: "Saltar al contenido", search: "Buscar", theme: "Cambiar tema", lang: "Switch to English", langShort: "EN",
    lead: "Construyo sistemas y los conecto: APIs, agentes en n8n y los paneles que muestran si todo funciona.",
    status: "Desarrollador fullstack junior en Santander, Colombia. Hoy en ESSA y FullService, y abierto a nuevas oportunidades.",
    cv: "Abrir hoja de vida", write: "Escribirme", run: "Recorrer trayectoria", hint: "Cada pieza es una etapa. Elige una o recorre el circuito completo.", next: "¿Tu proyecto?", prev: "Anterior", nextBtn: "Siguiente", whole: "Ver todo", board: "Mi trayectoria como un circuito. Elige una estación.",
    shots: "Pantallas", zoom: "Ampliar", sample: "Datos de ejemplo.", more: "Ver qué hice aquí", now: "hoy", month: ["mes", "meses"], year: ["año", "años"],
    trayectoria: "Trayectoria", trayectoriaIntro: "Empecé reparando equipos. Hoy conecto agentes y lidero un equipo de desarrollo.",
    stack: "Con qué trabajo",
    proyectos: "Proyectos", part: "Mi parte", ongoing: "En desarrollo", private: "El código es privado.", rest: "Más proyectos",
    all: "Todos", filter: "Filtrar por tipo de trabajo", count: (n) => `${n} ${n === 1 ? "proyecto" : "proyectos"}`,
    formacion: "Formación", cursos: "Cursos terminados", estudios: "Estudios", hours: "horas", verify: "Ver certificado", certOf: "Certificado del curso", issuer: "Verificar con el emisor", idiomas: "Español nativo e inglés A2.",
    contacto: "¿Tienes algo por conectar?", contactoText: "Escríbeme sobre una vacante, un proyecto o un flujo que quieras automatizar.",
    copy: "Copiar correo", copied: "Correo copiado", foot: "Hecho con React, Three.js y mucho café.",
    cmdPh: "Buscar sección, proyecto o acción", cmdNone: "Nada coincide. Prueba con otra palabra.", cmdSec: "Secciones", cmdAct: "Acciones", close: "Cerrar",
    photo: "Retrato de Joan Sebastián Jaimes",
  },
  en: {
    title: "Joan Sebastián Jaimes, fullstack developer",
    nav: { trayectoria: "Career", proyectos: "Projects", formacion: "Education", contacto: "Contact" },
    skip: "Skip to content", search: "Search", theme: "Change theme", lang: "Cambiar a español", langShort: "ES",
    lead: "I build systems and connect them: APIs, n8n agents and the dashboards that show whether it all works.",
    status: "Junior fullstack developer in Santander, Colombia. Currently at ESSA and FullService, and open to new opportunities.",
    cv: "Open résumé", write: "Email me", run: "Walk the circuit", hint: "Each piece is a stage. Pick one or walk the whole circuit.", next: "Your project?", prev: "Previous", nextBtn: "Next", whole: "See it all", board: "My career as a circuit. Pick a station.",
    shots: "Screens", zoom: "Enlarge", sample: "Sample data.", more: "See what I did here", now: "today", month: ["month", "months"], year: ["year", "years"],
    trayectoria: "Career", trayectoriaIntro: "I started out repairing computers. Today I connect agents and lead a development team.",
    stack: "What I work with",
    proyectos: "Projects", part: "My part", ongoing: "In development", private: "The code is private.", rest: "More projects",
    all: "All", filter: "Filter by type of work", count: (n) => `${n} ${n === 1 ? "project" : "projects"}`,
    formacion: "Education", cursos: "Completed courses", estudios: "Studies", hours: "hours", verify: "View certificate", certOf: "Certificate for", issuer: "Verify with the issuer", idiomas: "Native Spanish and A2 English.",
    contacto: "Got something to connect?", contactoText: "Write to me about a job, a project or a workflow you want to automate.",
    copy: "Copy email", copied: "Email copied", foot: "Built with React, Three.js and plenty of coffee.",
    cmdPh: "Search a section, project or action", cmdNone: "Nothing matches. Try another word.", cmdSec: "Sections", cmdAct: "Actions", close: "Close",
    photo: "Portrait of Joan Sebastián Jaimes",
  },
};
