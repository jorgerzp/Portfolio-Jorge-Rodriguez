export const projectsData = {
  categories: [
    { id: "all", label: "TODOS" },
    { id: "3d", label: "3D & GAMEDEV" },
    { id: "fullstack", label: "FULL STACK" },
    { id: "frontend", label: "FRONTEND" }
  ],
  projects: [
    {
      id: "hooligains",
      category: "3d",
      secondaryCategory: "fullstack",
      categoryLabel: "3D Web / Open-World Simulator",
      status: "COMING SOON",
      isComingSoon: true,
      title: "HooligAIns — 3D Urban Open-World Simulator",
      tagline: "Videojuego de simulación urbana y mundo abierto en 3D en tercera persona",
      role: "Creador & Desarrollador Full-Stack 3D",
      platform: "Web (Navegador)",
      description: "Videojuego de simulación urbana y mundo abierto en 3D en tercera persona, ambientado en las calles de Londres y la cultura de gradas. Desarrollado con Three.js, React Three Fiber y físicas WebAssembly (Rapier 3D), incluye exploración libre de distritos urbanos, tabernas con interiores interactivos, estadios monumentales, sistema de animación esquelética avanzada y arquitectura multijugador en tiempo real.",
      purpose: "Videojuego de simulación urbana y mundo abierto en 3D en tercera persona, ambientado en las calles de Londres y la cultura de gradas. Desarrollado con Three.js, React Three Fiber y físicas WebAssembly (Rapier 3D), incluye exploración libre de distritos urbanos, tabernas con interiores interactivos, estadios monumentales, sistema de animación esquelética avanzada y arquitectura multijugador en tiempo real.",
      addedFeatures: [
        "Exploración libre de distritos urbanos londinenses con iluminación volumétrica nocturna y arquitectura modular.",
        "Físicas dinámicas en tiempo real en WebAssembly con Rapier 3D (character controller y colisiones rígidas tridimensionales).",
        "Tabernas británicas tradicionales con interiores interactivos y estadios monumentales de fútbol.",
        "Sistema de animación esquelética avanzada con Blend Trees para transiciones fluidas de movimiento usando Mixamo.",
        "Arquitectura multijugador y sincronización en tiempo real con Node.js, WebSockets (Socket.IO) y gestión de assets con Git LFS."
      ],
      previewType: "video",
      previewUrl: "/images/hooligains-preview.jpg",
      videoUrl: "/videos/hooligains-gameplay.mp4",
      githubUrl: null,
      demoUrl: null,
      stack: [
        "Three.js",
        "React Three Fiber",
        "Rapier 3D (Wasm)",
        "Mixamo",
        "Vite",
        "Zustand",
        "Node.js",
        "Socket.IO",
        "Git LFS"
      ],
      tags: ["Three.js", "React Three Fiber", "Rapier 3D", "Socket.IO", "WebAssembly"]
    },
    {
      id: "quini-perico",
      category: "fullstack",
      categoryLabel: "Full Stack / Web App",
      status: "Desplegado en producción",
      title: "QUINI-PERICO",
      tagline: "Plataforma inteligente de pronósticos deportivos y quinielas",
      description: "Plataforma web de pronósticos deportivos y quinielas con análisis estadístico, sugerencias inteligentes y gestión de jornadas.",
      purpose: "Diseñada para aficionados al fútbol y peñas que buscan optimizar sus apuestas en LaLiga y la Quiniela. Permite generar combinaciones basadas en datos estadísticos reales y cálculo probabilístico en lugar de recurrir al puro azar, facilitando el control y seguimiento de boletos en cada jornada.",
      addedFeatures: [
        "Motor de sugerencias inteligentes con cálculo de probabilidades según rachas y estado de forma de los equipos.",
        "Panel interactivo de gestión y seguimiento de jornadas con estadísticas detalladas en tiempo real.",
        "Módulo de análisis comparativo directo entre equipos (balance goleador, local/visitante y enfrentamientos previos).",
        "Diseño responsive ultrarrápido con animaciones fluidas y despliegue continuo en Vercel."
      ],
      previewType: "image",
      previewUrl: "/images/quini-perico-preview.png",
      githubUrl: "https://github.com/jorgerzp/Quini-Perico",
      demoUrl: "https://quini-perico.vercel.app/",
      stack: ["React", "Vite", "JavaScript ES6+", "Tailwind CSS", "Vercel", "REST API", "Lucide Icons"],
      tags: ["React", "Vite", "Fullstack", "Tailwind CSS"]
    },
    {
      id: "mybrain",
      category: "fullstack",
      categoryLabel: "Full Stack & Cloud / SaaS + IA",
      status: "Desplegado en producción",
      title: "🧠 MyBrAIn",
      tagline: "Tu segundo cerebro: plataforma integral de productividad y gestión diaria con IA",
      description: "Plataforma web inteligente concebida como un segundo cerebro digital para centralizar finanzas personales, calendario de eventos, alimentación inteligente con IA y listas de compra.",
      purpose: "Diseñada para resolver la dispersión diaria centralizando en un único panel de control la planificación personal y profesional. Permite el seguimiento en tiempo real de finanzas y gastos mensuales, cuenta atrás de eventos clave, generación automatizada de menús saludables con IA (Groq) y listas de compra inteligentes para optimizar la organización del día a día.",
      addedFeatures: [
        "Dashboard unificado en tiempo real con estadísticas de control, seguimiento de eventos y acceso rápido a módulos clave.",
        "Módulo de alimentación y nutrición inteligente impulsado por IA (Groq) con generación automática de menús y recetas.",
        "Gestión y control de finanzas personales con análisis mensual de gastos, gráficos comparativos y alertas de presupuesto.",
        "Calendario interactivo con contador regresivo de días para citas y fechas señaladas.",
        "Arquitectura desacoplada y escalable: Frontend en React (Vite) con diseño Glassmorphism, Backend en Node.js/Express y persistencia relacional con MySQL (y soporte Docker)."
      ],
      previewType: "image",
      previewUrl: "/images/mybrain-preview.png",
      githubUrl: "https://github.com/jorgerzp/My-BrAin",
      demoUrl: "https://my-br-ain.vercel.app/dashboard",
      stack: [
        "React (Vite)",
        "Node.js & Express",
        "MySQL",
        "Docker",
        "Groq AI",
        "Vercel CDN",
        "CSS Glassmorphism",
        "REST API"
      ],
      tags: ["React", "Node.js", "MySQL", "Groq AI", "Full Stack"]
    },
    {
      id: "practica-daw",
      category: "frontend",
      categoryLabel: "Frontend / DAW",
      status: "En línea",
      title: "Bodega González",
      tagline: "Sitio web corporativo y catálogo enológico interactivo",
      description: "Proyecto desarrollado con HTML5, CSS3 y JavaScript moderno con diseño responsive, estructura clara y enfoque profesional aplicado a un entorno real.",
      purpose: "Sitio web comercial para una bodega vinícola tradicional andaluza. Su propósito es dar a conocer la identidad y tradición de la bodega, presentar su catálogo completo de vinos con ficha descriptiva y facilitar el contacto y reservas de visitas y catas para clientes y distribuidores.",
      addedFeatures: [
        "Maquetación semántica estructurada en HTML5 y estilos fluidos con CSS Grid y Flexbox sin dependencias externas.",
        "Catálogo interactivo de vinos con filtrado dinámico en tiempo real y renderizado en el DOM mediante JavaScript.",
        "Validación completa de formularios en el cliente con alertas personalizadas para reservas y contacto.",
        "Optimización de recursos visuales, accesibilidad web (a11y) y transiciones CSS de alta fidelidad."
      ],
      previewType: "image",
      previewUrl: "/images/bodega-gonzalez-preview.png",
      githubUrl: "https://github.com/Jorgerzp/Practica_DAW_T2",
      demoUrl: "https://jorgerzp.github.io/Practica_DAW_T2/index.html",
      stack: ["HTML5 Semántico", "CSS3 Avanzado (Grid & Flexbox)", "JavaScript Moderno (ES6+)", "Responsive Design", "GitHub Pages"],
      tags: ["HTML5", "CSS3", "JavaScript", "Responsive"]
    },
    {
      id: "opobrain",
      category: "fullstack",
      categoryLabel: "Full Stack & Cloud / EdTech + IA",
      status: "Desplegado en producción",
      title: "🧠 OpoBrAIn",
      tagline: "Plataforma Web de Preparación para Oposiciones C1 con IA",
      description: "Aplicación web educativa de alto rendimiento diseñada para preparar las pruebas del Cuerpo General Administrativo del Estado (C1) con exámenes oficiales e IA.",
      purpose: "Aplicación web educativa de alto rendimiento diseñada específicamente para ayudar a los opositores a preparar las pruebas del Cuerpo General Administrativo de la Administración del Estado (C1). La plataforma soluciona un problema real: la escasez de herramientas interactivas y gratuitas para practicar con exámenes oficiales estructurados y temarios oficiales actualizados. Permite realizar tests interactivos basados en convocatorias reales y generar cuestionarios dinámicos personalizados por temas, incluyendo un sistema inteligente de revisión de errores fallados.",
      addedFeatures: [
        "Tests oficiales interactivos de convocatorias reales y generación de cuestionarios dinámicos con revisión inteligente de preguntas falladas.",
        "Generación dinámica de preguntas con IA (Llama 3 vía OpenRouter API) adaptadas al temario oficial del Estado a nivel experto.",
        "Base de datos relacional serverless en PostgreSQL (Neon) con modelado optimizado de usuarios, temas, preguntas e historiales.",
        "Arquitectura desacoplada en la nube: Frontend en React (Vite) en Vercel CDN y Backend en Node.js & Express en Render.",
        "Optimización DevOps con UptimeRobot (pings programados cada 14 min) que previene el spin-down en Render y garantiza disponibilidad inmediata 24/7."
      ],
      previewType: "image",
      previewUrl: "/images/opobrain-preview.png",
      githubUrl: "https://github.com/jorgerzp/OpoBrAIn",
      demoUrl: "https://opo-br-a-in.vercel.app/",
      stack: [
        "React (Vite)",
        "Node.js & Express",
        "PostgreSQL (Neon)",
        "OpenRouter (Llama 3)",
        "Vercel CDN",
        "Render",
        "UptimeRobot",
        "Tailwind CSS"
      ],
      tags: ["React", "Node.js", "PostgreSQL", "OpenRouter IA", "Full Stack"]
    },
    {
      id: "cafeteria",
      category: "frontend",
      categoryLabel: "Frontend / UI-UX",
      status: "En línea",
      title: "Aroma Café",
      tagline: "Experiencia web inmersiva y carta digital para cafetería de especialidad",
      description: "Sitio web de cafetería con diseño elegante, secciones de carta digital, galería visual y contacto con navegación ágil y fluida.",
      purpose: "Diseñado para brindar presencia digital atractiva a una cafetería de especialidad artesanal. Permite a los clientes consultar cómodamente la carta desde su teléfono en las mesas, conocer los métodos de extracción y orígenes del grano, y acceder a datos de ubicación y horarios.",
      addedFeatures: [
        "Carta digital categorizada (cafés de especialidad, bebidas frías, brunch y dulces) con diseño visual apetecible.",
        "Galería de imágenes inmersiva con efectos de iluminación y transiciones elegantes al interactuar.",
        "Enfoque Mobile-First priorizando la experiencia en dispositivos móviles para clientes presenciales.",
        "Estructura modular en HTML/CSS/JS nativo para actualizar menús y precios con agilidad."
      ],
      previewType: "image",
      previewUrl: "/images/cafeteria-preview.png",
      githubUrl: "https://github.com/Jorgerzp/Cafeteria",
      demoUrl: "https://jorgerzp.github.io/Cafeteria/",
      stack: ["HTML5", "CSS3 Animaciones", "JavaScript Vanilla", "Mobile-First Design", "UI/UX", "GitHub Pages"],
      tags: ["HTML5", "CSS3", "JavaScript", "Mobile First"]
    }
  ]
};
