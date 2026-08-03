import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { alpha, colors, fonts, gutter } from '../src/theme/tokens';

/**
 * Instellingen v2 (Figma node 85:553).
 *
 * A coral header behind the cream card, with consent toggles and account rows.
 */
export default function InstellingenScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [weerbericht, setWeerbericht] = useState(true);
  const [bewaren, setBewaren] = useState(true);
  const [analytics, setAnalytics] = useState(false);

  const toggles: { label: string; value: boolean; onChange: (v: boolean) => void }[] = [
    { label: 'Meedoen aan het weerbericht', value: weerbericht, onChange: setWeerbericht },
    { label: 'Check-ins bewaren, niet herleidbaar', value: bewaren, onChange: setBewaren },
    { label: 'Analytics-events delen', value: analytics, onChange: setAnalytics },
  ];

  const accountRows: { label: string; onPress: () => void }[] = [
    { label: 'Naam en e-mail', onPress: () => router.push('/onboarding') },
    { label: 'Mijn gegevens verwijderen', onPress: () => router.push('/voorwaarden') },
  ];

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 150 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.card, { paddingBottom: insets.bottom + 60 }]}>
          <Text style={styles.eyebrow}>Instellingen</Text>
          <Text style={styles.title}>Jouw voorkeuren</Text>

          <Text style={styles.sectionLabel}>Toestemming</Text>
          {toggles.map((toggle) => (
            <View key={toggle.label} style={styles.row}>
              <Text style={styles.rowLabel}>{toggle.label}</Text>
              <Switch
                value={toggle.value}
                onValueChange={toggle.onChange}
                accessibilityLabel={toggle.label}
                trackColor={{ false: colors.white, true: colors.lime }}
                thumbColor={toggle.value ? colors.ink : colors.white}
                ios_backgroundColor={colors.white}
              />
            </View>
          ))}

          <Text style={styles.sectionLabel}>Account</Text>
          {accountRows.map((row) => (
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
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  /** The coral "Kleurblok" sits behind the card as the screen background. */
  screen: { flex: 1, backgroundColor: colors.coral },
  content: { paddingBottom: 0 },
  card: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    paddingHorizontal: gutter,
    paddingTop: 44,
    minHeight: 660,
  },
  eyebrow: {
    fontFamily: fonts.displayItalic,
    fontSize: 24,
    color: colors.ink,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 30,
    color: colors.ink,
    marginTop: 6,
  },
  sectionLabel: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 10,
    color: alpha.inkMuted,
    marginTop: 30,
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(22, 22, 21, 0.14)',
  },
  rowPressed: { opacity: 0.55 },
  rowLabel: {
    flex: 1,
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
