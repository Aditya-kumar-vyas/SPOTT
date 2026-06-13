import { colors } from './colors';

export const fonts = {
  displayRegular: 'Fraunces_400Regular',
  displayMedium: 'Fraunces_500Medium',
  bodyRegular: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  mono: 'SpaceMono_400Regular',
} as const;

// Variants are the ONLY way text gets styled. See the <Text> primitive.
export const textVariants = {
  display: { fontFamily: fonts.displayMedium, fontSize: 30, lineHeight: 34, letterSpacing: -0.5, color: colors.textPrimary },
  title: { fontFamily: fonts.displayMedium, fontSize: 22, lineHeight: 26, letterSpacing: -0.3, color: colors.textPrimary },
  heading: { fontFamily: fonts.displayMedium, fontSize: 17, lineHeight: 21, color: colors.textPrimary },
  stat: { fontFamily: fonts.displayMedium, fontSize: 24, lineHeight: 26, color: colors.textPrimary }, // big intent numbers

  body: { fontFamily: fonts.bodyRegular, fontSize: 14, lineHeight: 22, color: colors.textSecondary },
  bodyHi: { fontFamily: fonts.bodyRegular, fontSize: 14, lineHeight: 22, color: colors.textPrimary },
  caption: { fontFamily: fonts.bodyRegular, fontSize: 12.5, lineHeight: 18, color: colors.textSecondary },

  // button labels — medium weight for emphasis on tappable surfaces
  button: { fontFamily: fonts.bodyMedium, fontSize: 14, lineHeight: 20, color: colors.textPrimary },

  // tracked, lowercase, muted — the signature eyebrow/label
  kicker: { fontFamily: fonts.mono, fontSize: 11, lineHeight: 14, letterSpacing: 2.5, color: colors.textMuted },
  meta: { fontFamily: fonts.mono, fontSize: 10, lineHeight: 14, letterSpacing: 1, color: colors.textSecondary },
} as const;

export type TextVariant = keyof typeof textVariants;
