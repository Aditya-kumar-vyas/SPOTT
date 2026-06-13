import { StyleSheet, type ViewProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing } from '@/theme';

/** Safe-area + app background + standard horizontal padding wrapper for a screen. */
export function Screen({ style, children, ...rest }: ViewProps) {
  return (
    <SafeAreaView {...rest} style={[styles.base, style]} edges={['top', 'left', 'right']}>
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  base: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.xl,
  },
});
