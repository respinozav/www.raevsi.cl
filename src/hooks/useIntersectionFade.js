import { useEffect } from "react";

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

    return () => {
      fadeObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);
}
