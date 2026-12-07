export const siteConfig = {
  meta: {
    lang: "es",
    title: "Nexo Studio | Infraestructura web de alta conversión para empresas",
    description:
      "Diseñamos y publicamos la plataforma web de tu empresa en 48 horas. Ultrarrápida en datos móviles 4G, sin fricción técnica y enfocada en cerrar ventas por WhatsApp.",
    isDemo: false,
  },

  brand: {
    name: "Nexo Studio",
    tagline: "Infraestructura web de conversión para negocios consolidados, clínicas y talleres en Venezuela.",
    slogan: "El puente directo entre tus búsquedas en Google y tus ventas por WhatsApp.",
    logoText: "NEXO STUDIO",
    logoPath: "/logo-nexo.png",
    logoAlt: "Logotipo de Nexo Studio",
    phone: "584241704632",
    phoneDisplay: "+58 424-170-4632",
    waMessage:
      "Hola, equipo de Nexo Studio. Vi su arquitectura web 4G y quiero solicitar un diagnóstico para mi negocio.",
    location: "Caracas / Guarenas / Guatire",
    country: "Venezuela",
    hours: "Lun – Vie: 8:00 AM – 5:00 PM | Sáb: 8:30 AM – 1:00 PM",
    email: "contacto@nexostudio.co",
  },

  header: {
    navAriaLabel: "Navegación principal",
    themeToggleAriaLabel: "Cambiar entre modo claro y modo oscuro",
    ctaShort: "Diagnóstico",
    ctaFull: "Diagnóstico WhatsApp",
    ctaHref: "#formulario",
    navLinks: [
      { label: "Servicios", href: "#servicios" },
      { label: "Planes", href: "#planes" },
      { label: "Proceso", href: "#proceso" },
      { label: "Preguntas", href: "#preguntas" },
    ],
  },

  hero: {
    titleLine1: "Convierte búsquedas en Google y visitas de Instagram",
    titleLine2: "en clientes por WhatsApp",
    subtitle:
      "Diseñamos y publicamos la plataforma web de tu empresa en 48 horas. Ultrarrápida en datos móviles 4G, sin fricción técnica y enfocada en cerrar ventas.",
    ctaPrimary: "Solicitar Diagnóstico por WhatsApp",
    ctaPrimaryHref: "#formulario",
    trustBadge:
      "Entrega garantizada: 48h • Velocidad 4G: 99/100 • Cobertura: Caracas, Guarenas y Guatire",
    ctaSecondary: "Ver planes y ahorro anual →",
    ctaSecondaryHref: "#planes",
  },

  conversionFlow: {
    badge: "ARQUITECTURA DE CONVERSIÓN 4G",
    steps: [
      {
        icon: "map-pin",
        tag: "PASO 01",
        title: "Google Maps e Instagram",
        description: "Tráfico local con intención de compra inmediata.",
        highlight: "neutral",
      },
      {
        icon: "zap",
        tag: "< 1.2s 4G",
        title: "Página Rápida Nexo",
        description: "Filtra curiosos y presenta tu oferta en segundos.",
        highlight: "accent",
      },
      {
        icon: "message-circle",
        tag: "CIERRE",
        title: "Chat WhatsApp",
        description: "Prospecto calificado directo a tu equipo.",
        highlight: "cta",
      },
    ],
    telemetryCard: {
      ariaLabel: "Panel técnico de rendimiento 4G",
      statusLabel: "RED 4G / LTE ACTIVA",
      footerLabel: "Código estático ultraligero • Cero plantillas lentas",
      metrics: [
        {
          icon: "zap",
          label: "Velocidad en Red 4G",
          value: "< 1.2s",
          isNumeric: true,
        },
        {
          icon: "gauge",
          label: "Optimización Móvil",
          value: "99 / 100",
          isNumeric: true,
        },
        {
          icon: "clock",
          label: "Entrega Garantizada",
          value: "48 Horas",
          isNumeric: true,
        },
        {
          icon: "message-circle",
          label: "Canal de Cierre",
          value: "WhatsApp Directo",
          isNumeric: false,
        },
      ],
    },
  },

  benefits: {
    eyebrow: "BENEFICIOS COMERCIALES",
    title: "Infraestructura pensada para facturar",
    items: [
      {
        icon: "gauge",
        title: "Cierra más ventas sin perder clientes por lentitud",
        description:
          "Arquitectura estática de cero peso que abre en menos de 1.2 segundos incluso con señal móvil 4G/LTE inestable en Venezuela.",
      },
      {
        icon: "globe",
        title: "Domina las búsquedas locales de tu zona",
        description:
          "Integramos tu reputación verificada de Google Maps, ubicación exacta y horarios para proyectar autoridad frente a tu competencia.",
      },
      {
        icon: "shield-check",
        title: "Delega toda la parte técnica mientras tú facturas",
        description:
          "Nosotros configuramos dominio, certificado SSL de seguridad, alojamiento de alta velocidad y actualizaciones mensuales sin que tengas que aprender de sistemas.",
      },
    ],
  },

  architecture: {
    eyebrow: "SERVICIOS Y ARQUITECTURA WEB 4G",
    title: "Infraestructura web que convierte búsquedas locales en",
    titleAccent: "ventas por WhatsApp",
    subtitle:
      "Para negocios consolidados, clínicas y talleres en Caracas, Guarenas y Guatire. Entregamos tu plataforma en 48 horas, optimizada para cargar en menos de 1.2s en redes móviles 4G.",
    phases: [
      {
        phase: "FASE 01",
        icon: "map-pin",
        title: "Captura clientes que ya buscan tu servicio",
        description:
          "Optimizamos tu ficha de Google Maps y estructura local para posicionar tu negocio en Caracas, Guarenas y Guatire.",
        metric: "Top 3 Búsquedas Locales",
        tone: "accent",
      },
      {
        phase: "FASE 02",
        icon: "zap",
        title: "Evita que los clientes abandonen por lentitud",
        description:
          "Arquitectura HTML estática de ultra baja latencia (< 1.2s en 4G) sin plantillas pesadas ni bloqueos en datos móviles.",
        metric: "Score Móvil 99/100",
        tone: "accent",
      },
      {
        phase: "FASE 03",
        icon: "message-circle",
        title: "Recibe prospectos listos para cotizar",
        description:
          "Enlaces pre-llenados por línea de servicio para que tu equipo comercial cierre ventas directo en WhatsApp Business.",
        metric: "Cierre sin Formularios",
        tone: "cta",
      },
      {
        phase: "FASE 04",
        icon: "shield-check",
        title: "Delega la operación técnica 24/7",
        description:
          "Monitoreo de disponibilidad, certificado SSL, actualizaciones mensuales por WhatsApp y respaldo continuo de tu plataforma.",
        metric: "Uptime 99.9% Garantizado",
        tone: "accent",
      },
    ],
  },

  servicesAccordion: {
    eyebrow: "ALCANCE TÉCNICO",
    title: "Desglose de servicios",
    subtitle:
      "Cada entregable se implementa en 48 horas con arquitectura limpia, dominio propio y métricas verificables.",
    groupName: "servicios-detalle",
    items: [
      {
        number: "01",
        title: "Páginas de aterrizaje que cierran ventas en 4G",
        description:
          "Diseño ejecutivo a medida, sin constructores lentos ni scripts innecesarios. Carga instantánea en redes 4G venezolanas con jerarquía enfocada al cierre comercial.",
        defaultOpen: true,
      },
      {
        number: "02",
        title: "Visibilidad inmediata en Google Maps de tu zona",
        description:
          "Auditoría y optimización completa de ficha de negocio, reseñas verificadas, datos estructurados LocalBusiness y etiquetas de zona para captar búsquedas de alta intención.",
        defaultOpen: false,
      },
      {
        number: "03",
        title: "Embudos directos a tu WhatsApp Business",
        description:
          "Rutas de entrada segmentadas por servicio, mensajes pre-llenados y filtrado previo para que cada conversación entre lista para cotizar.",
        defaultOpen: false,
      },
      {
        number: "04",
        title: "Continuidad operativa y soporte en menos de 24h",
        description:
          "Infraestructura gestionada, dominio .com a tu nombre, seguridad SSL y actualizaciones mensuales de precios, horarios o fotos directamente por WhatsApp.",
        defaultOpen: false,
      },
    ],
  },

  comparison: {
    eyebrow: "ESTÁNDAR DE INGENIERÍA",
    title: "Infraestructura Nexo Studio vs. Sitios Tradicionales",
    rows: [
      {
        metric: "Tiempo de carga en red 4G",
        nexo: "1.1s (Nexo Studio)",
        traditional: "6.8s (Plantillas pesadas)",
        isCta: false,
      },
      {
        metric: "Optimización móvil",
        nexo: "99 / 100",
        traditional: "42 / 100",
        isCta: false,
      },
      {
        metric: "Plazo de implementación",
        nexo: "48 horas garantizadas",
        traditional: "4 a 8 semanas",
        isCta: false,
      },
      {
        metric: "Canal de conversión",
        nexo: "WhatsApp Business directo",
        traditional: "Formularios sin respuesta",
        isCta: true,
      },
    ],
  },

  pricing: {
    eyebrow: "PLANES DE INFRAESTRUCTURA",
    title: "Inversión transparente, sin letra pequeña",
    subtitle:
      "Implementación única en 48 horas más plan de continuidad con alojamiento, SSL y soporte incluido.",
    toggleAriaLabel: "Frecuencia de mantenimiento",
    monthlyLabel: "Mensual",
    yearlyLabel: "Anual",
    yearlyBadge: "Ahorra 2 meses",
    setupSuffix: "pago único",
    maintenancePrefix: "+ Mantenimiento:",
    paymentPrefix: "Pagos flexibles vía",
    paymentMethods: ["Zelle", "Binance Pay (USDT)", "Pago Móvil (BCV)"],
    plans: [
      {
        id: "Plan Esencial",
        name: "Esencial",
        badge: "Comercios",
        featured: false,
        audience: "Para comercios locales en crecimiento.",
        setupPrice: "$160",
        monthlyPrice: "$20/mes",
        yearlyPrice: "$200/año",
        yearlySaving: "Ahorras $40 al año",
        ctaLabel: "Elegir Plan Esencial",
        features: [
          "Landing page de alta conversión",
          "Botón directo a WhatsApp",
          "Dominio .com + SSL incluidos",
          "2 actualizaciones mensuales",
        ],
      },
      {
        id: "Plan Profesional",
        name: "Profesional",
        badge: "Más Popular",
        featured: true,
        audience: "Para clínicas, talleres y empresas consolidadas.",
        setupPrice: "$240",
        monthlyPrice: "$30/mes",
        yearlyPrice: "$300/año",
        yearlySaving: "Ahorras $60 al año",
        ctaLabel: "Solicitar Plan Profesional",
        features: [
          "Todo lo del Plan Esencial",
          "Integración de reseñas reales de Google Maps",
          "SEO local avanzado por zona",
          "Soporte prioritario en <24h",
        ],
      },
      {
        id: "Plan Ejecutivo VIP",
        name: "Ejecutivo VIP",
        badge: "Alto Ticket",
        featured: false,
        audience: "Para firmas de alto ticket y clínicas especializadas.",
        setupPrice: "$380",
        monthlyPrice: "$45/mes",
        yearlyPrice: "$450/año",
        yearlySaving: "Ahorras $90 al año",
        ctaLabel: "Elegir Ejecutivo VIP",
        features: [
          "Arquitectura personalizada a medida",
          "Embudos segmentados por servicio",
          "Auditoría trimestral de velocidad",
          "Hasta 4 actualizaciones al mes",
        ],
      },
    ],
  },

  process: {
    eyebrow: "PROCESO DE IMPLEMENTACIÓN EN 48 HORAS",
    title: "De diagnóstico inicial a",
    titleAccent: "ventas por WhatsApp en 48 horas",
    subtitle:
      "Sin reuniones interminables ni textos que redactar: extraemos tu ficha actual y lanzamos tu plataforma 4G en 48 horas.",
    timelineAriaLabel: "Línea de tiempo de 48 horas",
    steps: [
      {
        time: "HORA 00 – 06",
        icon: "clipboard-check",
        title: "Ves la maqueta de tu negocio antes de comprometerte",
        description:
          "Auditamos tu ficha de Google Maps e Instagram, medimos tu velocidad móvil actual y definimos la estructura exacta del embudo en WhatsApp Business.",
        deliverable: "Entregable: Plano técnico y maqueta visual",
        tone: "accent",
      },
      {
        time: "HORA 06 – 36",
        icon: "code-2",
        title: "Construimos tu plataforma 4G sin quitarte tiempo",
        description:
          "Redactamos textos orientados a conversión, optimizamos imágenes para carga < 1.2s en 4G y posicionamos tu zona en Caracas, Guarenas y Guatire.",
        deliverable: "Entregable: Plataforma en entorno de pruebas",
        tone: "accent",
      },
      {
        time: "HORA 36 – 48",
        icon: "rocket",
        title: "Lanzamos en tu propio dominio listo para vender",
        description:
          "Publicamos en tu dominio .com a tu nombre con certificado SSL, validamos puntuación 99/100 en móvil y probamos el enrutamiento hacia tu WhatsApp.",
        deliverable: "Entregable: Sistema en producción activo",
        tone: "cta",
      },
    ],
  },

  diagnosticForm: {
    eyebrow: "DIAGNÓSTICO SIN COSTO",
    title: "Solicita tu auditoría técnica en 15 minutos",
    subtitle:
      "Completa los datos de tu negocio para preparar el análisis previo y enviarte tu maqueta funcional por WhatsApp.",
    checklistTitle: "QUÉ RECIBES EN EL DIAGNÓSTICO",
    checklist: [
      "Medición real de velocidad de tu web actual en redes 4G venezolanas.",
      "Revisión de posicionamiento de tu ficha en Google Maps frente a competidores locales.",
      "Hoja de ruta exacta para implementar tu embudo de WhatsApp Business en 48 horas.",
    ],
    fields: {
      nameLabel: "Nombre y Apellido",
      namePlaceholder: "Ej. Carlos Mendoza",
      businessLabel: "Empresa o Instagram",
      businessPlaceholder: "Ej. Centro Clínico Altamira o @tunegocio",
      planLabel: "Plan o Servicio de interés",
      planOptions: [
        "Plan Profesional ($240 + mantenimiento) — Más Popular",
        "Plan Esencial ($160 + mantenimiento)",
        "Plan Ejecutivo VIP ($380 + mantenimiento)",
        "Diagnóstico de Google Maps y Velocidad 4G",
        "Landing Page de Conversión Directa",
      ],
      notesLabel: "Prioridad comercial en los próximos 30 días (opcional)",
      notesPlaceholder:
        "Ej. Captar más consultas locales en Google Maps y derivarlas a WhatsApp Business.",
    },
    submitLabel: "Enviar Diagnóstico por WhatsApp",
    responseNote: "Respuesta en menos de 2 horas hábiles",
    waTemplateIntro: "Hola equipo de Nexo Studio, solicito mi diagnóstico web:",
    waFieldLabels: {
      name: "Nombre",
      business: "Empresa/Instagram",
      plan: "Plan/Servicio",
      notes: "Prioridad",
    },
  },

  faq: {
    eyebrow: "PREGUNTAS FRECUENTES",
    title: "Respuestas directas antes de empezar",
    subtitle:
      "Despejamos tus dudas sobre inversión, tiempos de entrega, propiedad del dominio, soporte y resultados comerciales.",
    groupName: "agency-faq",
    items: [
      {
        question: "1. ¿Cómo funciona la inversión y qué métodos de pago aceptan?",
        answer:
          "Realizas una inversión única de implementación ($160, $240 o $380 según el plan) más un plan de continuidad mensual o anual (con 2 meses gratis al pagar el año completo). Aceptamos Zelle, Binance Pay (USDT) y Pago Móvil a tasa BCV.",
        defaultOpen: true,
      },
      {
        question: "2. ¿Cómo y en cuánto tiempo entregan mi página funcionando?",
        answer:
          "Entregamos tu plataforma funcionando en máximo 48 horas hábiles tras aprobar la maqueta visual. Extraemos la información de tu ficha de Google Maps e Instagram para no quitarte tiempo operativo.",
        defaultOpen: false,
      },
      {
        question: "3. ¿Qué garantía tengo y quién es dueño de la página y el dominio?",
        answer:
          "Primero ves una maqueta funcional de tu negocio antes de comprometerte. Además, el dominio .com se registra directamente a tu nombre: cero secuestro de activos ni dependencias forzadas.",
        defaultOpen: false,
      },
      {
        question: "4. ¿Tengo que redactar textos o saber de programación?",
        answer:
          "No. Nuestro equipo estructura la oferta comercial, redacta los textos orientados a conversión, optimiza las imágenes y deja todo conectado a tu WhatsApp Business.",
        defaultOpen: false,
      },
      {
        question: "5. ¿Qué pasa si necesito cambiar precios, horarios o fotos después?",
        answer:
          "Tu plan de continuidad incluye alojamiento, certificado SSL y actualizaciones mensuales ejecutadas en menos de 24 horas directamente por WhatsApp.",
        defaultOpen: false,
      },
      {
        question: "6. ¿Para qué necesito una web si ya vendo por Instagram?",
        answer:
          "Instagram es para descubrir; Google es para comprar. Tu web captura clientes con intención inmediata en tu zona y filtra curiosos antes de llegar a tu chat.",
        defaultOpen: false,
      },
    ],
  },

  marquee: {
    ariaLabel: "Cinta editorial Hablemos",
    phrases: [
      { text: "Hablemos • Infraestructura web 4G • Implementación en 48 horas •", muted: false },
      { text: "Hablemos • Google Maps SEO • Embudos WhatsApp Business •", muted: true },
      { text: "Hablemos • Infraestructura web 4G • Implementación en 48 horas •", muted: false },
    ],
  },

  footer: {
    coverageHeading: "Cobertura",
    contactHeading: "Contacto",
    hoursHeading: "Horario",
    whatsappPrefix: "WhatsApp",
    copyright: "© 2026 Nexo Studio · Todos los derechos reservados",
    legalLinks: [
      { label: "Servicios", href: "#servicios" },
      { label: "Planes", href: "#planes" },
      { label: "Diagnóstico", href: "#formulario" },
    ],
  },

  mobileStickyBar: {
    ctaLabel: "Solicitar Diagnóstico por WhatsApp",
  },
};
