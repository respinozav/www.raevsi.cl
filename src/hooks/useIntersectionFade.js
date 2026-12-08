import { useEffect } from "react";

const CARD_SELECTOR =
  ".service-card, .client-card, .stat-card, .timeline-step, .about-card, .faq-item";

function replaySection(section) {
  if (!section) return;
  section.classList.remove("in-view");
  void section.offsetWidth;
  window.requestAnimationFrame(() => {
    section.classList.add("in-view");
  });
}

export function useIntersectionFade() {
  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    let navigatingId = null;
    let navTimeout = null;

    // Solo observamos <section> (sin transform) para evitar cualquier pestañeo al animar los hijos
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (el.id === "inicio") {
            el.classList.add("in-view");
            return;
          }
          if (el.id === navigatingId) return;

          if (entry.isIntersecting) {
            if (!el.classList.contains("in-view")) {
              el.classList.add("in-view");
              window.dispatchEvent(
                new CustomEvent("raev:section-enter", { detail: { id: el.id } })
              );
            }
          } else {
            // Al salir completamente (arriba o abajo), se resetea para animar al subir y bajar
            el.classList.remove("in-view");
          }
        });
      },
      { threshold: 0.03 }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));

    const onNavigateSection = (event) => {
      const id = event.detail?.id;
      if (!id) return;
      const targetSection = document.getElementById(id);
      if (!targetSection) return;

      navigatingId = id;
      if (navTimeout) window.clearTimeout(navTimeout);
      navTimeout = window.setTimeout(() => {
        navigatingId = null;
      }, 1100);

      replaySection(targetSection);
      window.dispatchEvent(
        new CustomEvent("raev:section-enter", {
          detail: { id, fromMenu: true }
        })
      );
    };

    const onPointerMove = (event) => {
      const card = event.target.closest(CARD_SELECTOR);
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };

    const onPointerOver = (event) => {
      const card = event.target.closest(CARD_SELECTOR);
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const nx = ((rect.left + rect.width / 2) / window.innerWidth) * 2 - 1;
      const ny = -((rect.top + rect.height / 2) / window.innerHeight) * 2 + 1;
      window.dispatchEvent(
        new CustomEvent("raev:card-hover", { detail: { active: true, nx, ny } })
      );
    };

    const onPointerOut = (event) => {
      const card = event.target.closest(CARD_SELECTOR);
      if (!card) return;
      if (event.relatedTarget && card.contains(event.relatedTarget)) return;
      window.dispatchEvent(
        new CustomEvent("raev:card-hover", {
          detail: { active: false, nx: 0, ny: 0 }
        })
      );
    };

    window.addEventListener("raev:navigate-section", onNavigateSection);
    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("pointerout", onPointerOut, { passive: true });

    return () => {
      sectionObserver.disconnect();
      if (navTimeout) window.clearTimeout(navTimeout);
      window.removeEventListener("raev:navigate-section", onNavigateSection);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
    };
  }, []);
}
