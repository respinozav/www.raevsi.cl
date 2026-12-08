import { useAnimatedCounter } from "../hooks/useAnimatedCounter";

export default function WhyRaevSection() {
  const { count, ref } = useAnimatedCounter(40);

  return (
    <section className="section" id="por-que-raev">
      <div className="container">
        <div className="section-heading center fade-up">
          <p className="eyebrow">¿Por qué elegir RAEV?</p>
          <h2>Experiencia técnica con enfoque de negocio</h2>
        </div>

        <div className="stats-grid">
          <article className="stat-card fade-up">
            <h3>
              <span className="counter" ref={ref}>
                {count}
              </span>
              +
            </h3>
            <p>Proyectos realizados</p>
          </article>
          <article className="stat-card fade-up">
            <h3>100%</h3>
            <p>Desarrollo personalizado</p>
          </article>
          <article className="stat-card fade-up">
            <h3>Directo</h3>
            <p>Atención con el ingeniero</p>
          </article>
          <article className="stat-card fade-up">
            <h3>Continuo</h3>
            <p>Soporte post entrega</p>
          </article>
          <article className="stat-card fade-up">
            <h3>Escalable</h3>
            <p>Arquitectura preparada para crecer</p>
          </article>
          <article className="stat-card fade-up">
            <h3>Limpio</h3>
            <p>Código mantenible y documentado</p>
          </article>
        </div>
      </div>
    </section>
  );
}
