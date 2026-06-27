import { useEffect, useRef, useState } from "react";

/* Reveals an element once it scrolls into view. Returns [ref, visible]. */
export function useReveal(options = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // respect reduced motion: show immediately
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px", ...options }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return [ref, visible];
}

/* Counts up to a numeric target when `start` becomes true.
   Parses things like "+312%", "1.2K+", "47 → 410", "6 yrs". */
export function useCountUp(value, start, duration = 1400) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!start) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }

    // extract the LAST number in the string (handles "47 → 410")
    const match = String(value).match(/[\d.]+(?=[^\d]*$)/);
    if (!match) { setDisplay(value); return; }

    const numStr = match[0];
    const target = parseFloat(numStr);
    const decimals = (numStr.split(".")[1] || "").length;
    const prefix = value.slice(0, match.index);
    const suffix = value.slice(match.index + numStr.length);

    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      const cur = (target * eased).toFixed(decimals);
      setDisplay(`${prefix}${cur}${suffix}`);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, value, duration]);

  return display;
}
