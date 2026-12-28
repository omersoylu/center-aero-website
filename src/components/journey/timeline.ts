export { MARK } from "../logo";

/** Length of the flight in beats; one beat = 62% of the screen height of scrolling. */
export const END = 18.7;
export const BEAT_VH = 62;

/** `from`: beat where the chapter becomes current. `go`: beat the chapter button scrolls to. */
export const CHAPTERS = [
  { key: "aircraft", from: 0, go: 1.75 },
  { key: "engine", from: 3.9, go: 5 },
  { key: "rotables", from: 7.6, go: 9.2 },
  { key: "expendables", from: 11.2, go: 12.3 },
  { key: "chemicals", from: 13.8, go: 14.8 },
  { key: "center", from: 15.4, go: 18.5 },
] as const;

/** Captions: fade in from a to b, out from c to d. */
export const CAPTIONS = {
  hero: [0, 0, 0.45, 0.95],
  aircraft: [1.05, 1.5, 2.8, 3.2],
  engine: [4.15, 4.6, 6.4, 6.8],
  rotables: [8.4, 8.85, 10.3, 10.7],
  expendables: [11.6, 12, 13.4, 13.75],
  chemicals: [14, 14.4, 15.1, 15.4],
  center: [16.3, 17, 19, 19],
} as const;
