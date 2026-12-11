import { contactInfo } from "../data/siteData";

export default function ContactFooter() {
  return (
    <footer className="footer" id="contacto">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="brand-logo brand-logo-sm">
              <img
                src="logo-raev.webp"
                alt={contactInfo.company}
                width="60"
                height="60"
                loading="lazy"
              />
            </span>
            <div>
              <h3>{contactInfo.company}</h3>
              <p className="footer-tagline">
                Software a medida, plataformas SaaS, automatización e IA con
                atención directa 1:1.
              </p>
            </div>
          </div>

          <div className="footer-contact">
            <h4>Contacto Directo</h4>
            <ul className="footer-contact-list">
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z"
                    fill="currentColor"
                  />
                </svg>
                <span>{contactInfo.location}</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"
                    fill="currentColor"
                  />
                </svg>
                <a href={contactInfo.phoneHref}>{contactInfo.phoneDisplay}</a>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v.4L12 13 3 6.4V6Zm0 3.1V18a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9.1l-8.4 6a1 1 0 0 1-1.2 0L3 9.1Z"
                    fill="currentColor"
                  />
                </svg>
                <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
              </li>
            </ul>
          </div>

          <div className="footer-social">
            <h4>Canales</h4>
            <nav className="social-links" aria-label="Canales de contacto">
              <a
                href={contactInfo.whatsappHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    d="M20.5 3.5A11 11 0 0 0 3.3 16.7L2 22l5.4-1.3a11 11 0 1 0 13.1-17.2Zm-8.5 17a9.1 9.1 0 0 1-4.6-1.2l-.3-.2-3.2.8.9-3.1-.2-.3a9 9 0 1 1 7.4 4Zm5-6.7c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.3.2-.6.1a7.2 7.2 0 0 1-2.1-1.3 8 8 0 0 1-1.5-1.9c-.2-.3 0-.5.1-.7l.5-.6.2-.4c.1-.2 0-.4 0-.6l-.9-2.2c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.6.1-.9.4s-1.1 1.1-1.1 2.8 1.2 3.2 1.4 3.4 2.3 3.5 5.5 4.9c.8.3 1.4.5 1.9.7.8.2 1.5.2 2 .1.7-.1 1.8-.8 2-1.6.3-.8.3-1.4.2-1.6-.1-.1-.3-.2-.6-.4Z"
                    fill="currentColor"
                  />
                </svg>
                <span>WhatsApp</span>
              </a>
              <a href={`mailto:${contactInfo.email}`} aria-label="Correo">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v.4L12 13 3 6.4V6Zm0 3.1V18a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9.1l-8.4 6a1 1 0 0 1-1.2 0L3 9.1Z"
                    fill="currentColor"
                  />
                </svg>
                <span>Correo</span>
              </a>
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    d="M6.9 8.6H3.6V20h3.3V8.6Zm.2-3.5a1.9 1.9 0 1 0-3.8 0 1.9 1.9 0 0 0 3.8 0ZM20.4 13.7c0-3.2-1.7-5.3-4.7-5.3-2.2 0-3.2 1.2-3.7 2v-1.8H8.7V20H12v-6c0-1.6.3-3.2 2.3-3.2s2 1.8 2 3.3V20h3.3v-6.3Z"
                    fill="currentColor"
                  />
                </svg>
                <span>LinkedIn</span>
              </a>
              <a
                href={contactInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM17.3 6.7a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"
                    fill="currentColor"
                  />
                </svg>
                <span>Instagram</span>
              </a>
            </nav>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © 2026 {contactInfo.company} · {contactInfo.founder}
          </p>
          <p>{contactInfo.location}</p>
        </div>
      </div>
    </footer>
  );
}
