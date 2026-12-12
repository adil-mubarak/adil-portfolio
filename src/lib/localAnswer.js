import { ENTRIES, EMAIL } from "../data/profile";

const STOP = new Set("a an the is are was were be to of in on for and or with about what which who how does do did can could tell me his he him adil you your it this that any there their his her has have".split(" "));

const words = (s) => s.toLowerCase().replace(/[^a-z0-9+#. ]/g, " ").split(/\s+/).filter((w) => w && !STOP.has(w));

/** Offline fallback: picks the profile entries that best match the question. */
export function localAnswer(question) {
  const q = words(question);
  const general = /\b(who|what does|what do you|about (him|adil)|introduce|summary|overview)\b/i.test(question);
  if (general && q.length <= 1) return `${ENTRIES[0].text}\n\n${brief(ENTRIES.find((e) => e.id === "experience").text)}`;
  if (!q.length) return `Ask me about Adil's experience, projects, skills or availability, or email ${EMAIL}.`;

  const scored = ENTRIES.map((e) => {
    const kw = new Set(e.keywords);
    const body = new Set(words(e.text));
    let score = 0;
    q.forEach((w) => {
      if (kw.has(w)) score += 3;
      else if (body.has(w)) score += 1;
    });
    return { e, score };
  }).sort((a, b) => b.score - a.score);

  if (scored[0].score < 2) {
    return `I don't have that on Adil's site. You can email him at ${EMAIL}, or ask about his experience, projects, skills or availability.`;
  }
  const top = scored[0].e;
  const next = scored[1].score >= scored[0].score * 0.75 && scored[1].score >= 3 ? scored[1].e : null;
  return [brief(top.text), next && brief(next.text)].filter(Boolean).join("\n\n");
}

/** Keeps whole sentences up to roughly 480 characters so the chat stays readable. */
function brief(text, max = 480) {
  if (text.length <= max) return text;
  const sentences = text.match(/[^.]+\.(\s|$)/g) || [text];
  let out = "";
  for (const s of sentences) {
    if (out && (out + s).length > max) break;
    out += s;
  }
  return `${out.trim()} (More in the case studies below.)`;
}
