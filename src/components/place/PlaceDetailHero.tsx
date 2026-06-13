import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { IconButton, Text } from '@/components/primitives';
import { categoryTint, colors, spacing } from '@/theme';
import type { Place } from '@/types';

const HERO_HEIGHT = 268;

type PlaceDetailHeroProps = {
  place: Place;
  onBack?: () => void;
  onShare?: () => void;
};

/** Full-bleed image + vignette + back/share + overlaid kicker/title — place detail header. */
export function PlaceDetailHero({ place, onBack, onShare }: PlaceDetailHeroProps) {
  return (
    <View style={[styles.container, { backgroundColor: categoryTint[place.category] }]}>
      <LinearGradient
        colors={[colors.scrim, 'transparent', colors.scrimStrong]}
        locations={[0, 0.35, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.iconRow}>
        <IconButton icon="arrow-left" size={16} variant="scrim" onPress={onBack} />
        <IconButton icon="share-2" size={16} variant="scrim" onPress={onShare} />
      </View>
      <View style={styles.content}>
        <Text variant="meta" color={colors.textPrimary}>
          {place.category} · {place.subtitle}
        </Text>
        <Text variant="display" style={styles.title}>
          {place.name}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: HERO_HEIGHT,
  },
  iconRow: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.xl,
    right: spacing.xl,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  content: {
    position: 'absolute',
    bottom: spacing.lg,
    left: spacing.xl,
    right: spacing.xl,
  },
  title: {
    marginTop: spacing.sm,
  },
});
