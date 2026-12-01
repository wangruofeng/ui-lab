export const weights = ["thin", "light", "regular", "bold", "fill", "duotone"];

export function iconAsset(name, weight = "regular") {
  const suffix = weight === "regular" ? "" : `-${weight}`;
  return `./cases/phosphor-icons/svg/${weight}/${name}${suffix}.svg`;
}
