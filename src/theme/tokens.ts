/**
 * Design tokens, taken from the "App designs v2" page of the
 * "Back to Being — App Design" Figma file.
 */
export const colors = {
  /** Warm off-white used for cards and the app background. */
  cream: '#FEFEF4',
  /** Near-black used for all body and display copy. */
  ink: '#161615',
  /** Lime accent used for the primary call-to-action pills. */
  lime: '#D0E63B',
  white: '#FFFFFF',
  /** Translucent cream backing of the floating navigation bar. */
  navBar: 'rgba(253, 253, 246, 0.4)',
  /** Warm yellow of the "Quote van vandaag" card. */
  quote: '#FEE195',
  /** Soft lavender of the check-in card. */
  checkIn: '#ECE6F0',
  /**
   * Teal of the national weather block. Figma layers a 45% #3683A1 wash over
   * cream; this is the flattened result.
   */
  weather: '#A4C7CF',
  /** Deep purple of the check-ins stat card on the profile screen. */
  plum: '#795D83',
  /** Coral header block on the settings screen. */
  coral: '#F1A08C',
} as const;

/** Muted variants derived from the ink colour, for secondary copy and rules. */
export const alpha = {
  inkMuted: 'rgba(22, 22, 21, 0.6)',
  inkFaint: 'rgba(22, 22, 21, 0.35)',
  inkHairline: 'rgba(22, 22, 21, 0.15)',
} as const;

export const fonts = {
  /** Averia Serif Libre — display headings. */
  display: 'AveriaSerifLibre_400Regular',
  displayItalic: 'AveriaSerifLibre_400Regular_Italic',
  displayBold: 'AveriaSerifLibre_700Bold',
  /** Open Sans — body copy, labels and buttons. */
  body: 'OpenSans_400Regular',
  bodySemiBold: 'OpenSans_600SemiBold',
  bodyBold: 'OpenSans_700Bold',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 40,
} as const;

export const radius = {
  /** Pill buttons: 46px tall with a 23px radius. */
  pill: 23,
  card: 27,
  nav: 86,
} as const;

/**
 * Horizontal page inset. The Figma frames are 402pt wide with content starting
 * at x=40, so 40 is the gutter used throughout.
 */
export const gutter = 40;

/** Reference frame width the designs were laid out against. */
export const designWidth = 402;
