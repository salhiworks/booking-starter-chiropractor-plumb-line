/**
 * The three surfaces the owner's accent colour has to work on (src/lib/accent.ts measures it at run time):
 * the darkest PALE surface that carries small accent text (stone), the DARK surface that carries it (the black
 * section and the footer), and the two text colours a filled accent button may carry (the more readable one is used).
 */
export const PALETTE = {
  pale: '#d8d7d2',
  dark: '#111111',
  onAccent: ['#111111', '#ffffff'],
} as const;
