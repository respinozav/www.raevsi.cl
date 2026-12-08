import { useEffect } from "react";

const CARD_SELECTOR =
  ".service-card, .client-card, .stat-card, .timeline-step, .about-card, .faq-item";

function replayNeuralEmergence(section) {
  if (!section) return;
  const targets = section.querySelectorAll(".fade-up");
  section.classList.remove("in-view");
  targets.forEach((el) => el.classList.remove("visible"));

  // Fuerza reflow para reiniciar la transición de emergencia neuronal
  void section.offsetWidth;

  window.requestAnimationFrame(() => {
    section.classList.add("in-view");
    targets.forEach((el) => el.classList.add("visible"));
  });
}

export function useIntersectionFade() {
  useEffect(() => {
    const animatedElements = document.querySelectorAll(".fade-up");
    const sections = document.querySelectorAll("main section[id]");

    const fadeObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.14 }
    );

    animatedElements.forEach((el) => fadeObserver.observe(el));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          if (!el.classList.contains("in-view")) {
            el.classList.add("in-view");
          }
          window.dispatchEvent(
            new CustomEvent("raev:section-enter", { detail: { id: el.id } })
          );
        });
      },
      { threshold: 0.22 }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));

    // Al pinchar cualquier enlace del menú, reactiva la emergencia neuronal de esa sección
    const onNavigateSection = (event) => {
      const id = event.detail?.id;
      if (!id) return;
      const targetSection = document.getElementById(id);
      if (!targetSection) return;
      window.setTimeout(() => {
        replayNeuralEmergence(targetSection);
        window.dispatchEvent(
          new CustomEvent("raev:section-enter", {
            detail: { id, fromMenu: true }
          })
        );
      }, 220);
    };

    // Interacción elegante de las tarjetas con la red neuronal 3D
    const onPointerMove = (event) => {
      const card = event.target.closest(CARD_SELECTOR);
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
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
      fadeObserver.disconnect();
      sectionObserver.disconnect();
      window.removeEventListener("raev:navigate-section", onNavigateSection);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
    };
  }, []);
}
