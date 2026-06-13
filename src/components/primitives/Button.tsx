import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { Feather } from '@expo/vector-icons';

import { colors, radius, spacing } from '@/theme';

import { Text } from './Text';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  icon?: ComponentProps<typeof Feather>['name'];
  style?: StyleProp<ViewStyle>;
};

/** primary = clay, reserved for the main commitment action ("Plan it"). secondary/ghost = Collect / Save. */
export function Button({ label, onPress, variant = 'primary', icon, style }: ButtonProps) {
  const { container, textColor } = variantStyle(variant);

  return (
    <Pressable onPress={onPress} style={[styles.base, container, style]}>
      {icon && <Feather name={icon} size={16} color={textColor} />}
      <Text variant="button" color={textColor}>
        {label}
      </Text>
    </Pressable>
  );
}

function variantStyle(variant: ButtonVariant): { container: ViewStyle; textColor: string } {
  switch (variant) {
    case 'primary':
      return { container: styles.primary, textColor: colors.onAccent };
    case 'secondary':
      return { container: styles.secondary, textColor: colors.textPrimary };
    case 'ghost':
      return { container: styles.ghost, textColor: colors.textPrimary };
  }
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.lg,
  },
  primary: {
    backgroundColor: colors.accent,
  },
  secondary: {
    backgroundColor: 'transparent',
    borderWidth: 0.5,
    borderColor: colors.borderStrong,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
});
