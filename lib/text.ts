/**
 * "Quality-Focused Execution" → "Quality-focused execution".
 * The old site's data uses title case; the new design sets headings in sentence case.
 * Only for headings without place names (it would lower "Mira-Bhayandar").
 */
export function sentenceCase(s: string) {
  return s.replace(/(?<=\S[\s-]+)([A-Z])(?=[a-z])/g, (c) => c.toLowerCase());
}
