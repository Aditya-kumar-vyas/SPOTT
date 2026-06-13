import { View, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { Avatar, Text } from '@/components/primitives';
import { colors, spacing } from '@/theme';

type ScreenHeaderProps = {
  title: string;
  kicker: string;
  avatarLabel: string;
  avatarColor?: string;
};

/** City title (serif) + kicker line + trailing avatar, used at the top of every tab. */
export function ScreenHeader({ title, kicker, avatarLabel, avatarColor }: ScreenHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.titleRow}>
          <Text variant="title">{title}</Text>
          <Feather name="chevron-down" size={16} color={colors.textSecondary} />
        </View>
        <Avatar label={avatarLabel} backgroundColor={avatarColor} />
      </View>
      <Text variant="kicker" style={styles.kicker}>
        {kicker}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  kicker: {
    marginTop: spacing.xs,
  },
});
