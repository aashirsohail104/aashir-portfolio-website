export type IntroWord = { text: string; accent?: boolean };

/**
 * Opening statement. Word order, accent words and capitalisation are fixed by
 * the brief; the intro renders each word as its own span so the reveal can be
 * staggered without touching the markup between frames.
 */
export const introWords: IntroWord[] = [
  { text: "THE" },
  { text: "DEVELOPER", accent: true },
  { text: "WHO" },
  { text: "TURNS" },
  { text: "IDEAS", accent: true },
  { text: "INTO" },
  { text: "SOFTWARE", accent: true },
];

export const introHeadline = introWords.map((word) => word.text).join(" ");
