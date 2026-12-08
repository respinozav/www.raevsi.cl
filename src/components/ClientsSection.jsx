export default function ClientsSection({ clients }) {
  return (
    <section className="section section-alt" id="proyectos">
      <div className="container">
        <div className="section-heading center fade-up">
          <p className="eyebrow">Clientes Destacados</p>
          <h2>Nuestros clientes destacados</h2>
          <p>
            Empresas y marcas que confían en nuestras soluciones tecnológicas y
            digitales.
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
                  className={client.rounded ? "client-logo-rounded" : undefined}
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
  );
}
