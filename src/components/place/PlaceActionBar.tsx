import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { Button, Text } from '@/components/primitives';
import { colors, radius, spacing } from '@/theme';

const COLLECT_SIZE = 46;

type PlaceActionBarProps = {
  date: string;
  style?: StyleProp<ViewStyle>;
};

/** Sticky footer: date picker affordance + Collect (secondary) + Plan it (primary). */
export function PlaceActionBar({ date, style }: PlaceActionBarProps) {
  return (
    <View style={[styles.bar, style]}>
      <Pressable style={styles.dateInfo}>
        <Text variant="meta" color={colors.textSecondary}>
          when are you thinking?
        </Text>
        <View style={styles.dateRow}>
          <Feather name="calendar" size={16} color={colors.textPrimary} />
          <Text variant="button">{date}</Text>
          <Feather name="chevron-down" size={16} color={colors.textSecondary} />
        </View>
      </Pressable>

      <Pressable style={styles.collectButton}>
        <Feather name="bookmark" size={18} color={colors.textPrimary} />
      </Pressable>

      <Button label="Plan it" onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderWidth: 0.5,
    borderColor: colors.border,
    borderRadius: radius.xl,
    paddingVertical: spacing.sm,
    paddingLeft: spacing.lg,
    paddingRight: spacing.sm,
  },
  dateInfo: {
    flex: 1,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  collectButton: {
    width: COLLECT_SIZE,
    height: COLLECT_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: colors.borderStrong,
    borderRadius: radius.lg,
  },
});
