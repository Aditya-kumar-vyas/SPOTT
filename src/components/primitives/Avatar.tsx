import { View, StyleSheet } from 'react-native';

import { categoryTint, radius } from '@/theme';

import { Text } from './Text';

type AvatarProps = {
  label: string;
  backgroundColor?: string;
};

/** A circular initial badge, e.g. the current user in the screen header. */
export function Avatar({ label, backgroundColor = categoryTint.default }: AvatarProps) {
  return (
    <View style={[styles.base, { backgroundColor }]}>
      <Text variant="heading">{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    width: 30,
    height: 30,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
