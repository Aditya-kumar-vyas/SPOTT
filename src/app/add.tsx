import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';

import { Screen } from '@/components/layout';
import { Button, Text } from '@/components/primitives';
import { useActiveCity, useCreateSpot } from '@/lib/hooks';
import { colors, radius, spacing, textVariants, type CategoryKey } from '@/theme';

const PHOTO_BOX_HEIGHT = 148;

const CATEGORY_OPTIONS: CategoryKey[] = ['cafe', 'food', 'viewpoint', 'trek', 'nature', 'heritage'];

export default function AddSpotScreen() {
  const router = useRouter();
  const { data: city } = useActiveCity();
  const createSpot = useCreateSpot();

  const [name, setName] = useState('');
  const [categoryIndex, setCategoryIndex] = useState(0);
  const category = CATEGORY_OPTIONS[categoryIndex];

  const handleNext = () => {
    if (!name.trim() || !city) return;
    createSpot.mutate(
      { name: name.trim(), category, subtitle: 'just added', cityId: city.id },
      { onSuccess: () => router.back() },
    );
  };

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()}>
            <Text variant="caption">Cancel</Text>
          </Pressable>
          <Text variant="kicker">add a spot</Text>
          <Text variant="caption" color={colors.textMuted}>
            1 / 2
          </Text>
        </View>

        <Text variant="display" style={styles.title}>
          Found somewhere worth keeping?
        </Text>

        <Pressable style={styles.photoBox}>
          <Feather name="camera" size={21} color={colors.textSecondary} />
          <Text variant="caption">Add a photo</Text>
          <Text variant="meta" color={colors.textMuted}>
            one good shot is enough
          </Text>
        </Pressable>

        <View style={styles.field}>
          <Text variant="meta" color={colors.textMuted} style={styles.label}>
            what&rsquo;s it called
          </Text>
          <View style={styles.inputBox}>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="e.g. Kasba Peth Thali"
              placeholderTextColor={colors.textSecondary}
              style={styles.input}
            />
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.rowField}>
            <Text variant="meta" color={colors.textMuted} style={styles.label}>
              where
            </Text>
            <Pressable style={[styles.inputBox, styles.pickerBox]}>
              <Feather name="map-pin" size={15} color={colors.accent} />
              <Text variant="bodyHi">Pin on map</Text>
            </Pressable>
          </View>
          <View style={styles.rowField}>
            <Text variant="meta" color={colors.textMuted} style={styles.label}>
              type
            </Text>
            <Pressable
              style={[styles.inputBox, styles.pickerBox, styles.typeBox]}
              onPress={() => setCategoryIndex((categoryIndex + 1) % CATEGORY_OPTIONS.length)}>
              <Text variant="bodyHi">{category}</Text>
              <Feather name="chevron-down" size={14} color={colors.textSecondary} />
            </Pressable>
          </View>
        </View>

        <View style={styles.footer}>
          <Button label="Next" onPress={handleNext} />
          <Text variant="meta" color={colors.textMuted} style={styles.footerNote}>
            takes about 30 seconds
          </Text>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: spacing.xxxl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.lg,
  },
  title: {
    marginTop: spacing.xl,
  },
  photoBox: {
    height: PHOTO_BOX_HEIGHT,
    marginTop: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.borderStrong,
    borderRadius: radius.xl,
  },
  field: {
    marginTop: spacing.lg,
  },
  label: {
    marginBottom: spacing.sm,
  },
  inputBox: {
    backgroundColor: colors.surfaceSunken,
    borderWidth: 0.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  input: {
    ...textVariants.bodyHi,
    padding: 0,
  },
  pickerBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  typeBox: {
    justifyContent: 'space-between',
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  rowField: {
    flex: 1,
  },
  footer: {
    marginTop: spacing.xxl,
  },
  footerNote: {
    marginTop: spacing.md,
    textAlign: 'center',
  },
});
