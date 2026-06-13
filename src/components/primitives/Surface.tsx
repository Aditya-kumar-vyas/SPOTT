import { View, type ViewProps } from 'react-native';
import { StyleSheet } from 'react-native';

import { colors, radius, spacing } from '@/theme';

type SurfaceProps = ViewProps & { padded?: boolean };

/** A raised card background. Use for grouped content over the app background. */
export function Surface({ style, padded, ...rest }: SurfaceProps) {
  return <View {...rest} style={[styles.base, padded && styles.padded, style]} />;
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
  },
  padded: {
    padding: spacing.lg,
  },
});
