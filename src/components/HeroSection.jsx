export default function HeroSection() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-bg-shape hero-bg-shape-a" />
      <div className="hero-bg-shape hero-bg-shape-b" />
      <div className="container hero-grid">
        <div className="hero-content fade-up">
          <p className="eyebrow">
            Ingeniería de Software, IA, Automatización y Productos Digitales
          </p>
          <h1>
            Desarrollo de Software, Inteligencia Artificial, Automatización de
            Procesos y Soluciones SaaS a Medida
          </h1>
          <p className="hero-subtitle">
            Impulsa el crecimiento de tu empresa con tecnología de alto impacto:
            automatización de procesos empresariales, desarrollo de software a
            medida, Inteligencia Artificial (IA), plataformas SaaS escalables y
            aplicaciones web y móviles.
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
  );
}
