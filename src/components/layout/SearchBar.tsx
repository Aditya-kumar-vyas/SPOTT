import { View, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { Text } from '@/components/primitives';
import { colors, radius, spacing } from '@/theme';

type SearchBarProps = {
  placeholder: string;
};

/** Static search affordance at the top of Explore. */
export function SearchBar({ placeholder }: SearchBarProps) {
  return (
    <View style={styles.container}>
      <Feather name="search" size={16} color={colors.textSecondary} />
      <Text variant="bodyHi" color={colors.textSecondary} style={styles.placeholder} numberOfLines={1}>
        {placeholder}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surfaceSunken,
    borderWidth: 0.5,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  placeholder: {
    flexShrink: 1,
  },
});
