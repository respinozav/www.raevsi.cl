import { useEffect } from "react";

export function useIntersectionFade() {
  useEffect(() => {
    const animatedElements = document.querySelectorAll(".fade-up");
    if (!animatedElements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.16 }
    );

    animatedElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
