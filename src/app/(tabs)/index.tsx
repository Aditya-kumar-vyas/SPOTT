import { ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';

import { PlaceCard, PlaceHero } from '@/components/place';
import { Divider } from '@/components/primitives';
import { Screen, ScreenHeader, SearchBar, SectionLabel } from '@/components/layout';
import { useActiveCity, useExplore } from '@/lib/hooks';
import { categoryTint, spacing } from '@/theme';

export default function ExploreScreen() {
  const router = useRouter();
  const { data: city } = useActiveCity();
  const { data: explore } = useExplore();

  if (!city || !explore) {
    return <Screen />;
  }

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <ScreenHeader
          title={city.name}
          kicker={city.kicker}
          avatarLabel="A"
          avatarColor={categoryTint.cafe}
        />

        <View style={styles.section}>
          <SearchBar placeholder="Search cafes, viewpoints, food…" />
        </View>

        <View style={styles.section}>
          <SectionLabel label="most planned this weekend" />
          <PlaceHero
            place={explore.featured}
            onPress={() => router.push({ pathname: '/place/[id]', params: { id: explore.featured.id } })}
          />
        </View>

        <View style={styles.section}>
          <SectionLabel label="people are planning" />
          {explore.planning.map((place, index) => (
            <View key={place.id}>
              <PlaceCard
                place={place}
                onPress={() => router.push({ pathname: '/place/[id]', params: { id: place.id } })}
              />
              {index < explore.planning.length - 1 && <Divider />}
            </View>
          ))}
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
});
