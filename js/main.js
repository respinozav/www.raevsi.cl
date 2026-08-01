"use strict";

/* =========================================================
   RAEV Soluciones Informática - Interacciones y render dinámico
========================================================= */

// Datos de servicios para renderizar tarjetas de forma mantenible.
const services = [
  { title: "Desarrollo Web Corporativo", description: "Sitios y plataformas empresariales orientadas a conversión y confianza." },
  { title: "Desarrollo de Software a Medida", description: "Aplicaciones ajustadas a procesos internos y objetivos de negocio." },
  { title: "Automatización de Procesos", description: "Reducción de tareas manuales mediante flujos automatizados." },
  { title: "Consultoría Informática", description: "Diagnóstico técnico y hoja de ruta para evolución digital." },
  { title: "Integración de Sistemas", description: "Conexión segura entre plataformas para centralizar información." },
  { title: "APIs REST", description: "Diseño e implementación de APIs robustas y documentadas." },
  { title: "Desarrollo Backend", description: "Lógica de negocio escalable y servicios de alto rendimiento." },
  { title: "Desarrollo Frontend", description: "Interfaces rápidas, modernas y enfocadas en experiencia de usuario." },
  { title: "Bases de Datos SQL Server y PostgreSQL", description: "Modelamiento, optimización y administración de datos críticos." },
  { title: "Migración de Sistemas", description: "Transición controlada de plataformas legadas a entornos modernos." },
  { title: "Hosting e Infraestructura", description: "Arquitectura de despliegue estable para aplicaciones empresariales." },
  { title: "Administración de Servidores Windows", description: "Gestión de servidores con foco en continuidad operativa." },
  { title: "Configuración IIS", description: "Implementación y hardening de aplicaciones en entornos IIS." },
  { title: "Servicios en la nube", description: "Adopción de cloud para escalar recursos y optimizar costos." },
  { title: "Optimización de aplicaciones", description: "Mejoras de rendimiento, seguridad y mantenibilidad del software." }
];

// Stack tecnológico solicitado.
const technologies = [
  "HTML5", "CSS3", "JavaScript", "React", "Python", "FastAPI", "Node.js", "ASP Classic",
  "SQL Server", "PostgreSQL", "Git", "Docker", "Windows Server", "IIS", "REST API"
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

  services.forEach((service, index) => {
    const card = createElement("article", "service-card fade-up");
    const icon = createElement("div", "service-icon");
    const title = createElement("h3", "", service.title);
    const description = createElement("p", "", service.description);

    icon.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11 2h2l.4 2.1c.5.1 1 .3 1.4.6l1.9-1 1.4 1.4-1 1.9c.3.4.5.9.6 1.4L22 9v2l-2.1.4c-.1.5-.3 1-.6 1.4l1 1.9-1.4 1.4-1.9-1c-.4.3-.9.5-1.4.6L13 22h-2l-.4-2.1c-.5-.1-1-.3-1.4-.6l-1.9 1-1.4-1.4 1-1.9c-.3-.4-.5-.9-.6-1.4L2 11V9l2.1-.4c.1-.5.3-1 .6-1.4l-1-1.9L5.1 3.9l1.9 1c.4-.3.9-.5 1.4-.6L11 2Zm1 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" fill="currentColor"></path></svg>';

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
