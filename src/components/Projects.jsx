import { moreClients, projects } from "../data/siteData";

export default function Projects() {
  return (
    <section className="section section-alt" id="proyectos">
      <div className="container">
        <div className="section-heading center fade-up">
          <p className="eyebrow">Casos en Producción</p>
          <h2>Proyectos y Clientes Destacados</h2>
          <p>
            Plataformas reales operando hoy en empresas y pymes, resolviendo
            cuellos de botella comerciales y operativos.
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
            </article>
          ))}
        </div>

        <div className="more-clients fade-up">
          <h3 className="more-clients-title">
            Más empresas que confían en nuestras soluciones
          </h3>
          <div className="more-clients-grid">
            {moreClients.map((client) => (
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
                  <strong>{client.name}</strong>
                  <span>{client.domain} ↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
