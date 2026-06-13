import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/primitives';
import { colors, spacing } from '@/theme';

type PlaceInfoGridProps = {
  bestTime: string;
  priceForTwo?: string;
  routeCount: number;
};

/** 3-up row of small facts: best time · avg spend · part of N routes. */
export function PlaceInfoGrid({ bestTime, priceForTwo, routeCount }: PlaceInfoGridProps) {
  return (
    <View style={styles.row}>
      <View style={styles.cell}>
        <Text variant="meta" color={colors.textMuted}>
          best time
        </Text>
        <Text variant="caption" color={colors.textPrimary} style={styles.value}>
          {bestTime}
        </Text>
      </View>

      {priceForTwo ? (
        <View style={styles.cell}>
          <Text variant="meta" color={colors.textMuted}>
            avg spend
          </Text>
          <Text variant="caption" color={colors.textPrimary} style={styles.value}>
            {priceForTwo}
          </Text>
        </View>
      ) : null}

      {routeCount > 0 ? (
        <View style={styles.cell}>
          <Text variant="meta" color={colors.textMuted}>
            part of
          </Text>
          <Text variant="caption" color={colors.accent} style={styles.value}>
            {routeCount} {routeCount === 1 ? 'route' : 'routes'}
          </Text>
        </View>
      ) : null}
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
  value: {
    marginTop: spacing.xs,
  },
});
