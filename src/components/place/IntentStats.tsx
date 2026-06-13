import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/primitives';
import { intentEmptyCopy, intentValue, type IntentKind } from '@/lib/intent';
import { colors, spacing } from '@/theme';
import type { IntentCounts } from '@/types';

type IntentStatsProps = {
  intent: IntentCounts;
};

const CELLS: { key: keyof IntentCounts; label: string; kind: IntentKind }[] = [
  { key: 'planning', label: 'planning', kind: 'planning' },
  { key: 'thisWeekend', label: 'this weekend', kind: 'weekend' },
  { key: 'collected', label: 'collected', kind: 'collected' },
];

/** The 3-up row: planning · this weekend (accent, the hero metric) · collected. */
export function IntentStats({ intent }: IntentStatsProps) {
  return (
    <View style={styles.row}>
      {CELLS.map((cell, index) => {
        const value = intentValue(intent[cell.key], cell.kind);
        const isHero = cell.kind === 'weekend';

        return (
          <View key={cell.key} style={[styles.cell, index > 0 && styles.divider]}>
            {value ? (
              <>
                <Text variant="stat" color={isHero ? colors.accent : undefined}>
                  {value}
                </Text>
                <Text variant="meta" color={colors.textMuted} style={styles.label}>
                  {cell.label}
                </Text>
              </>
            ) : (
              <Text variant="meta" color={isHero ? colors.accent : colors.textMuted} style={styles.label}>
                {intentEmptyCopy(cell.kind)}
              </Text>
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
  cell: {
    flex: 1,
  },
  divider: {
    borderLeftWidth: 0.5,
    borderLeftColor: colors.border,
    paddingLeft: spacing.lg,
  },
  label: {
    marginTop: spacing.xs,
  },
});
