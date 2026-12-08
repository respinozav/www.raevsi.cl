import { useEffect, useRef, useState } from "react";

export function useAnimatedCounter(target = 40) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    let started = false;
    let timer = null;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || started) return;
          started = true;
          let current = 0;
          const increment = Math.max(1, Math.round(target / 40));

          timer = window.setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              window.clearInterval(timer);
              obs.disconnect();
              return;
            }
            setCount(current);
          }, 28);
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer !== null) window.clearInterval(timer);
    };
  }, [target]);

  return { count, ref };
}
