import { Pressable, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { Text } from '@/components/primitives';
import { intentEmptyCopy, intentValue } from '@/lib/intent';
import { categoryTint, colors, radius, spacing } from '@/theme';
import type { Route } from '@/types';

const CARD_HEIGHT = 210;

type RouteCardProps = {
  route: Route;
  onPress?: () => void;
};

/** Curated day summary card — bg from the last stop's category, route-level intent. */
export function RouteCard({ route, onPress }: RouteCardProps) {
  const lastStop = route.stops[route.stops.length - 1];
  const weekendValue = intentValue(route.thisWeekend, 'weekend');

  return (
    <Pressable
      onPress={onPress}
      style={[styles.container, { backgroundColor: categoryTint[lastStop.place.category] }]}>
      <LinearGradient
        colors={[colors.scrimStrong, 'transparent', 'transparent']}
        locations={[0, 0.55, 1]}
        start={{ x: 0, y: 1 }}
        end={{ x: 0, y: 0 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.content}>
        <Text variant="meta" color={colors.textPrimary}>
          a spott route · curated
        </Text>
        <Text variant="title" style={styles.title}>
          {route.name}
        </Text>
        <Text variant="caption" color={colors.textPrimary} style={styles.statsRow}>
          <Text variant="caption" color={colors.accent}>
            {weekendValue ? `${weekendValue} planning` : intentEmptyCopy('weekend')}
          </Text>
          {weekendValue ? ' this weekend · ' : ' · '}
          {route.stops.length} stops · {route.duration}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    height: CARD_HEIGHT,
    borderRadius: radius.xl,
    overflow: 'hidden',
  },
  content: {
    position: 'absolute',
    bottom: spacing.md,
    left: spacing.lg,
    right: spacing.lg,
  },
  title: {
    marginTop: spacing.xs,
  },
  statsRow: {
    marginTop: spacing.sm,
  },
});
