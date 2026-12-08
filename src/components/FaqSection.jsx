export default function FaqSection({ faqs }) {
  return (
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
  );
}
