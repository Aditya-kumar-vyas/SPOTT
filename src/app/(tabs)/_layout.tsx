import { Pressable, StyleSheet, View } from 'react-native';
import { Tabs, useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';

import { colors, fonts, radius, spacing, textVariants } from '@/theme';

const TAB_BAR_HEIGHT = 64;
const FAB_SIZE = 46;
const ICON_SIZE = 21;

export default function TabsLayout() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.textPrimary,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarStyle: styles.tabBar,
          tabBarLabelStyle: styles.tabLabel,
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'explore',
            tabBarIcon: ({ color }) => <Feather name="compass" size={ICON_SIZE} color={color} />,
          }}
        />
        <Tabs.Screen
          name="routes"
          options={{
            title: 'routes',
            tabBarIcon: ({ color }) => <Feather name="map" size={ICON_SIZE} color={color} />,
          }}
        />
        <Tabs.Screen
          name="plans"
          options={{
            title: 'plans',
            tabBarIcon: ({ color }) => <Feather name="calendar" size={ICON_SIZE} color={color} />,
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'you',
            tabBarIcon: ({ color }) => <Feather name="user" size={ICON_SIZE} color={color} />,
          }}
        />
      </Tabs>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Add a spot"
        onPress={() => router.push('/add')}
        style={styles.fab}>
        <Feather name="plus" size={ICON_SIZE} color={colors.onAccent} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabBar: {
    height: TAB_BAR_HEIGHT,
    backgroundColor: colors.background,
    borderTopColor: colors.border,
    borderTopWidth: 0.5,
    paddingTop: spacing.sm,
  },
  tabLabel: {
    fontFamily: fonts.mono,
    fontSize: textVariants.meta.fontSize,
    letterSpacing: textVariants.meta.letterSpacing,
  },
  fab: {
    position: 'absolute',
    bottom: TAB_BAR_HEIGHT - FAB_SIZE / 2,
    left: '50%',
    marginLeft: -FAB_SIZE / 2,
    width: FAB_SIZE,
    height: FAB_SIZE,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
