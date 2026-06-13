import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { IconButton, Text } from '@/components/primitives';
import { categoryTint, colors, spacing } from '@/theme';
import type { Route } from '@/types';

const HERO_HEIGHT = 188;

type RouteDetailHeroProps = {
  route: Route;
  onBack?: () => void;
  onShare?: () => void;
};

/** Full-bleed header for a route — bg from the last stop's category, vignette, back/share, kicker/title. */
export function RouteDetailHero({ route, onBack, onShare }: RouteDetailHeroProps) {
  const lastStop = route.stops[route.stops.length - 1];

  return (
    <View style={[styles.container, { backgroundColor: categoryTint[lastStop.place.category] }]}>
      <LinearGradient
        colors={[colors.scrim, 'transparent', colors.scrimStrong]}
        locations={[0, 0.4, 1]}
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
          a spott route · curated
        </Text>
        <Text variant="title" style={styles.title}>
          {route.name}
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
