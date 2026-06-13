import { StyleSheet } from 'react-native';

import { Text } from '@/components/primitives';
import { spacing } from '@/theme';

type SectionLabelProps = {
  label: string;
};

/** The mono kicker eyebrow above a list, e.g. "most planned this weekend". */
export function SectionLabel({ label }: SectionLabelProps) {
  return (
    <Text variant="kicker" style={styles.label}>
      {label}
    </Text>
  );
}

const styles = StyleSheet.create({
  label: {
    marginBottom: spacing.md,
  },
});
