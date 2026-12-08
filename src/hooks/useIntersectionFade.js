import { useEffect } from "react";

const CARD_SELECTOR =
  ".service-card, .client-card, .stat-card, .timeline-step, .about-card, .faq-item";

function replayNeuralEmergence(section) {
  if (!section) return;
  const targets = section.querySelectorAll(".fade-up");
  section.classList.remove("in-view");
  targets.forEach((el) => el.classList.remove("visible"));

  // Fuerza reflow para que la sección espere en el fondo 3D y emerja suavemente al llegar
  void section.offsetWidth;

  window.setTimeout(() => {
    section.classList.add("in-view");
    targets.forEach((el) => el.classList.add("visible"));
  }, 140);
}

export function useIntersectionFade() {
  useEffect(() => {
    const animatedElements = document.querySelectorAll(".fade-up");
    const sections = document.querySelectorAll("main section[id]");

    const fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            el.classList.add("visible");
          } else if (!el.closest("#inicio")) {
            el.classList.remove("visible");
          }
        });
      },
      { threshold: 0.08 }
    );

    animatedElements.forEach((el) => fadeObserver.observe(el));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            el.classList.add("in-view");
            window.dispatchEvent(
              new CustomEvent("raev:section-enter", { detail: { id: el.id } })
            );
          } else if (el.id !== "inicio") {
            el.classList.remove("in-view");
          }
        });
      },
      { threshold: 0.12 }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));

    // Al pinchar cualquier enlace del menú, resetea inmediatamente la sección al fondo 3D y la hace emerger
    const onNavigateSection = (event) => {
      const id = event.detail?.id;
      if (!id) return;
      const targetSection = document.getElementById(id);
      if (!targetSection) return;
      replayNeuralEmergence(targetSection);
      window.dispatchEvent(
        new CustomEvent("raev:section-enter", {
          detail: { id, fromMenu: true }
        })
      );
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
