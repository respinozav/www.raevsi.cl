export default function TechnologiesSection({ technologies }) {
  return (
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
  );
}
