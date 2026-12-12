import { useCallback, useEffect, useRef, useState } from "react";

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Optional `?t=6500` in the URL freezes every scene at that moment (handy for review). */
const frozenAt = () => {
  if (typeof window === "undefined") return null;
  const raw = new URLSearchParams(window.location.search).get("t");
  return raw !== null && !Number.isNaN(Number(raw)) ? Number(raw) : null;
};

/**
 * A looping, seekable clock for one scene. Runs only while the scene is on screen.
 * Reduced-motion users get the finished frame and can still scrub by hand.
 */
export function useTimeline(duration, hold = 3200) {
  const ref = useRef(null);
  const reduced = useRef(reducedMotion());
  const frozen = useRef(frozenAt());
  const clock = useRef(frozen.current ?? (reduced.current ? duration : 0));
  const [t, setT] = useState(clock.current);
  const [inView, setInView] = useState(false);
  const [playing, setPlaying] = useState(!reduced.current && frozen.current === null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Each time the scene scrolls into view it starts again from the first step,
        // so a visitor always sees it from the beginning. Frozen (?t=) and
        // reduced-motion views keep their frame.
        if (entry.isIntersecting && frozen.current === null && !reduced.current) {
          clock.current = 0;
          setT(0);
        }
        setInView(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView) return undefined;
    let last = performance.now();
    let raf = 0;
    const tick = (now) => {
      const dt = Math.min(now - last, 64);
      last = now;
      let next = clock.current + dt;
      if (next > duration + hold) next = 0;
      clock.current = next;
      setT(next);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, inView, duration, hold]);

  const seek = useCallback((ms) => {
    clock.current = ms;
    setT(ms);
  }, []);
  const replay = useCallback(() => {
    seek(0);
    if (!reduced.current) setPlaying(true);
  }, [seek]);
  const toggle = useCallback(() => setPlaying((p) => !p), []);

  return { ref, t: Math.min(t, duration), playing, toggle, replay, seek, canPlay: !reduced.current };
}
