import { contactInfo } from "../data/siteData";

export default function Hero() {
  const handleProjectsClick = () => {
    window.dispatchEvent(
      new CustomEvent("raev:navigate-section", { detail: { id: "proyectos" } })
    );
  };

  return (
    <section className="hero" id="inicio">
      <div className="hero-bg-shape hero-bg-shape-a" aria-hidden="true" />
      <div className="hero-bg-shape hero-bg-shape-b" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-content fade-up">
          <p className="eyebrow">Santiago, Chile · Software, SaaS &amp; IA</p>
          <h1>
            Desarrollo de Software a Medida, Plataformas SaaS e Inteligencia
            Artificial en Santiago, Chile
          </h1>
          <p className="hero-subtitle">
            Creamos sistemas empresariales, automatización de procesos e
            integración de Inteligencia Artificial orientados a resultados reales
            y trato directo 1:1 para empresas y pymes.
          </p>

          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href={contactInfo.whatsappHeroUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Cotizar por WhatsApp
            </a>
            <a
              className="btn btn-outline"
              href="#proyectos"
              onClick={handleProjectsClick}
            >
              Ver Proyectos
            </a>
          </div>

          <ul className="hero-metrics" aria-label="Propuesta de valor">
            <li>
              <strong>1:1</strong>
              <span>Trato directo con el ingeniero</span>
            </li>
            <li>
              <strong>Cloud &amp; CI/CD</strong>
              <span>Arquitectura escalable y despliegues continuos</span>
            </li>
            <li>
              <strong>Automatización e IA</strong>
              <span>Soluciones inteligentes en producción</span>
            </li>
          </ul>
        </div>

        <div className="hero-stage" aria-hidden="true" />
      </div>
    </section>
  );
}
