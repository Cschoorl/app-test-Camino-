/**
 * Design tokens.
 *
 * Placeholder values — these get replaced with the real variables pulled from
 * the Figma file (colors, type ramp, spacing) once it is connected.
 */
export const colors = {
  background: '#FFFFFF',
  surface: '#F5F5F7',
  border: '#E3E3E8',
  text: '#111114',
  textMuted: '#6B6B76',
  primary: '#2F6BFF',
  primaryText: '#FFFFFF',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 20,
  pill: 999,
} as const;

export const type = {
  title: { fontSize: 28, fontWeight: '700' },
  heading: { fontSize: 20, fontWeight: '600' },
  body: { fontSize: 16, fontWeight: '400' },
  caption: { fontSize: 13, fontWeight: '400' },
} as const;
