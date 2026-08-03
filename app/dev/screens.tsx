import { Link, Stack } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { groupedScreens } from '../../src/screenIndex';
import { colors, radius, spacing } from '../../src/theme/tokens';

/**
 * Developer screen index: jump straight to any screen without walking the flow.
 * Screens still marked unbuilt are shown greyed out so gaps stay visible.
 */
export default function ScreenIndex() {
  return (
    <SafeAreaView style={styles.safe}>
      <Stack.Screen options={{ headerShown: true, title: 'Alle schermen' }} />
      <ScrollView contentContainerStyle={styles.content}>
        {groupedScreens().map(({ group, items }) => (
          <View key={group} style={styles.group}>
            <Text style={styles.groupTitle}>{group}</Text>
            {items.map((screen) => (
              <Link
                key={screen.path}
                href={screen.path as never}
                style={[styles.row, !screen.built && styles.rowUnbuilt]}
              >
                <Text style={styles.rowLabel}>{screen.label}</Text>
                <Text style={styles.rowPath}>{screen.path}</Text>
              </Link>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.lg },
  group: { gap: spacing.sm },
  groupTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  row: {
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  rowUnbuilt: { opacity: 0.45 },
  rowLabel: { fontSize: 16, fontWeight: '600', color: colors.text },
  rowPath: { fontSize: 13, color: colors.textMuted },
});
