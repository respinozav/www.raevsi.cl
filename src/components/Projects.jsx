import { projects, webConsultancyClients } from "../data/siteData";

export default function Projects() {
  return (
    <section className="section section-alt" id="proyectos">
      <div className="container">
        <div className="section-heading center fade-up">
          <p className="eyebrow">Casos en Producción</p>
          <h2>Proyectos y Clientes Destacados</h2>
          <p>
            Plataformas SaaS, automatizaciones industriales, e-commerce B2B y
            sitios web corporativos operando en empresas reales.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card fade-up" key={project.domain}>
              <div className="project-header">
                <div className="project-logo-box">
                  <img
                    src={project.logo}
                    alt={`Logo ${project.name}`}
                    width={project.width}
                    height={project.height}
                    loading="lazy"
                  />
                </div>
                <div className="project-title-group">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.name}</h3>
                  <span className="project-domain">{project.domain}</span>
                </div>
              </div>

              <div className="project-body">
                <p className="project-problem">
                  <strong>Desafío:</strong> {project.problem}
                </p>
                <p className="project-desc">{project.description}</p>
              </div>

              <div className="project-footer">
                <ul
                  className="project-tags"
                  aria-label={`Tecnologías en ${project.name}`}
                >
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>

                <div className="project-links">
                  {project.secondaryUrl ? (
                    <a
                      className="project-link project-link-muted"
                      href={project.secondaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.secondaryLabel} de ${project.name}`}
                    >
                      {project.secondaryLabel} ↗
                    </a>
                  ) : null}
                  <a
                    className="project-link"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visitar ${project.name} en ${project.domain}`}
                  >
                    Visitar sitio ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="more-clients fade-up">
          <h3 className="more-clients-title">Sitios Web &amp; Consultoría</h3>
          <div className="more-clients-grid">
            {webConsultancyClients.map((client) => (
              <a
                className="more-client-card"
                href={client.url}
                target="_blank"
                rel="noopener noreferrer"
                key={client.domain}
              >
                <div className="more-client-logo">
                  <img
                    className={client.rounded ? "client-logo-rounded" : undefined}
                    src={client.logo}
                    alt={`Logo ${client.name}`}
                    width={client.width}
                    height={client.height}
                    loading="lazy"
                  />
                </div>
                <div className="more-client-meta">
                  <span className="project-category">{client.category}</span>
                  <strong>{client.name}</strong>
                  <p className="more-client-desc">{client.description}</p>
                  <span className="more-client-url">{client.domain} ↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
