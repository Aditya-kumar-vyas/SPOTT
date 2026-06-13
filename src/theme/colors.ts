// Raw palette — never import these directly into components. Use `colors` (semantic) below.
const palette = {
  ink: '#14130F', // app background ("near-black, warm")
  inkRaised: '#1F1E19', // cards / raised surfaces
  inkSunken: '#100F0C', // inputs / wells

  cream: '#F2EEE5', // primary text on dark
  sand: '#9B958A', // secondary text
  stone: '#7E786C', // tertiary / muted labels & kickers

  clay: '#C9663C', // THE accent. actions + live intent only.

  // alphas for borders/tints over ink
  hairline: 'rgba(242,238,229,0.12)',
  hairlineStrong: 'rgba(242,238,229,0.22)',
  clayTint: 'rgba(201,102,60,0.10)',
  clayBorder: 'rgba(201,102,60,0.30)',
  scrim: 'rgba(20,19,15,0.45)', // icon buttons over photos
  scrimStrong: 'rgba(20,19,15,0.85)', // image-darkening gradient over photos
} as const;

// Semantic tokens — components use ONLY these.
export const colors = {
  background: palette.ink,
  surface: palette.inkRaised,
  surfaceSunken: palette.inkSunken,
  surfaceAccent: palette.clayTint,

  textPrimary: palette.cream,
  textSecondary: palette.sand,
  textMuted: palette.stone,

  accent: palette.clay,
  onAccent: palette.ink, // text/icons on a clay button

  border: palette.hairline,
  borderStrong: palette.hairlineStrong,
  borderAccent: palette.clayBorder,

  scrim: palette.scrim,
  scrimStrong: palette.scrimStrong,
} as const;

// Muted placeholder/category tints — used as image fallbacks while photos load,
// and as the "no image yet" fill. Photos always win when present.
export const categoryTint = {
  cafe: '#423229',
  food: '#4A4035',
  viewpoint: '#3A4038',
  trek: '#5E6B57',
  nature: '#4C6B5E',
  heritage: '#5A5048',
  default: '#2A2823',
} as const;

export type CategoryKey = keyof typeof categoryTint;
