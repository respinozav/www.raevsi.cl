import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const handleNavClick = (sectionId) => {
    closeMenu();
    window.dispatchEvent(
      new CustomEvent("raev:navigate-section", { detail: { id: sectionId } })
    );
  };

  return (
    <header className="header" id="top">
      <div className="container nav-wrap">
        <a
          href="#inicio"
          className="brand"
          aria-label="Ir al inicio de RAEV Soluciones Informática"
        >
          <span className="brand-logo">
            <img
              src="logo-raev.webp"
              alt="RAEV Soluciones Informáticas"
              width="68"
              height="68"
              loading="eager"
            />
          </span>
        </a>

        <button
          className="menu-toggle"
          id="menuToggle"
          type="button"
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
          aria-controls="navMenu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          className={`nav${menuOpen ? " is-open" : ""}`}
          id="navMenu"
          aria-label="Navegación principal"
        >
          <a href="#quienes-somos" onClick={() => handleNavClick("quienes-somos")}>
            Quiénes somos
          </a>
          <a href="#servicios" onClick={() => handleNavClick("servicios")}>
            Servicios
          </a>
          <a href="#tecnologias" onClick={() => handleNavClick("tecnologias")}>
            Tecnologías
          </a>
          <a href="#proyectos" onClick={() => handleNavClick("proyectos")}>
            Proyectos
          </a>
          <a href="#proceso" onClick={() => handleNavClick("proceso")}>
            Proceso
          </a>
          <a href="#faq" onClick={() => handleNavClick("faq")}>
            Preguntas
          </a>
          <a
            href="https://wa.me/56984246656?text=Hola%20Roderick%2C%20quiero%20solicitar%20informaci%C3%B3n%20de%20servicios."
            target="_blank"
            rel="noopener noreferrer"
            className="nav-cta"
            onClick={closeMenu}
          >
            <span className="status-dot" aria-hidden="true" />
            WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
