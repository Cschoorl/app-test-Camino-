import { Stack, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { builtCount, groupedScreens } from '../../src/screenIndex';
import { alpha, colors, fonts, gutter } from '../../src/theme/tokens';

/**
 * Developer screen index: jump straight to any screen without walking the flow.
 * Screens that are still stubs are marked, so gaps in the sitemap stay visible.
 */
export default function ScreenIndex() {
  const router = useRouter();
  const { built, total } = builtCount();

  return (
    <SafeAreaView style={styles.safe}>
      <Stack.Screen options={{ headerShown: true, title: 'Alle schermen' }} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.summary}>
          {built} van {total} schermen gebouwd
        </Text>

        {groupedScreens().map(({ group, items }) => (
          <View key={group} style={styles.group}>
            <Text style={styles.groupTitle}>{group}</Text>
            {items.map((screen) => (
              <Pressable
                key={screen.path}
                onPress={() => router.push(screen.path as never)}
                style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
              >
                <View style={styles.rowMain}>
                  <Text style={styles.rowLabel}>{screen.label}</Text>
                  <Text style={styles.rowPath}>{screen.path}</Text>
                </View>
                <View style={[styles.tag, screen.built && styles.tagBuilt]}>
                  <Text style={[styles.tagText, screen.built && styles.tagTextBuilt]}>
                    {screen.built ? 'gebouwd' : screen.figmaNode ?? 'geen design'}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.cream },
  content: { padding: gutter, gap: 28 },
  summary: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: alpha.inkMuted,
  },
  group: { gap: 8 },
  groupTitle: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 11,
    color: alpha.inkMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: alpha.inkHairline,
  },
  rowPressed: { opacity: 0.6 },
  rowMain: { flex: 1, gap: 2 },
  rowLabel: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 15,
    color: colors.ink,
  },
  rowPath: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: alpha.inkMuted,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: alpha.inkHairline,
  },
  tagBuilt: { backgroundColor: colors.lime },
  tagText: {
    fontFamily: fonts.body,
    fontSize: 10,
    color: alpha.inkMuted,
  },
  tagTextBuilt: { color: colors.ink },
});
