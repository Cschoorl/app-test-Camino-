import { useRouter } from 'expo-router';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FigmaImage } from '../../src/components/FigmaImage';
import { alpha, colors, fonts, gutter } from '../../src/theme/tokens';

const MIND_HULPLIJN = 'https://wijzijnmind.nl/hulplijnen';

/**
 * Profiel v2 (Figma node 86:553).
 *
 * A lavender header behind the greeting and avatar, two stat cards, and a list
 * of settings rows.
 */
export default function ProfielScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const rows: { label: string; onPress: () => void }[] = [
    { label: 'Instellingen', onPress: () => router.push('/instellingen') },
    { label: 'Privacy en toestemming', onPress: () => router.push('/voorwaarden') },
    { label: 'Naar de MIND Hulplijn', onPress: () => Linking.openURL(MIND_HULPLIJN) },
  ];

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 150 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.card, { paddingBottom: insets.bottom + 140 }]}>
          <View style={styles.header}>
            <View style={styles.headerText}>
              <Text style={styles.eyebrow}>Profiel</Text>
              <Text style={styles.name}>Hoi Caesar</Text>
            </View>
            <FigmaImage name="profiel/avatar" width={72} height={72} label="Avatar" />
          </View>

          <View style={styles.stats}>
            <View style={[styles.statCard, styles.statPlum]}>
              <Text style={[styles.statValue, styles.statValueOnPlum]}>5</Text>
              <Text style={[styles.statLabel, styles.statLabelOnPlum]}>
                check-ins deze week
              </Text>
            </View>
            <View style={[styles.statCard, styles.statQuote]}>
              <Text style={styles.statValue}>3</Text>
              <Text style={styles.statLabel}>challenges afgerond</Text>
            </View>
          </View>

          <View style={styles.rows}>
            {rows.map((row) => (
              <Pressable
                key={row.label}
                onPress={row.onPress}
                accessibilityRole="button"
                style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
              >
                <Text style={styles.rowLabel}>{row.label}</Text>
                <Text style={styles.chevron}>›</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  /** The lavender "Kleurblok" sits behind the card as the screen background. */
  screen: { flex: 1, backgroundColor: colors.checkIn },
  content: { paddingBottom: 0 },
  card: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    paddingHorizontal: gutter,
    paddingTop: 44,
    minHeight: 660,
  },
  header: { flexDirection: 'row', alignItems: 'flex-start', gap: 16 },
  headerText: { flex: 1 },
  eyebrow: {
    fontFamily: fonts.displayItalic,
    fontSize: 24,
    color: colors.ink,
  },
  name: {
    fontFamily: fonts.display,
    fontSize: 36,
    color: colors.ink,
    marginTop: 6,
  },
  stats: { flexDirection: 'row', gap: 12, marginTop: 32 },
  statCard: {
    flex: 1,
    height: 112,
    borderRadius: 28,
    paddingHorizontal: 20,
    paddingVertical: 18,
    justifyContent: 'space-between',
  },
  statPlum: { backgroundColor: colors.plum },
  statQuote: { backgroundColor: colors.quote },
  statValue: {
    fontFamily: fonts.display,
    fontSize: 38,
    color: colors.ink,
  },
  statValueOnPlum: { color: colors.cream },
  statLabel: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 10,
    lineHeight: 13,
    color: colors.ink,
  },
  statLabelOnPlum: { color: colors.cream },
  rows: { marginTop: 34 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(22, 22, 21, 0.14)',
  },
  rowPressed: { opacity: 0.55 },
  rowLabel: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.ink,
  },
  chevron: {
    fontFamily: fonts.body,
    fontSize: 18,
    color: alpha.inkMuted,
  },
});
