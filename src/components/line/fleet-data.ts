/* Published manufacturer figures, rounded to 0.1 m. For helicopters `span` is the main-rotor diameter. Same numbers as fleet.js. */
export const ASPECT = 1100 / 440;
const SRC = {
  commercial: { gap: 9, bar: 20, types: [["A380-800", 79.8], ["787-9", 60.1], ["737-800", 35.8]] },
  rotary: { gap: 1.9, bar: 5, types: [["AW189", 14.6], ["AW139", 13.8], ["H145", 11]] },
  business: { gap: 3.6, bar: 10, types: [["Global 7500", 31.7], ["Falcon 7X", 26.2], ["Phenom 300", 16.2]] },
} as const;
type Out = { wide: number; bar: number; types: { name: string; span: number; x: number }[] };
export const SPANS = Object.fromEntries(Object.entries(SRC).map(([key, { gap, bar, types }]) => {
  const sum = types.reduce((a, [, s]) => a + s, 0) + gap * (types.length - 1); let x = -sum / 2;
  return [key, { wide: sum * 1.05, bar, types: types.map(([name, span]) => { const c = x + span / 2; x += span + gap; return { name, span, x: c }; }) }];
})) as Record<keyof typeof SRC, Out>;
