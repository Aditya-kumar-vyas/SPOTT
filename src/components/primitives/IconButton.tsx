import type { ComponentProps } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { Feather } from '@expo/vector-icons';

import { colors, radius } from '@/theme';

type IconButtonProps = {
  icon: ComponentProps<typeof Feather>['name'];
  onPress?: () => void;
  size?: 16 | 18 | 21;
  variant?: 'ghost' | 'scrim';
};

/** An icon-only tappable. `scrim` variant is for icons overlaid on photos. */
export function IconButton({ icon, onPress, size = 18, variant = 'ghost' }: IconButtonProps) {
  return (
    <Pressable onPress={onPress} style={[styles.base, variant === 'scrim' && styles.scrim]}>
      <Feather name={icon} size={size} color={colors.textPrimary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
  },
  scrim: {
    backgroundColor: colors.scrim,
  },
});
