export type NamedColorOption = {
  key: string;
  name: string;
  hex: `#${string}`;
  emoji: string;
};

export const namedColorOptions: NamedColorOption[] = [
  { key: "green", name: "Green", hex: "#57F287", emoji: "🟩" },
  { key: "red", name: "Red", hex: "#ED4245", emoji: "🟥" },
  { key: "orange", name: "Orange", hex: "#FAA61A", emoji: "🟧" },
  { key: "blue", name: "Blue", hex: "#5865F2", emoji: "🟦" },
  { key: "purple", name: "Purple", hex: "#9B59B6", emoji: "🟪" },
  { key: "pink", name: "Pink", hex: "#EB459E", emoji: "🩷" },
  { key: "cyan", name: "Cyan", hex: "#3BA7D6", emoji: "🔹" }
];

export function getNamedColorOption(colorKey: string) {
  return namedColorOptions.find((option) => option.key === colorKey) ?? null;
}
