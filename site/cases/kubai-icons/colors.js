// The default accent assigned to an individual icon in the upstream mixed palette.
const accents = ["#5393FF", "#8B5CF6", "#EC4899", "#F97316", "#22C55E"];

export function previewColor(name) {
  let hash = 0x811c9dc5;
  for (const letter of name) hash = Math.imul(hash ^ letter.charCodeAt(0), 0x01000193);
  return accents[(hash >>> 0) % accents.length];
}
