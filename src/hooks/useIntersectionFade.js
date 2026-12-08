import { useEffect } from "react";

const CARD_SELECTOR =
  ".service-card, .client-card, .stat-card, .timeline-step, .about-card, .faq-item";

function replayNeuralEmergence(section) {
  if (!section) return;
  const targets = section.querySelectorAll(".fade-up");
  section.classList.remove("in-view");
  targets.forEach((el) => el.classList.remove("visible"));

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
    let navigatingId = null;
    let navTimeout = null;

    // Observa entrada y salida con margen amplio para evitar parpadeos en el borde del viewport
    const fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          const sec = el.closest("section[id]");
          if (sec && sec.id === navigatingId) return;

          if (entry.isIntersecting) {
            el.classList.add("visible");
          } else if (
            !el.closest("#inicio") &&
            entry.boundingClientRect.top > window.innerHeight
          ) {
            // Solo resetea cuando queda debajo del viewport (evita pestañeos al cargar/scrollear)
            el.classList.remove("visible");
          }
        });
      },
      { threshold: 0.05, rootMargin: "40px 0px 40px 0px" }
    );

    animatedElements.forEach((el) => fadeObserver.observe(el));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (el.id === navigatingId) return;

          if (entry.isIntersecting) {
            if (!el.classList.contains("in-view")) {
              el.classList.add("in-view");
              window.dispatchEvent(
                new CustomEvent("raev:section-enter", { detail: { id: el.id } })
              );
            }
          } else if (
            el.id !== "inicio" &&
            entry.boundingClientRect.top > window.innerHeight
          ) {
            el.classList.remove("in-view");
          }
        });
      },
      { threshold: 0.08, rootMargin: "40px 0px 40px 0px" }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));

    // Al pinchar cualquier enlace del menú, evita colisión con los observers y ejecuta una sola emergencia limpia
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

      replayNeuralEmergence(targetSection);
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
      fadeObserver.disconnect();
      sectionObserver.disconnect();
      if (navTimeout) window.clearTimeout(navTimeout);
      window.removeEventListener("raev:navigate-section", onNavigateSection);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
    };
  }, []);
}
