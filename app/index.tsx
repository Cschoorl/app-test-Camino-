import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, radius, spacing } from '../src/theme/tokens';

/**
 * Placeholder entry screen. Replaced by the first real screen from the Figma
 * file; it exists so the router has a working root while the app is scaffolded.
 */
export default function Home() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Camino</Text>
        <Text style={styles.body}>
          Scaffold staat klaar. Schermen worden hier toegevoegd zodra de Figma-designs
          gekoppeld zijn.
        </Text>
        <Link href="/dev/screens" style={styles.link}>
          Bekijk alle schermen
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, padding: spacing.lg, gap: spacing.md, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: '700', color: colors.text },
  body: { fontSize: 16, color: colors.textMuted, lineHeight: 24 },
  link: {
    marginTop: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.primary,
    color: colors.primaryText,
    borderRadius: radius.md,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    overflow: 'hidden',
  },
});
