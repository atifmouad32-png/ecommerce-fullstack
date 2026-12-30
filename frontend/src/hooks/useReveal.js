import { useEffect, useRef } from "react";

// Adds the "is-visible" class to an element the first time it scrolls into
// view, driving the smooth .reveal entrance in styles.css.
// `delay` staggers items (e.g. cards in a grid).
export default function useReveal(delay = 0) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (delay) el.style.transitionDelay = `${delay}ms`;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
          // Clear the stagger delay once the entrance has played, so later
          // hover transitions on the same element are instant, not delayed.
          window.setTimeout(() => {
            el.style.transitionDelay = "";
          }, delay + 800);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -48px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  return ref;
}
