import { View, type ViewProps } from 'react-native';
import { StyleSheet } from 'react-native';

import { colors } from '@/theme';

/** A hairline separator. */
export function Divider({ style, ...rest }: ViewProps) {
  return <View {...rest} style={[styles.divider, style]} />;
}

const styles = StyleSheet.create({
  divider: {
    height: 0.5,
    width: '100%',
    backgroundColor: colors.border,
  },
});
