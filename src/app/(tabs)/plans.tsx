import { useState } from 'react';
import type { ComponentProps } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';

import { Screen } from '@/components/layout';
import { ConfirmationPrompt, PlanRow } from '@/components/plans';
import { Divider, EmptyState, Text } from '@/components/primitives';
import { useConfirmVisit, usePlans } from '@/lib/hooks';
import { colors, radius, spacing } from '@/theme';

type TabKey = 'weekend' | 'someday' | 'visited';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'weekend', label: 'This weekend' },
  { key: 'someday', label: 'Someday' },
  { key: 'visited', label: 'Visited' },
];

const EMPTY_COPY: Record<
  TabKey,
  { icon: ComponentProps<typeof Feather>['name']; title: string; description: string }
> = {
  weekend: {
    icon: 'calendar',
    title: 'nothing planned yet',
    description: 'places you plan will show up here',
  },
  someday: {
    icon: 'bookmark',
    title: 'nothing for someday',
    description: 'save a spot to come back to later',
  },
  visited: {
    icon: 'check-circle',
    title: 'no visits yet',
    description: 'confirmed plans will show up here',
  },
};

export default function PlansScreen() {
  const router = useRouter();
  const { data: plans } = usePlans();
  const confirmVisit = useConfirmVisit();
  const [activeTab, setActiveTab] = useState<TabKey>('weekend');
  const [promptDismissed, setPromptDismissed] = useState(false);

  if (!plans) {
    return <Screen />;
  }

  const rows = plans[activeTab];
  const pending = plans.pendingConfirmation;

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text variant="kicker">your plans</Text>
          <Text variant="display" style={styles.title}>
            Where you&rsquo;re headed
          </Text>
        </View>

        {pending && !promptDismissed && (
          <View style={styles.section}>
            <ConfirmationPrompt
              plan={pending}
              onConfirm={(didGo) => confirmVisit.mutate({ planId: pending.id, didGo })}
              onDismiss={() => setPromptDismissed(true)}
            />
          </View>
        )}

        <View style={styles.tabs}>
          {TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <Pressable key={tab.key} onPress={() => setActiveTab(tab.key)} style={styles.tab}>
                <Text variant="button" color={isActive ? colors.textPrimary : colors.textMuted}>
                  {tab.label}
                </Text>
                {isActive && <View style={styles.tabIndicator} />}
              </Pressable>
            );
          })}
        </View>

        {rows.length > 0 ? (
          <View>
            {rows.map((plan, index) => (
              <View key={plan.id}>
                <PlanRow
                  plan={plan}
                  onPress={() => router.push({ pathname: '/place/[id]', params: { id: plan.place.id } })}
                />
                {index < rows.length - 1 && <Divider />}
              </View>
            ))}
          </View>
        ) : (
          <EmptyState {...EMPTY_COPY[activeTab]} />
        )}

        <Pressable style={styles.routeCta}>
          <Feather name="plus" size={16} color={colors.textSecondary} />
          <Text variant="caption">Turn these into a route</Text>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: spacing.xxxl * 2,
  },
  header: {
    paddingTop: spacing.md,
  },
  title: {
    marginTop: spacing.xs,
  },
  section: {
    marginTop: spacing.xl,
  },
  tabs: {
    flexDirection: 'row',
    gap: spacing.xxl,
    marginTop: spacing.xl,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.border,
  },
  tab: {
    paddingBottom: spacing.md,
    position: 'relative',
  },
  tabIndicator: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: -0.5,
    height: 1.5,
    backgroundColor: colors.accent,
  },
  routeCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.lg,
    paddingVertical: spacing.lg,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.borderStrong,
    borderRadius: radius.lg,
  },
});
