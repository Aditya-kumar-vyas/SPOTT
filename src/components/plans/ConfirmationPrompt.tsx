import { Pressable, StyleSheet, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { Button, Text } from '@/components/primitives';
import { categoryTint, colors, radius, spacing } from '@/theme';
import type { Plan } from '@/types';

const THUMB_SIZE = 44;
const DISMISS_SIZE = 42;

type ConfirmationPromptProps = {
  plan: Plan;
  onConfirm: (didGo: boolean) => void;
  onDismiss: () => void;
};

/** The day-after "Did you make it?" card. Yes / Not yet / dismiss. */
export function ConfirmationPrompt({ plan, onConfirm, onDismiss }: ConfirmationPromptProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={[styles.thumb, { backgroundColor: categoryTint[plan.place.category] }]} />
        <View style={styles.info}>
          <Text variant="meta" color={colors.accent}>
            yesterday&rsquo;s plan
          </Text>
          <Text variant="bodyHi" style={styles.question}>
            Did you make it to <Text variant="button">{plan.place.name}</Text>?
          </Text>
        </View>
      </View>

      <View style={styles.actions}>
        <Button label="Yes, I went" onPress={() => onConfirm(true)} style={styles.flexAction} />
        <Button
          label="Not yet"
          variant="secondary"
          onPress={() => onConfirm(false)}
          style={styles.flexAction}
        />
        <Pressable style={styles.dismiss} onPress={onDismiss}>
          <Feather name="x" size={16} color={colors.textSecondary} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surfaceAccent,
    borderWidth: 0.5,
    borderColor: colors.borderAccent,
    borderRadius: radius.xl,
    padding: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  thumb: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: radius.sm,
  },
  info: {
    flex: 1,
  },
  question: {
    marginTop: spacing.xs,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  flexAction: {
    flex: 1,
  },
  dismiss: {
    width: DISMISS_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: colors.borderStrong,
    borderRadius: radius.md,
  },
});
