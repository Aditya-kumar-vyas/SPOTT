import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { textVariants, type TextVariant } from '@/theme';

type TextProps = RNTextProps & { variant?: TextVariant; color?: string };

/** The only text component. Always import from `@/components/primitives`. */
export function Text({ variant = 'body', color, style, ...rest }: TextProps) {
  return <RNText {...rest} style={[textVariants[variant], !!color && { color }, style]} />;
}
