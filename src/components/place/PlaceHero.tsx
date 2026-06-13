import { Pressable, View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { IconButton, Text } from '@/components/primitives';
import { intentEmptyCopy, intentValue } from '@/lib/intent';
import { categoryTint, colors, radius, spacing } from '@/theme';
import type { Place } from '@/types';

const HERO_HEIGHT = 210;

type PlaceHeroProps = {
  place: Place;
  onPress?: () => void;
  onSavePress?: () => void;
};

/** Full-bleed image + scrim + overlaid kicker/title — used for the featured place on Explore. */
export function PlaceHero({ place, onPress, onSavePress }: PlaceHeroProps) {
  const weekendValue = intentValue(place.intent.thisWeekend, 'weekend');
  const planningValue = intentValue(place.intent.planning, 'planning');

  return (
    <Pressable
      onPress={onPress}
      style={[styles.container, { backgroundColor: categoryTint[place.category] }]}>
      <LinearGradient
        colors={[colors.scrimStrong, 'transparent', 'transparent']}
        locations={[0, 0.55, 1]}
        start={{ x: 0, y: 1 }}
        end={{ x: 0, y: 0 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.saveButton}>
        <IconButton icon="bookmark" variant="scrim" onPress={onSavePress} />
      </View>
      <View style={styles.content}>
        <Text variant="meta" color={colors.textPrimary}>
          {place.category} · {place.subtitle}
        </Text>
        <Text variant="title" style={styles.title}>
          {place.name}
        </Text>
        <Text variant="caption" color={colors.textPrimary} style={styles.statsRow}>
          <Text variant="caption" color={colors.accent}>
            {weekendValue
              ? `${weekendValue} going ${place.goingDay ?? 'this weekend'}`
              : intentEmptyCopy('weekend')}
          </Text>
          {' · '}
          {planningValue ? `${planningValue} planning` : intentEmptyCopy('planning')}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    height: HERO_HEIGHT,
    borderRadius: radius.xl,
    overflow: 'hidden',
  },
  saveButton: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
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
