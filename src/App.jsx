import { useEffect, useRef, useState } from "react";
import Scene3D from "./components/Scene3D";
import {
  services,
  technologies,
  clients,
  workflow,
  faqs
} from "./data/siteData";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [projectCount, setProjectCount] = useState(0);
  const counterRef = useRef(null);

  useEffect(() => {
    const animatedElements = document.querySelectorAll(".fade-up");
    if (!animatedElements.length) return undefined;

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

    animatedElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const targetEl = counterRef.current;
    if (!targetEl) return undefined;

    let started = false;
    let timer = null;
    const target = 40;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || started) return;
          started = true;
          let current = 0;
          const increment = Math.max(1, Math.round(target / 40));

          timer = window.setInterval(() => {
            current += increment;
            if (current >= target) {
              setProjectCount(target);
              window.clearInterval(timer);
              obs.disconnect();
              return;
            }
            setProjectCount(current);
          }, 28);
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(targetEl);
    return () => {
      observer.disconnect();
      if (timer !== null) window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <Scene3D />
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-ambient" aria-hidden="true" />

      {/* Barra de navegación principal */}
      <header className="header" id="top">
        <div className="container nav-wrap">
          <a
            href="#inicio"
            className="brand"
            aria-label="Ir al inicio de RAEV Soluciones Informática"
          >
            <span className="brand-logo">
              <img
                src="logo-raev.webp"
                alt="RAEV Soluciones Informáticas"
                width="68"
                height="68"
                loading="eager"
              />
            </span>
          </a>

          <button
            className="menu-toggle"
            id="menuToggle"
            type="button"
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            aria-controls="navMenu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav
            className={`nav${menuOpen ? " is-open" : ""}`}
            id="navMenu"
            aria-label="Navegación principal"
          >
            <a href="#sobre-mi" onClick={closeMenu}>
              Sobre mí
            </a>
            <a href="#servicios" onClick={closeMenu}>
              Servicios
            </a>
            <a href="#tecnologias" onClick={closeMenu}>
              Tecnologías
            </a>
            <a href="#proyectos" onClick={closeMenu}>
              Proyectos
            </a>
            <a href="#proceso" onClick={closeMenu}>
              Proceso
            </a>
            <a href="#faq" onClick={closeMenu}>
              Preguntas
            </a>
            <a
              href="https://wa.me/56984246656?text=Hola%20Roderick%2C%20quiero%20solicitar%20informaci%C3%B3n%20de%20servicios."
              target="_blank"
              rel="noopener noreferrer"
              className="nav-cta"
              onClick={closeMenu}
            >
              <span className="status-dot" aria-hidden="true" />
              WhatsApp
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero principal con propuesta de valor */}
        <section className="hero" id="inicio">
          <div className="hero-bg-shape hero-bg-shape-a" />
          <div className="hero-bg-shape hero-bg-shape-b" />
          <div className="container hero-grid">
            <div className="hero-content fade-up">
              <p className="eyebrow">
                Ingeniería de Software, IA y Productos Digitales
              </p>
              <h1>
                Desarrollo de Software, Inteligencia Artificial y Soluciones
                SaaS a Medida
              </h1>
              <p className="hero-subtitle">
                Impulsa el crecimiento de tu empresa con tecnología de alto
                impacto: desarrollo de software a medida, soluciones avanzadas
                con Inteligencia Artificial (IA), arquitectura de plataformas SaaS
                escalables y aplicaciones web y móviles.
              </p>
              <div className="hero-actions">
                <a
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://wa.me/56984246656?text=Hola%20Roderick%2C%20quiero%20solicitar%20una%20cotizaci%C3%B3n%20de%20software."
                >
                  Solicitar Cotización
                </a>
                <a
                  className="btn btn-outline"
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://wa.me/56984246656?text=Hola%20Roderick%2C%20quiero%20solicitar%20una%20cotizaci%C3%B3n%20de%20software."
                >
                  Contactar por WhatsApp
                </a>
              </div>
              <ul className="hero-metrics" aria-label="Indicadores destacados">
                <li>
                  <strong>+40</strong>
                  <span>soluciones implementadas</span>
                </li>
                <li>
                  <strong>99%</strong>
                  <span>enfoque en continuidad operativa</span>
                </li>
                <li>
                  <strong>1:1</strong>
                  <span>atención directa con CEO &amp; Ingeniero</span>
                </li>
              </ul>
            </div>

            <div className="hero-stage" aria-hidden="true" />
          </div>
        </section>

        {/* Sección de presentación profesional y CEO */}
        <section className="section" id="sobre-mi">
          <div className="container two-col">
            <div className="section-heading fade-up">
              <p className="eyebrow">Sobre mí &amp; Liderazgo</p>
              <h2>Roderick Espinoza — CEO &amp; Fundador</h2>
              <p>
                Mi nombre es Roderick Espinoza, Ingeniero en Informática en
                Santiago de Chile, Fundador y CEO de RAEV Soluciones
                Informática.
              </p>
              <p>
                Cuento con amplia trayectoria desarrollando software a medida
                para empresas, integrando soluciones con Inteligencia Artificial
                (IA), arquitecturando plataformas SaaS (Software as a Service)
                multi-tenant y construyendo aplicaciones web y móviles de alto
                rendimiento.
              </p>
              <p>
                Mi misión es transformar necesidades operativas en software
                eficiente, seguro y de alto retorno de inversión, brindando a
                cada cliente trato directo 1:1 de ingeniería, código limpio y
                continuidad operativa garantizada.
              </p>
            </div>
            <div className="about-card fade-up">
              <h3>Liderazgo y visión técnica</h3>
              <p>
                Trato directo de CEO a cliente: sin intermediarios, con visión
                estratégica de negocio y rigor de ingeniería.
              </p>
              <ul>
                <li>Arquitectura escalable para Software, IA y SaaS</li>
                <li>Desarrollo de apps a medida con estándares modernos</li>
                <li>Atención 1:1 y acompañamiento técnico continuo</li>
                <li>Soluciones con foco en resultados comerciales reales</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Sección de servicios dinámicos */}
        <section className="section section-alt" id="servicios">
          <div className="container">
            <div className="section-heading center fade-up">
              <p className="eyebrow">Servicios</p>
              <h2>Soluciones especializadas para tu empresa</h2>
              <p>
                Servicios diseñados para resolver desafíos reales con enfoque
                estratégico y técnico.
              </p>
            </div>
            <div
              className="card-grid services-grid"
              id="servicesGrid"
              aria-live="polite"
            >
              {services.map((service, index) => (
                <article className="service-card fade-up" key={service.title}>
                  <div className="service-card-top">
                    <div className="service-icon">
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path d={service.iconPath} fill="currentColor" />
                      </svg>
                    </div>
                    <span className="service-num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Sección de stack tecnológico */}
        <section className="section" id="tecnologias">
          <div className="container">
            <div className="section-heading center fade-up">
              <p className="eyebrow">Tecnologías</p>
              <h2>Stack moderno y robusto</h2>
              <p>
                Herramientas y plataformas para construir sistemas confiables y
                escalables.
              </p>
            </div>
            <div className="tech-cloud fade-up" id="techCloud">
              {technologies.map((tech) => (
                <span className="tech-badge" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Sección de clientes destacados */}
        <section className="section section-alt" id="proyectos">
          <div className="container">
            <div className="section-heading center fade-up">
              <p className="eyebrow">Clientes Destacados</p>
              <h2>Nuestros clientes destacados</h2>
              <p>
                Empresas y marcas que confían en nuestras soluciones tecnológicas
                y digitales.
              </p>
            </div>

            <div className="clients-grid">
              {clients.map((client) => (
                <a
                  className="client-card fade-up"
                  href={client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={client.domain}
                >
                  <div className="client-logo-box">
                    <img
                      className={
                        client.rounded ? "client-logo-rounded" : undefined
                      }
                      src={client.logo}
                      alt={`Logo ${client.name}`}
                      width={client.width}
                      height={client.height}
                      loading="lazy"
                    />
                  </div>
                  <div className="client-meta">
                    <h3>{client.name}</h3>
                    <span>{client.domain} ↗</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Sección de diferenciadores y estadísticas */}
        <section className="section" id="por-que-raev">
          <div className="container">
            <div className="section-heading center fade-up">
              <p className="eyebrow">¿Por qué elegir RAEV?</p>
              <h2>Experiencia técnica con enfoque de negocio</h2>
            </div>

            <div className="stats-grid">
              <article className="stat-card fade-up">
                <h3>
                  <span className="counter" ref={counterRef}>
                    {projectCount}
                  </span>
                  +
                </h3>
                <p>Proyectos realizados</p>
              </article>
              <article className="stat-card fade-up">
                <h3>100%</h3>
                <p>Desarrollo personalizado</p>
              </article>
              <article className="stat-card fade-up">
                <h3>Directo</h3>
                <p>Atención con el ingeniero</p>
              </article>
              <article className="stat-card fade-up">
                <h3>Continuo</h3>
                <p>Soporte post entrega</p>
              </article>
              <article className="stat-card fade-up">
                <h3>Escalable</h3>
                <p>Arquitectura preparada para crecer</p>
              </article>
              <article className="stat-card fade-up">
                <h3>Limpio</h3>
                <p>Código mantenible y documentado</p>
              </article>
            </div>
          </div>
        </section>

        {/* Sección de proceso de trabajo en formato timeline */}
        <section className="section section-alt" id="proceso">
          <div className="container">
            <div className="section-heading center fade-up">
              <p className="eyebrow">Proceso de trabajo</p>
              <h2>Metodología clara de principio a fin</h2>
            </div>
            <div className="timeline" id="timeline">
              {workflow.map((step, index) => (
                <article className="timeline-step fade-up" key={step}>
                  <span className="num">{index + 1}</span>
                  <h3>{step}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Sección de Preguntas Frecuentes (SEO & Google Rich Snippets) */}
        <section className="section" id="faq">
          <div className="container">
            <div className="section-heading center fade-up">
              <p className="eyebrow">Preguntas Frecuentes</p>
              <h2>Respuestas clave sobre Software, IA y SaaS</h2>
              <p>
                Conoce cómo transformamos los requerimientos de tu empresa en
                tecnología eficiente, escalable y rentable.
              </p>
            </div>

            <div className="faq-accordion fade-up">
              {faqs.map((item) => (
                <details
                  className="faq-item"
                  open={Boolean(item.defaultOpen)}
                  key={item.question}
                >
                  <summary className="faq-question">
                    <span>{item.question}</span>
                    <span className="faq-icon" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Botones flotantes utilitarios */}
      <a
        href="https://wa.me/56984246656?text=Hola%20Roderick%2C%20quiero%20hablar%20sobre%20un%20proyecto."
        className="floating-whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            d="M20.5 3.5A11 11 0 0 0 3.3 16.7L2 22l5.4-1.3a11 11 0 1 0 13.1-17.2Zm-8.5 17a9.1 9.1 0 0 1-4.6-1.2l-.3-.2-3.2.8.9-3.1-.2-.3a9 9 0 1 1 7.4 4Zm5-6.7c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.3.2-.6.1a7.2 7.2 0 0 1-2.1-1.3 8 8 0 0 1-1.5-1.9c-.2-.3 0-.5.1-.7l.5-.6.2-.4c.1-.2 0-.4 0-.6l-.9-2.2c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.6.1-.9.4s-1.1 1.1-1.1 2.8 1.2 3.2 1.4 3.4 2.3 3.5 5.5 4.9c.8.3 1.4.5 1.9.7.8.2 1.5.2 2 .1.7-.1 1.8-.8 2-1.6.3-.8.3-1.4.2-1.6-.1-.1-.3-.2-.6-.4Z"
            fill="currentColor"
          />
        </svg>
        <span>WhatsApp</span>
      </a>

      <button
        className={`back-to-top${showBackToTop ? " show" : ""}`}
        id="backToTop"
        type="button"
        aria-label="Volver arriba"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>

      {/* Pie de página corporativo */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <span className="brand-logo brand-logo-sm">
                <img
                  src="logo-raev.webp"
                  alt="RAEV Soluciones Informáticas"
                  width="64"
                  height="64"
                  loading="lazy"
                />
              </span>
              <div>
                <h3>RAEV Soluciones Informática</h3>
                <p className="footer-tagline">
                  Ingeniería de Software, IA y Productos Digitales
                </p>
              </div>
            </div>

            <div className="footer-contact">
              <h4>Contacto</h4>
              <ul className="footer-contact-list">
                <li>
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path
                      d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z"
                      fill="currentColor"
                    />
                  </svg>
                  <span>La Tirana 2274, San Bernardo</span>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path
                      d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"
                      fill="currentColor"
                    />
                  </svg>
                  <a href="tel:+56957506638">+56 9 5750 6638</a>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path
                      d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v.4L12 13 3 6.4V6Zm0 3.1V18a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9.1l-8.4 6a1 1 0 0 1-1.2 0L3 9.1Z"
                      fill="currentColor"
                    />
                  </svg>
                  <a href="mailto:roderick.espinoza@gmail.com">
                    roderick.espinoza@gmail.com
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-social">
              <h4>Canales</h4>
              <nav className="social-links" aria-label="Redes sociales">
                <a
                  href="https://www.linkedin.com/in/roderick-e-v/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path
                      d="M6.9 8.6H3.6V20h3.3V8.6Zm.2-3.5a1.9 1.9 0 1 0-3.8 0 1.9 1.9 0 0 0 3.8 0ZM20.4 13.7c0-3.2-1.7-5.3-4.7-5.3-2.2 0-3.2 1.2-3.7 2v-1.8H8.7V20H12v-6c0-1.6.3-3.2 2.3-3.2s2 1.8 2 3.3V20h3.3v-6.3Z"
                      fill="currentColor"
                    />
                  </svg>
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://www.instagram.com/raev_soluciones_informatica/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path
                      d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM17.3 6.7a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"
                      fill="currentColor"
                    />
                  </svg>
                  <span>Instagram</span>
                </a>
                <a
                  href="https://wa.me/56957506638"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path
                      d="M20.5 3.5A11 11 0 0 0 3.3 16.7L2 22l5.4-1.3a11 11 0 1 0 13.1-17.2Zm-8.5 17a9.1 9.1 0 0 1-4.6-1.2l-.3-.2-3.2.8.9-3.1-.2-.3a9 9 0 1 1 7.4 4Zm5-6.7c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.3.2-.6.1a7.2 7.2 0 0 1-2.1-1.3 8 8 0 0 1-1.5-1.9c-.2-.3 0-.5.1-.7l.5-.6.2-.4c.1-.2 0-.4 0-.6l-.9-2.2c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.6.1-.9.4s-1.1 1.1-1.1 2.8 1.2 3.2 1.4 3.4 2.3 3.5 5.5 4.9c.8.3 1.4.5 1.9.7.8.2 1.5.2 2 .1.7-.1 1.8-.8 2-1.6.3-.8.3-1.4.2-1.6-.1-.1-.3-.2-.6-.4Z"
                      fill="currentColor"
                    />
                  </svg>
                  <span>WhatsApp</span>
                </a>
                <a href="mailto:roderick.espinoza@gmail.com" aria-label="Correo">
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path
                      d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v.4L12 13 3 6.4V6Zm0 3.1V18a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9.1l-8.4 6a1 1 0 0 1-1.2 0L3 9.1Z"
                      fill="currentColor"
                    />
                  </svg>
                  <span>Correo</span>
                </a>
              </nav>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2026 RAEV Soluciones Informática. Todos los derechos reservados.</p>
            <p>San Bernardo · Santiago, Chile</p>
          </div>
        </div>
      </footer>
    </>
  );
}
