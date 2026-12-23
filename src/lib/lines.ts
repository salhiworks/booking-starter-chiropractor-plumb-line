/**
 * The headline as three hanging lines. The owner writes one sentence; this finds the two best places to break it
 * and says how wide each line is (in ems, from Epilogue's own proportions), so the type can be as large as it fits.
 */
const NARROW = /[ilj.,'’!|:;]/;
const SLIM = /[ftr\-–()]/;
const WIDE = /[mwMW]/;

/** Close to Epilogue 600 at the headline's tracking; a little generous, so a line never touches the edge. */
export function widthInEms(line: string): number {
  let w = 0;
  for (const c of line) {
    if (c === ' ') w += 0.2;
    else if (NARROW.test(c)) w += 0.25;
    else if (SLIM.test(c)) w += 0.37;
    else if (WIDE.test(c)) w += 0.94;
    else if (/[A-Z0-9]/.test(c)) w += 0.64;
    else w += 0.545;
  }
  return Math.max(1, w);
}

export function hangingLines(sentence: string, count = 3): string[] {
  const words = sentence.trim().split(/\s+/);
  if (words.length <= count) return words;
  let best: string[] = [sentence];
  let score = Infinity;
  const walk = (start: number, lines: string[]) => {
    if (lines.length === count - 1) {
      const all = [...lines, words.slice(start).join(' ')];
      const widths = all.map(widthInEms);
      const widest = Math.max(...widths);
      // A line that ends on "a" or "the" hangs badly: it costs more than an uneven edge.
      const stranded = all.slice(0, -1).filter((l) => /(^|\s)[\p{L}]{1,3}$/u.test(l)).length;
      const s = widths.reduce((t, w) => t + (widest - w) ** 2, 0) + widest + stranded * 4;
      if (s < score) [score, best] = [s, all];
      return;
    }
    for (let end = start + 1; end <= words.length - (count - 1 - lines.length); end++) walk(end, [...lines, words.slice(start, end).join(' ')]);
  };
  walk(0, []);
  return best;
}
