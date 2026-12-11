import { useEffect } from "react";

const CARD_SELECTOR = ".project-card, .more-client-card, .solution-card, .about-card";

export function useIntersectionFade() {
  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    let navigatingId = null;
    let navTimeout = null;

    // Marca inmediatamente las secciones visibles al cargar (ej. enlaces con #hash)
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (sec.id === "inicio" || rect.top < window.innerHeight * 0.92) {
        sec.classList.add("in-view");
      }
    });

    const enterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (el.id === "inicio") {
            el.classList.add("in-view");
            return;
          }
          if (!entry.isIntersecting || el.id === navigatingId) return;

          if (!el.classList.contains("in-view")) {
            el.classList.add("in-view");
            window.dispatchEvent(
              new CustomEvent("raev:section-enter", { detail: { id: el.id } })
            );
          }
        });
      },
      { threshold: 0.04, rootMargin: "-4% 0px -4% 0px" }
    );

    const exitObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (el.id === "inicio" || el.id === navigatingId) return;
          if (!entry.isIntersecting) {
            el.classList.remove("in-view");
          }
        });
      },
      { threshold: 0, rootMargin: "140px 0px 140px 0px" }
    );

    sections.forEach((sec) => {
      enterObserver.observe(sec);
      exitObserver.observe(sec);
    });

    const onNavigateSection = (event) => {
      const id = event.detail?.id;
      if (!id) return;
      const targetSection = document.getElementById(id);
      if (!targetSection) return;

      navigatingId = id;
      if (navTimeout) window.clearTimeout(navTimeout);
      navTimeout = window.setTimeout(() => {
        navigatingId = null;
      }, 1000);

      if (!targetSection.classList.contains("in-view")) {
        targetSection.classList.add("in-view");
      }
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
      enterObserver.disconnect();
      exitObserver.disconnect();
      if (navTimeout) window.clearTimeout(navTimeout);
      window.removeEventListener("raev:navigate-section", onNavigateSection);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
    };
  }, []);
}
