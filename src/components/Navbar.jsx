import { useState } from "react";

const NAV_ITEMS = [
  { id: "inicio", label: "Inicio" },
  { id: "quienes-somos", label: "Quiénes somos" },
  { id: "proyectos", label: "Proyectos" },
  { id: "soluciones", label: "Soluciones" }
];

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
          aria-label="Ir al inicio de RAEV Soluciones Informáticas"
          onClick={closeMenu}
        >
          <span className="brand-logo">
            <img
              src="logo-raev.webp"
              alt="RAEV Soluciones Informáticas"
              width="64"
              height="64"
              loading="eager"
            />
          </span>
          <span className="brand-text">RAEV Soluciones</span>
        </a>

        <button
          className="menu-toggle"
          id="menuToggle"
          type="button"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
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
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => handleNavClick(item.id)}
            >
              {item.label}
            </a>
          ))}

          <a
            href="#contacto"
            className="nav-cta"
            onClick={() => handleNavClick("contacto")}
          >
            <span className="status-dot" aria-hidden="true" />
            Contactar
          </a>
        </nav>
      </div>
    </header>
  );
}
