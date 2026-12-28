export { MARK } from "../logo";

/** Length of the flight in beats; one beat = 30% of the screen height of scrolling. */
export const END = 17.2;
export const BEAT_VH = 30;

/** `from`: beat where the chapter becomes current. `go`: beat the chapter button scrolls to. */
export const CHAPTERS = [
  { key: "aircraft", from: 0, go: 1.75 },
  { key: "engine", from: 3.9, go: 5 },
  { key: "rotables", from: 7.6, go: 9.2 },
  { key: "expendables", from: 11.2, go: 12.3 },
  { key: "center", from: 13.9, go: 17 },
] as const;

/** Captions: fade in from a to b, out from c to d. */
export const CAPTIONS = {
  hero: [0, 0, 0.45, 0.95],
  aircraft: [1.05, 1.5, 2.8, 3.2],
  engine: [4.15, 4.6, 6.4, 6.8],
  rotables: [8.4, 8.85, 10.3, 10.7],
  expendables: [11.6, 12, 13.4, 13.75],
  center: [14.8, 15.5, 19, 19],
} as const;
