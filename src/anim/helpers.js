// Small timing helpers shared by every scene. All times are in milliseconds.
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Progress of t through [a, b], clamped to 0..1. */
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const easeOut = (p) => 1 - Math.pow(1 - p, 3);
export const easeInOut = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
export const lerp = (a, b, p) => a + (b - a) * p;
/** First `p` share of a string, for typing effects. */
export const typed = (s, p) => s.slice(0, Math.floor(s.length * clamp(p) + 1e-6));
/** Width of one monospace glyph at a given font size (DM Mono is about 0.6em). */
export const glyph = (size) => size * 0.6;
export const fmt = (n, digits = 1) => n.toFixed(digits);
/** Point along a polyline at progress p (0..1), plus the segment index. */
export function along(points, p) {
  const lens = [];
  let total = 0;
  for (let i = 1; i < points.length; i += 1) {
    const l = Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
    lens.push(l);
    total += l;
  }
  let d = clamp(p) * total;
  for (let i = 0; i < lens.length; i += 1) {
    if (d <= lens[i] || i === lens.length - 1) {
      const k = lens[i] === 0 ? 0 : d / lens[i];
      return [lerp(points[i][0], points[i + 1][0], k), lerp(points[i][1], points[i + 1][1], k), i];
    }
    d -= lens[i];
  }
  return [...points[points.length - 1], lens.length - 1];
}
