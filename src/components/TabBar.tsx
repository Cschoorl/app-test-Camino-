import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { alpha, colors, fonts, radius } from '../theme/tokens';
import { FigmaImage } from './FigmaImage';

/**
 * Icon boxes carry the exact dimensions from the Figma navigation bar
 * (node 70:6858) so the hand-drawn artwork keeps its proportions once
 * exported.
 */
const ICONS: Record<string, { asset: string; width: number; height: number }> = {
  dashboard: { asset: 'nav/home', width: 41, height: 43 },
  tips: { asset: 'nav/tips', width: 21, height: 32.67 },
  checkin: { asset: 'nav/checkin', width: 41.44, height: 27 },
  challenges: { asset: 'nav/challenges', width: 41, height: 33.03 },
  profiel: { asset: 'nav/profiel', width: 18, height: 28.47 },
};

/** Derived from expo-router's own Tabs, which ships types distinct from @react-navigation's. */
type TabBarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

/**
 * The floating navigation bar from the designs: a translucent cream pill with
 * five illustrated destinations separated by hairline rules.
 */
export function TabBar({ state, descriptors, navigation }: TabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrapper, { paddingBottom: insets.bottom + 8 }]} pointerEvents="box-none">
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label = options.title ?? route.name;
          const focused = state.index === index;
          const icon = ICONS[route.name];

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <View key={route.key} style={styles.itemWrapper}>
              {index > 0 && <View style={styles.divider} />}
              <Pressable
                onPress={onPress}
                accessibilityRole="button"
                accessibilityState={focused ? { selected: true } : {}}
                accessibilityLabel={label}
                style={styles.item}
              >
                <View style={styles.iconBox}>
                  {icon && (
                    <FigmaImage
                      name={icon.asset}
                      width={icon.width}
                      height={icon.height}
                      label={label}
                    />
                  )}
                </View>
                <Text style={[styles.label, focused && styles.labelActive]} numberOfLines={1}>
                  {label}
                </Text>
              </Pressable>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 82,
    maxWidth: 371,
    width: '100%',
    borderRadius: radius.nav,
    backgroundColor: colors.navBar,
    overflow: 'hidden',
  },
  itemWrapper: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  divider: { width: 1, height: 70, backgroundColor: alpha.inkHairline },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 6 },
  iconBox: { height: 43, alignItems: 'center', justifyContent: 'center' },
  label: {
    fontFamily: fonts.body,
    fontSize: 8,
    color: colors.ink,
    textAlign: 'center',
  },
  labelActive: { fontFamily: fonts.bodySemiBold },
});
