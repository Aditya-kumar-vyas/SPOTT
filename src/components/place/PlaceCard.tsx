import { Pressable, View, StyleSheet } from 'react-native';

import { Text } from '@/components/primitives';
import { intentEmptyCopy, intentValue } from '@/lib/intent';
import { categoryTint, colors, radius, spacing } from '@/theme';
import type { Place } from '@/types';

const IMAGE_SIZE = 54;
const STAT_WIDTH = spacing.xxxl * 2;

type PlaceCardProps = {
  place: Place;
  onPress?: () => void;
};

/** List row: image fallback, serif name, mono category, trailing planning stat. */
export function PlaceCard({ place, onPress }: PlaceCardProps) {
  const planningValue = intentValue(place.intent.planning, 'planning');

  return (
    <Pressable onPress={onPress} style={styles.row}>
      <View style={[styles.image, { backgroundColor: categoryTint[place.category] }]} />
      <View style={styles.info}>
        <Text variant="heading" numberOfLines={1}>
          {place.name}
        </Text>
        <Text variant="meta" style={styles.subtitle}>
          {place.category} · {place.subtitle}
        </Text>
      </View>
      {planningValue ? (
        <View style={styles.stat}>
          <Text variant="heading" color={colors.accent}>
            {planningValue}
          </Text>
          <Text variant="meta" color={colors.textMuted} style={styles.statLabel}>
            planning
          </Text>
        </View>
      ) : (
        <Text variant="meta" color={colors.accent} style={styles.empty}>
          {intentEmptyCopy('planning')}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  image: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    borderRadius: radius.sm,
  },
  info: {
    flex: 1,
    minWidth: 0,
  },
  subtitle: {
    marginTop: spacing.xs,
  },
  stat: {
    alignItems: 'flex-end',
  },
  statLabel: {
    marginTop: spacing.xs,
  },
  empty: {
    width: STAT_WIDTH,
    textAlign: 'right',
  },
});
