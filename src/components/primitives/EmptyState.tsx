import type { ComponentProps } from 'react';
import { StyleSheet, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { colors, spacing } from '@/theme';

import { Button } from './Button';
import { Text } from './Text';

type EmptyStateProps = {
  icon: ComponentProps<typeof Feather>['name'];
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
};

/** A designed empty state — icon + kicker + caption, with an optional single action. Never a blank screen. */
export function EmptyState({ icon, title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Feather name={icon} size={21} color={colors.textMuted} />
      <Text variant="kicker" color={colors.textMuted} style={styles.title}>
        {title}
      </Text>
      {description ? (
        <Text variant="caption" style={styles.description}>
          {description}
        </Text>
      ) : null}
      {actionLabel && onAction ? (
        <Button label={actionLabel} variant="secondary" onPress={onAction} style={styles.action} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: spacing.xxxl,
    gap: spacing.sm,
  },
  title: {
    marginTop: spacing.xs,
  },
  description: {
    textAlign: 'center',
  },
  action: {
    marginTop: spacing.sm,
  },
});
