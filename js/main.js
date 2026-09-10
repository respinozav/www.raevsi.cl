"use strict";

/* =========================================================
   RAEV Soluciones Informática - Interacciones y render dinámico
========================================================= */

// Datos de servicios para renderizar tarjetas de forma mantenible.
const services = [
  {
    title: "Desarrollo de Software a Medida",
    description: "Sistemas empresariales diseñados desde cero para automatizar procesos y adaptarse fielmente a la lógica de tu empresa.",
    iconSvg: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" fill="currentColor"></path></svg>'
  },
  {
    title: "Inteligencia Artificial (IA) & Agentes",
    description: "Integración de modelos LLM (OpenAI, Gemini), agentes autónomos, procesamiento inteligente de datos y chatbots empresariales.",
    iconSvg: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19 9l1.25-2.75L23 5l-2.75-1.25L19 1l-1.25 2.75L15 5l2.75 1.25L19 9zm-7.5.5L9 4 6.5 9.5 1 12l5.5 2.5L9 20l2.5-5.5L17 12l-5.5-2.5zM19 15l-1.25 2.75L15 19l2.75 1.25L19 23l1.25-2.75L23 19l-2.75-1.25L19 15z" fill="currentColor"></path></svg>'
  },
  {
    title: "Desarrollo de Plataformas SaaS",
    description: "Creación de productos digitales en la nube con arquitectura multi-tenant, membresías recurrentes y pasarelas de pago globales.",
    iconSvg: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" fill="currentColor"></path></svg>'
  },
  {
    title: "Aplicaciones Web y Móviles a Medida",
    description: "Interfaces de usuario responsivas, rápidas y modernas construidas con tecnologías líderes para garantizar máxima conversión.",
    iconSvg: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 6h16v10H4V6zm16-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h6l-2 2v1h8v-1l-2-2h6c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2z" fill="currentColor"></path></svg>'
  },
  {
    title: "Automatización de Procesos",
    description: "Eliminación de tareas repetitivas mediante flujos automatizados que reducen costos operativos y errores humanos.",
    iconSvg: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46A7.93 7.93 0 0 0 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74A7.93 7.93 0 0 0 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z" fill="currentColor"></path></svg>'
  },
  {
    title: "Integración de Sistemas & APIs REST",
    description: "Conexión segura entre ERPs, CRMs, plataformas contables y pasarelas de pago (Stripe, Flow, Transbank).",
    iconSvg: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" fill="currentColor"></path></svg>'
  },
  {
    title: "Consultoría Informática & Cloud",
    description: "Diagnóstico técnico especializado, diseño de arquitecturas escalables y hoja de ruta tecnológica para empresas.",
    iconSvg: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 18c1.1 0 1.99-.9 1.99-2L22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z" fill="currentColor"></path></svg>'
  },
  {
    title: "Bases de Datos SQL Server & PostgreSQL",
    description: "Diseño, modelamiento y optimización de bases de datos relacionales críticas con enfoque en alto rendimiento y seguridad.",
    iconSvg: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3C7.58 3 4 4.79 4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7c0-2.21-3.58-4-8-4zm0 2c3.87 0 6 1.5 6 2s-2.13 2-6 2-6-1.5-6-2 2.13-2 6-2zm0 14c-3.87 0-6-1.5-6-2v-2.23c1.61.78 3.72 1.23 6 1.23s4.39-.45 6-1.23V17c0 .5-2.13 2-6 2zm0-5c-3.87 0-6-1.5-6-2v-2.23c1.61.78 3.72 1.23 6 1.23s4.39-.45 6-1.23V12c0 .5-2.13 2-6 2z" fill="currentColor"></path></svg>'
  },
  {
    title: "Desarrollo Backend de Alto Rendimiento",
    description: "Lógica de negocio robusta, APIs y microservicios construidos con Python, FastAPI, Node.js y arquitecturas modernas.",
    iconSvg: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l7.59-7.59L21 8l-9 9z" fill="currentColor"></path></svg>'
  },
  {
    title: "Migración y Modernización de Sistemas",
    description: "Transición estructurada de sistemas legados hacia plataformas web modernas, mejorando disponibilidad y reduciendo costos de mantención.",
    iconSvg: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16 17.01V10h-2v7.01h-3L15 21l4-3.99h-3zM9 3L5 6.99h3V14h2V6.99h3L9 3z" fill="currentColor"></path></svg>'
  },
  {
    title: "Infraestructura, Servidores & DevOps",
    description: "Configuración y hardening de servidores Windows y Linux, despliegue con Docker, CI/CD y monitoreo 24/7.",
    iconSvg: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 1h16c1.1 0 2 .9 2 2v4c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V3c0-1.1.9-2 2-2zm0 8h16c1.1 0 2 .9 2 2v4c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2zm0 8h16c1.1 0 2 .9 2 2v4c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2z" fill="currentColor"></path></svg>'
  },
  {
    title: "Optimización de Seguridad y Rendimiento",
    description: "Auditorías de velocidad, tiempos de carga (Core Web Vitals), optimización SEO on-page y mejores prácticas de ciberseguridad.",
    iconSvg: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" fill="currentColor"></path></svg>'
  }
];

