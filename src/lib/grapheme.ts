
export interface Counts {
  graphemes: number;
  codePoints: number;
  codeUnits: number;
  bytes: number;
}

export function getCounts(text: string): Counts {
  // Empty string fast path
  if (text.length === 0) {
    return { graphemes: 0, codePoints: 0, codeUnits: 0, bytes: 0 };
  }

  // 1. Grapheme clusters – Intl.Segmenter is the only correct way
  const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
  const graphemes = [...segmenter.segment(text)].length;

  // 2. Code points – spread operator = correct for all Unicode (including astral planes)
  const codePoints = [...text].length;

  // 3. UTF-16 code units – this is what JavaScript string.length returns
  const codeUnits = text.length;

  // 4. UTF-8 bytes – TextEncoder is always correct
  const bytes = new TextEncoder().encode(text).length;

  return {
    graphemes,
    codePoints,
    codeUnits,
    bytes,
  };
}