export default function ServicesSection({ services }) {
  return (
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
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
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
  );
}
