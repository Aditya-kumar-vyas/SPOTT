import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/primitives';
import { categoryTint, colors, radius, spacing } from '@/theme';
import type { RouteStop as RouteStopType } from '@/types';

const NODE_SIZE = 22;
const THUMB_SIZE = 46;
const LINE_WIDTH = 1.5;

type RouteStopProps = {
  stop: RouteStopType;
  isFirst: boolean;
  isLast: boolean;
};

/** Numbered node (clay) + connector line + thumb + serif name + mono time/meta. */
export function RouteStop({ stop, isFirst, isLast }: RouteStopProps) {
  return (
    <View style={styles.row}>
      <View style={styles.rail}>
        <View style={[styles.line, isFirst && styles.lineHidden]} />
        <View style={styles.node}>
          <Text variant="meta" color={colors.onAccent}>
            {stop.order}
          </Text>
        </View>
        <View style={[styles.line, isLast && styles.lineHidden]} />
      </View>

      <View style={[styles.thumb, { backgroundColor: categoryTint[stop.place.category] }]} />

      <View style={styles.info}>
        <Text variant="heading" numberOfLines={1}>
          {stop.place.name}
        </Text>
        <Text variant="meta" color={colors.textSecondary} style={styles.meta}>
          {stop.time} · {stop.meta}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.lg,
    paddingVertical: spacing.lg,
  },
  rail: {
    width: NODE_SIZE,
    alignItems: 'center',
  },
  node: {
    width: NODE_SIZE,
    height: NODE_SIZE,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  line: {
    width: LINE_WIDTH,
    flex: 1,
    backgroundColor: colors.borderStrong,
  },
  lineHidden: {
    backgroundColor: 'transparent',
  },
  thumb: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: radius.sm,
    alignSelf: 'center',
  },
  info: {
    flex: 1,
    minWidth: 0,
    alignSelf: 'center',
  },
  meta: {
    marginTop: spacing.xs,
  },
});
