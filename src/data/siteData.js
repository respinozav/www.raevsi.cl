export const contactInfo = {
  company: "RAEV Soluciones Informáticas",
  founder: "Roderick Espinoza",
  founderTitle: "Ingeniero Informático · Fundador",
  email: "roderick.espinoza@gmail.com",
  phoneDisplay: "+56 9 8424 6656",
  phoneHref: "tel:+56984246656",
  whatsappHeroUrl:
    "https://wa.me/56984246656?text=Hola%20Roderick,%20me%20interesa%20cotizar%20un%20proyecto%20de%20software",
  whatsappDirectUrl:
    "https://wa.me/56984246656?text=Hola%20Roderick,%20me%20interesa%20conversar%20sobre%20un%20proyecto.",
  location: "San Bernardo / Santiago, Chile",
  linkedin: "https://www.linkedin.com/in/roderick-e-v/",
  instagram: "https://www.instagram.com/raev_soluciones_informatica/"
};

export const projects = [
  {
    name: "Distribuidora Tridente",
    domain: "distribuidoratridente.cl",
    url: "https://www.distribuidoratridente.cl",
    logo: "assets/clients/tridente.webp",
    width: 200,
    height: 220,
    category: "E-commerce B2B & IA",
    problem:
      "Digitalización de ventas mayoristas y sincronización automática con ERP.",
    description:
      "Plataforma B2B e-commerce, integración API REST con ERP Defontana, flujos de automatización y asistente de ventas IA vía WhatsApp.",
    tags: ["E-commerce B2B", "API Defontana", "Automatización", "Agente IA WhatsApp"]
  },
  {
    name: "Bioplast Chile",
    domain: "appbpch.raevsi.cl",
    url: "https://appbpch.raevsi.cl",
    secondaryUrl: "https://www.bioplastchile.cl/",
    secondaryLabel: "Web corporativa",
    logo: "assets/clients/bioplast.webp",
    width: 420,
    height: 148,
    category: "Automatización Industrial & QR",
    problem:
      "Trazabilidad y control operativo en planta sin visibilidad instantánea.",
    description:
      "Automatización de la producción de plásticos en fábrica mediante lectores de códigos QR en tiempo real para control y seguimiento en planta.",
    tags: ["Lectores QR", "Tiempo Real", "Automatización Planta"]
  },
  {
    name: "Inkjet Print Chile",
    domain: "app.inkjetprintchile.cl",
    url: "https://app.inkjetprintchile.cl",
    secondaryUrl: "https://www.inkjetprintchile.cl/",
    secondaryLabel: "Web corporativa",
    logo: "assets/clients/inkjet.webp",
    width: 228,
    height: 220,
    category: "SaaS Órdenes de Trabajo & Web",
    problem:
      "Órdenes de trabajo en terreno gestionadas en papel con pérdida de trazabilidad.",
    description:
      "Aplicación SaaS para los técnicos donde se elimina el papel y las órdenes de trabajo pasan a formato digital, además de su página web corporativa y consultoría para proyectos informáticos.",
    tags: ["App Técnicos", "Órdenes Digitales", "Cero Papel", "Web & Consultoría"]
  },
  {
    name: "Distribuidora Santamena",
    domain: "santamena.cl",
    url: "https://www.santamena.cl",
    logo: "assets/clients/santamena.webp",
    width: 257,
    height: 220,
    category: "Distribución B2B",
    problem:
      "Gestión centralizada de catálogo masivo y toma ágil de pedidos online.",
    description:
      "Plataforma web de distribución B2B con gestión de catálogo masivo y pedidos online.",
    tags: ["Plataforma B2B", "Catálogo Masivo", "Pedidos Online"]
  },
  {
    name: "AppMottus",
    domain: "appmottus.raevsi.cl",
    url: "https://appmottus.raevsi.cl",
    logo: "assets/clients/mottus.webp",
    width: 420,
    height: 108,
    category: "Plataforma SaaS",
    problem:
      "Seguimiento estructurado de atletas, planes y evolución física en la nube.",
    description:
      "Plataforma SaaS de entrenamiento y gestión deportiva con perfiles de atletas y rutinas personalizadas.",
    tags: ["SaaS Cloud", "Perfiles de Atletas", "Rutinas Personalizadas"]
  },
  {
    name: "StudioBJ",
    domain: "studiobj.cl",
    url: "https://studiobj.cl",
    logo: "assets/clients/studiobj.webp",
    width: 220,
    height: 220,
    category: "E-commerce Mobile-First",
    problem:
      "Conversión rápida desde móvil con control de stock y cierre por WhatsApp.",
    description:
      "E-commerce mobile-first con checkout integrado a WhatsApp y gestión de inventario.",
    tags: ["Mobile-First", "Checkout WhatsApp", "Inventario"]
  }
];

export const webConsultancyClients = [
  {
    name: "Método FR",
    domain: "metodofr.cl",
    url: "https://www.metodofr.cl/",
    logo: "assets/clients/metodofr.webp",
    width: 220,
    height: 220,
    rounded: true,
    category: "Web & Consultoría",
    description:
      "Desarrollo de sitio web corporativo y proyectos de consultoría informática."
  },
  {
    name: "Transturama",
    domain: "transturama.cl",
    url: "https://transturama.cl/",
    logo: "assets/clients/transturama.webp",
    width: 217,
    height: 220,
    category: "Web & Consultoría",
    description:
      "Desarrollo de página web corporativa y asesoría tecnológica."
  }
];

export const solutions = [
  {
    id: "software-saas",
    eyebrow: "01 · Ingeniería",
    title: "Software a Medida & Plataformas SaaS",
    description:
      "Sistemas empresariales y productos SaaS multi-tenant construidos desde cero sobre arquitectura cloud escalable y despliegues CI/CD, listos para crecer con tu negocio.",
    badges: ["React", "Python / FastAPI", "PostgreSQL", "Cloud & CI/CD"],
    iconPath:
      "M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"
  },
  {
    id: "ia-agentes",
    eyebrow: "02 · Inteligencia Artificial",
    title: "Inteligencia Artificial & Agentes",
    description:
      "Asistentes comerciales y agentes inteligentes conectados a tus catálogos, bases de conocimiento y WhatsApp para atender clientes y automatizar decisiones 24/7.",
    badges: ["LLMs / Gemini / OpenAI", "Agentes WhatsApp", "RAG & APIs"],
    iconPath:
      "M19 9l1.25-2.75L23 5l-2.75-1.25L19 1l-1.25 2.75L15 5l2.75 1.25L19 9zm-7.5.5L9 4 6.5 9.5 1 12l5.5 2.5L9 20l2.5-5.5L17 12l-5.5-2.5zM19 15l-1.25 2.75L15 19l2.75 1.25L19 23l1.25-2.75L23 19l-2.75-1.25L19 15z"
  },
  {
    id: "automatizacion-erp",
    eyebrow: "03 · Integración",
    title: "Automatización & Integraciones ERP",
    description:
      "Orquestación de flujos críticos e integración en tiempo real entre tu e-commerce, ERP, CRM y pasarelas de pago para eliminar tareas manuales repetitivas.",
    badges: ["Automatización", "REST APIs", "Defontana", "Webhooks"],
    iconPath:
      "M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46A7.93 7.93 0 0 0 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74A7.93 7.93 0 0 0 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z"
  }
];
