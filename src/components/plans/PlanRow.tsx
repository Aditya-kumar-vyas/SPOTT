import { Pressable, StyleSheet, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { Text } from '@/components/primitives';
import { categoryTint, colors, radius, spacing } from '@/theme';
import type { Plan } from '@/types';

const DATE_CHIP_WIDTH = 38;
const THUMB_SIZE = 46;

type PlanRowProps = {
  plan: Plan;
  onPress?: () => void;
};

/** Date chip + thumb + name + meta + overflow. */
export function PlanRow({ plan, onPress }: PlanRowProps) {
  const [year, month, day] = plan.date.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const dayNumber = date.getDate();
  const weekday = date.toLocaleDateString('en-US', { weekday: 'short' }).toLowerCase();

  const meta = [plan.time, plan.meta].filter(Boolean).join(' · ');

  return (
    <Pressable onPress={onPress} style={styles.row}>
      <View style={styles.dateChip}>
        <Text variant="heading">{dayNumber}</Text>
        <Text variant="meta" color={colors.textMuted}>
          {weekday}
        </Text>
      </View>

      <View style={[styles.thumb, { backgroundColor: categoryTint[plan.place.category] }]} />

      <View style={styles.info}>
        <Text variant="heading" numberOfLines={1}>
          {plan.place.name}
        </Text>
        {!!meta && (
          <Text variant="meta" color={colors.textSecondary} style={styles.meta}>
            {meta}
          </Text>
        )}
      </View>

      <Feather name="more-horizontal" size={18} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.lg,
  },
  dateChip: {
    width: DATE_CHIP_WIDTH,
    alignItems: 'center',
  },
  thumb: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: radius.sm,
  },
  info: {
    flex: 1,
    minWidth: 0,
  },
  meta: {
    marginTop: spacing.xs,
  },
});
