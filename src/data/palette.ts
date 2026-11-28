// The 2001-era swatch book: muted olive/sage structure, loud accents for content.
export type Swatch = { bg: string; ink: string };

export const palette = {
  olive: { bg: '#85836b', ink: '#17170f' },
  shade: { bg: '#5d5c4b', ink: '#ecead6' },
  sage: { bg: '#8fa091', ink: '#151c17' },
  silver: { bg: '#c3c3c3', ink: '#1a1a1a' },
  white: { bg: '#f4f4ee', ink: '#1a1a1a' },
  purple: { bg: '#9a00ff', ink: '#ffffff' },
  yellow: { bg: '#ffff8c', ink: '#1c1c00' },
  green: { bg: '#52c060', ink: '#0d220f' },
  teal: { bg: '#21a493', ink: '#031d19' },
  salmon: { bg: '#c4806c', ink: '#24110b' },
  red: { bg: '#ff3a2b', ink: '#1d0200' },
  blue: { bg: '#3d51ad', ink: '#ffffff' },
  pink: { bg: '#c87dcc', ink: '#1d0a1f' },
  orange: { bg: '#ff5c1f', ink: '#1d0800' },
  khaki: { bg: '#c5c07d', ink: '#1e1c07' },
  lime: { bg: '#9fce2f', ink: '#122000' },
  moss: { bg: '#6d6c18', ink: '#f4f2cc' },
  sky: { bg: '#4f9de8', ink: '#03172a' },
} as const satisfies Record<string, Swatch>;

export type ColorName = keyof typeof palette;

export const sw = (c: string): Swatch => palette[c as ColorName] ?? palette.olive;

/** Inline CSS custom properties consumed by .tab, .sq, .cell etc. */
export const vars = (c: string) => `--c:${sw(c).bg};--i:${sw(c).ink}`;
