import { View, StyleSheet } from 'react-native';

import { colors, radius, spacing } from '@/theme';

import { Text } from './Text';

type PillProps = {
  label: string;
  tone?: 'default' | 'accent';
};

/** A small rounded tag. Use `accent` tone sparingly — it carries the clay border/tint. */
export function Pill({ label, tone = 'default' }: PillProps) {
  return (
    <View style={[styles.base, tone === 'accent' ? styles.accent : styles.default]}>
      <Text variant="meta" color={tone === 'accent' ? colors.accent : colors.textSecondary}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    borderWidth: 0.5,
  },
  default: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  accent: {
    backgroundColor: colors.surfaceAccent,
    borderColor: colors.borderAccent,
  },
});
