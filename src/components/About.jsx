import { contactInfo } from "../data/siteData";

const ABOUT_HIGHLIGHTS = [
  "Trato directo 1:1 con el ingeniero, sin intermediarios comerciales",
  "Ingeniería de software escalable y código limpio listo para crecer",
  "Arquitectura cloud escalable y despliegues CI/CD para alta disponibilidad",
  "Foco práctico en retorno de inversión para empresas y pymes"
];

export default function About() {
  return (
    <section className="section" id="quienes-somos">
      <div className="container two-col">
        <div className="section-heading fade-up">
          <p className="eyebrow">Quiénes somos</p>
          <h2>Ingeniería directa con foco en resultados de negocio</h2>
          <p>
            <strong>RAEV Soluciones Informáticas</strong> es liderada por{" "}
            <strong>{contactInfo.founder}</strong>, Ingeniero Informático y
            fundador, desarrollando software empresarial desde{" "}
            {contactInfo.location} para empresas y pymes que necesitan soluciones
            robustas y a medida.
          </p>
          <p>
            Trabajas directamente con quien diseña, programa y despliega tu
            plataforma: sin capas intermedias, con comunicación transparente,
            arquitectura cloud escalable, despliegues CI/CD e integraciones
            reales con tus sistemas actuales.
          </p>
        </div>

        <aside className="about-card fade-up" aria-label="Liderazgo técnico">
          <div className="about-leader">
            <span className="about-badge">Liderazgo Técnico</span>
            <h3>{contactInfo.founder}</h3>
            <p className="about-role">{contactInfo.founderTitle}</p>
          </div>
          <ul>
            {ABOUT_HIGHLIGHTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
