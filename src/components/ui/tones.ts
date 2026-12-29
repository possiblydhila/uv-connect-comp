export type Tone = "green" | "blue" | "amber" | "pink" | "red" | "gray";

/** Pastel surface + readable foreground pairs used across cards, tags and tiles. */
export const toneClasses: Record<Tone, { bg: string; fg: string }> = {
  green: { bg: "bg-uv-green-100", fg: "text-uv-green-700" },
  blue: { bg: "bg-uv-blue-bg", fg: "text-uv-blue-fg" },
  amber: { bg: "bg-uv-amber-bg", fg: "text-uv-amber-fg" },
  pink: { bg: "bg-uv-pink-bg", fg: "text-uv-pink-fg" },
  red: { bg: "bg-uv-red-bg", fg: "text-uv-red-fg" },
  gray: { bg: "bg-uv-gray-100", fg: "text-uv-text-body" },
};
