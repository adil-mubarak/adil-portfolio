import { useCallback, useEffect, useRef, useState } from "react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Drives a step-based animation. `step` counts 0..total, holds on the finished
 * frame for `hold` ticks, then loops. It only runs while the element is on
 * screen, and reduced-motion users get the finished frame with no animation.
 */
export function useStage(total, interval = 1000, hold = 4) {
  const ref = useRef(null);
  const reduced = useRef(prefersReducedMotion());
  const [step, setStep] = useState(reduced.current ? total : 0);
  const [inView, setInView] = useState(false);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced.current || !("IntersectionObserver" in window)) {
      setStep(total);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.45 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [total]);

  useEffect(() => {
    if (reduced.current || !inView) return undefined;
    let current = 0;
    setStep(0);
    const id = window.setInterval(() => {
      current = current >= total + hold ? 0 : current + 1;
      setStep(Math.min(current, total));
    }, interval);
    return () => window.clearInterval(id);
  }, [inView, run, total, interval, hold]);

  const replay = useCallback(() => setRun((n) => n + 1), []);
  return { ref, step, replay };
}
