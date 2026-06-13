import { ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  GoingRow,
  IntentStats,
  PlaceActionBar,
  PlaceDetailHero,
  PlaceInfoGrid,
} from '@/components/place';
import { Screen } from '@/components/layout';
import { Text } from '@/components/primitives';
import { usePlace } from '@/lib/hooks';
import { colors, spacing } from '@/theme';

export default function PlaceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { data: place } = usePlace(id);

  if (!place) {
    return <Screen />;
  }

  return (
    <SafeAreaView style={styles.root} edges={['top', 'left', 'right', 'bottom']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <PlaceDetailHero place={place} onBack={() => router.back()} />

        <View style={styles.body}>
          <IntentStats intent={place.intent} />

          {place.going && (
            <View style={styles.section}>
              <GoingRow going={place.going} />
            </View>
          )}

          <Text variant="body" style={styles.description}>
            {place.description}
          </Text>

          <View style={styles.section}>
            <PlaceInfoGrid
              bestTime={place.bestTime}
              priceForTwo={place.priceForTwo}
              routeCount={place.routeIds.length}
            />
          </View>
        </View>
      </ScrollView>

      <PlaceActionBar date={`This ${place.goingDay ?? 'Saturday'}`} style={styles.actionBar} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: spacing.xxxl * 3,
  },
  body: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
  },
  section: {
    marginTop: spacing.xl,
  },
  description: {
    marginTop: spacing.xl,
  },
  actionBar: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    bottom: spacing.md,
  },
});
