export default function ProcessSection({ workflow }) {
  return (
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
  );
}