// Stack tecnológico solicitado y optimizado para SEO técnico.
const technologies = [
  "Inteligencia Artificial (IA)", "OpenAI & Gemini APIs", "Python", "FastAPI",
  "React / Next.js", "TypeScript", "JavaScript", "Node.js",
  "SaaS Multi-tenant", "PostgreSQL", "SQL Server", "Docker", "Git",
  "APIs REST", "Pasarelas de Pago (Stripe/Transbank)", "Cloud (AWS / GCP)", "Windows Server", "IIS"
];

// Pasos del proceso de trabajo en línea de tiempo.
const workflow = [
  "Reunión", "Análisis", "Diseño", "Desarrollo", "Pruebas", "Entrega", "Soporte"
];

// Utilidad para construir elementos HTML de forma segura.
function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text) {
    element.textContent = text;
  }

  return element;
}

// Renderiza la grilla de servicios.
function renderServices() {
  const grid = document.getElementById("servicesGrid");

  if (!grid) return;

  const defaultIcon =
    '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11 2h2l.4 2.1c.5.1 1 .3 1.4.6l1.9-1 1.4 1.4-1 1.9c.3.4.5.9.6 1.4L22 9v2l-2.1.4c-.1.5-.3 1-.6 1.4l1 1.9-1.4 1.4-1.9-1c-.4.3-.9.5-1.4.6L13 22h-2l-.4-2.1c-.5-.1-1-.3-1.4-.6l-1.9 1-1.4-1.4 1-1.9c-.3-.4-.5-.9-.6-1.4L2 11V9l2.1-.4c.1-.5.3-1 .6-1.4l-1-1.9L5.1 3.9l1.9 1c.4-.3.9-.5 1.4-.6L11 2Zm1 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" fill="currentColor"></path></svg>';

  services.forEach((service) => {
    const card = createElement("article", "service-card fade-up");
    const icon = createElement("div", "service-icon");
    const title = createElement("h3", "", service.title);
    const description = createElement("p", "", service.description);

    icon.innerHTML = service.iconSvg || defaultIcon;

    card.append(icon, title, description);
    grid.appendChild(card);
  });
}

// Renderiza badges de tecnologías.
function renderTechnologies() {
  const cloud = document.getElementById("techCloud");

  if (!cloud) return;

  technologies.forEach((tech) => {
    const badge = createElement("span", "tech-badge", tech);
    cloud.appendChild(badge);
  });
}

// Renderiza la línea de tiempo del proceso.
function renderTimeline() {
  const timeline = document.getElementById("timeline");

  if (!timeline) return;

  workflow.forEach((step, index) => {
    const card = createElement("article", "timeline-step fade-up");
    const number = createElement("span", "num", String(index + 1));
    const label = createElement("h3", "", step);

    card.append(number, label);
    timeline.appendChild(card);
  });
}

// Controla la apertura/cierre del menú hamburguesa.
function setupMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navMenu");

  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Aplica animaciones de entrada tipo fade-up con Intersection Observer.
function setupScrollAnimations() {
  const animatedElements = document.querySelectorAll(".fade-up");

  if (!animatedElements.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.16 }
  );

  animatedElements.forEach((element) => observer.observe(element));
}

// Anima el contador de proyectos cuando entra en viewport.
function setupCounter() {
  const counter = document.querySelector(".counter");

  if (!counter) return;

  const target = Number(counter.getAttribute("data-target")) || 0;
  let started = false;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || started) return;

        started = true;
        let current = 0;
        const increment = Math.max(1, Math.round(target / 40));

        const timer = window.setInterval(() => {
          current += increment;

          if (current >= target) {
            counter.textContent = String(target);
            window.clearInterval(timer);
            obs.disconnect();
            return;
          }

          counter.textContent = String(current);
        }, 28);
      });
    },
    { threshold: 0.5 }
  );

  observer.observe(counter);
}

// Gestiona botón "volver arriba" según scroll.
function setupBackToTop() {
  const button = document.getElementById("backToTop");

  if (!button) return;

  const onScroll = () => {
    const shouldShow = window.scrollY > 420;
    button.classList.toggle("show", shouldShow);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Inicializa toda la lógica de la página.
function init() {
  renderServices();
  renderTechnologies();
  renderTimeline();
  setupMobileMenu();
  setupScrollAnimations();
  setupCounter();
  setupBackToTop();
}

document.addEventListener("DOMContentLoaded", init);
