import { solutions } from "../data/siteData";

export default function SolutionsTech() {
  return (
    <section className="section" id="soluciones">
      <div className="container">
        <div className="section-heading center fade-up">
          <p className="eyebrow">Soluciones &amp; Tecnología</p>
          <h2>Tres pilares para escalar tu operación</h2>
          <p>
            Combinamos ingeniería de software, Inteligencia Artificial y
            automatización sobre un stack probado en producción.
          </p>
        </div>

        <div className="solutions-grid">
          {solutions.map((pillar) => (
            <article className="solution-card fade-up" key={pillar.id}>
              <div className="solution-top">
                <div className="service-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path d={pillar.iconPath} fill="currentColor" />
                  </svg>
                </div>
                <span className="service-num">{pillar.eyebrow}</span>
              </div>

              <h3>{pillar.title}</h3>
              <p className="solution-desc">{pillar.description}</p>

              <ul className="solution-badges" aria-label={`Stack de ${pillar.title}`}>
                {pillar.badges.map((badge) => (
                  <li className="solution-badge" key={badge}>
                    {badge}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
