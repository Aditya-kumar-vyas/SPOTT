import { ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';

import { Screen, ScreenHeader, SectionLabel } from '@/components/layout';
import { EmptyState } from '@/components/primitives';
import { RouteCard } from '@/components/route';
import { useActiveCity, useRoutes } from '@/lib/hooks';
import { categoryTint, spacing } from '@/theme';

export default function RoutesScreen() {
  const router = useRouter();
  const { data: city } = useActiveCity();
  const { data: routes } = useRoutes(city?.id);

  if (!city || !routes) {
    return <Screen />;
  }

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <ScreenHeader
          title={city.name}
          kicker="curated routes, ready to plan"
          avatarLabel="A"
          avatarColor={categoryTint.cafe}
        />

        <View style={styles.section}>
          <SectionLabel label="routes for this weekend" />
          {routes.length > 0 ? (
            routes.map((route, index) => (
              <View key={route.id} style={index > 0 ? styles.card : undefined}>
                <RouteCard
                  route={route}
                  onPress={() => router.push({ pathname: '/route/[id]', params: { id: route.id } })}
                />
              </View>
            ))
          ) : (
            <EmptyState
              icon="map"
              title="no routes yet"
              description="curated routes for this city will show up here"
            />
          )}
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: spacing.xxxl,
  },
  section: {
    marginTop: spacing.xl,
  },
  card: {
    marginTop: spacing.lg,
  },
});
