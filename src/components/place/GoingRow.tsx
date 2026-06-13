import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/primitives';
import { categoryTint, colors, radius, spacing } from '@/theme';
import type { GoingInfo } from '@/types';

const AVATAR_COLORS = [categoryTint.cafe, categoryTint.viewpoint, categoryTint.trek];
const AVATAR_SIZE = spacing.xxl;

type GoingRowProps = {
  going: GoingInfo;
};

/** Avatar cluster + "N people from City are going this Day" — social proof on place detail. */
export function GoingRow({ going }: GoingRowProps) {
  return (
    <View style={styles.container}>
      <View style={styles.avatars}>
        {AVATAR_COLORS.map((color, index) => (
          <View
            key={color}
            style={[styles.avatar, { backgroundColor: color }, index > 0 && styles.avatarOverlap]}
          />
        ))}
      </View>
      <Text variant="caption" color={colors.textPrimary} style={styles.text}>
        <Text variant="button">
          {going.count} people from {going.fromCity}
        </Text>
        {' are going this '}
        {going.day}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surfaceAccent,
    borderWidth: 0.5,
    borderColor: colors.borderAccent,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  avatars: {
    flexDirection: 'row',
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.background,
  },
  avatarOverlap: {
    marginLeft: -spacing.sm,
  },
  text: {
    flex: 1,
  },
});
