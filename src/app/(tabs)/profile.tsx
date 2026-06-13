import { StyleSheet, View } from 'react-native';

import { Screen } from '@/components/layout';
import { Text } from '@/components/primitives';
import { colors } from '@/theme';

export default function ProfileScreen() {
  return (
    <Screen>
      <View style={styles.center}>
        <Text variant="kicker" color={colors.textMuted}>
          you — coming soon
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
