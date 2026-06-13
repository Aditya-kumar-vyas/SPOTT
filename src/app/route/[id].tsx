import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import { RouteDetailHero, RouteStop } from '@/components/route';
import { Screen } from '@/components/layout';
import { Button, Text } from '@/components/primitives';
import { useRoute } from '@/lib/hooks';
import { intentEmptyCopy, intentValue } from '@/lib/intent';
import { colors, radius, spacing } from '@/theme';

const MAP_BUTTON_WIDTH = 50;

export default function RouteDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { data: route } = useRoute(id);

  if (!route) {
    return <Screen />;
  }

  const weekendValue = intentValue(route.thisWeekend, 'weekend');

  return (
    <SafeAreaView style={styles.root} edges={['top', 'left', 'right', 'bottom']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <RouteDetailHero route={route} onBack={() => router.back()} />

        <View style={styles.statsRow}>
          {weekendValue ? (
            <Text variant="caption">
              <Text color={colors.accent}>{weekendValue} planning</Text> this weekend
            </Text>
          ) : (
            <Text variant="caption" color={colors.accent}>
              {intentEmptyCopy('weekend')}
            </Text>
          )}
          <View style={styles.dot} />
          <Text variant="meta" color={colors.textSecondary}>
            {route.stops.length} stops · {route.duration}
          </Text>
        </View>

        <View style={styles.stops}>
          {route.stops.map((stop, index) => (
            <RouteStop
              key={stop.id}
              stop={stop}
              isFirst={index === 0}
              isLast={index === route.stops.length - 1}
            />
          ))}
        </View>

        <View style={styles.actions}>
          <Button label="Plan this whole day" onPress={() => {}} style={styles.planButton} />
          <Pressable style={styles.mapButton}>
            <Feather name="map" size={18} color={colors.textPrimary} />
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: spacing.xxxl,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
  },
  dot: {
    width: spacing.xs,
    height: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: colors.textMuted,
  },
  stops: {
    paddingHorizontal: spacing.xl,
    marginTop: spacing.lg,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
    marginTop: spacing.lg,
  },
  planButton: {
    flex: 1,
  },
  mapButton: {
    width: MAP_BUTTON_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: colors.borderStrong,
    borderRadius: radius.lg,
  },
});
