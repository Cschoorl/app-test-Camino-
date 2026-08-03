import { useRouter } from 'expo-router';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FigmaImage } from '../src/components/FigmaImage';
import { Pill } from '../src/components/Pill';
import { colors, fonts, gutter } from '../src/theme/tokens';

/**
 * Inlogscherm v2 (Figma node 79:553).
 *
 * A full-bleed gradient hero with a cream card floating over its lower half,
 * holding the greeting, the sign-in options and the legal note.
 */
export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = Dimensions.get('window');

  return (
    <View style={styles.screen}>
      {/* Gradient hero: 500x1048 in Figma, anchored past the left and top edges. */}
      <View style={styles.hero} pointerEvents="none">
        <FigmaImage
          name="login/gradient-hero"
          width={width + 100}
          height={1048}
          label="Gradient hero"
          resizeMode="cover"
          style={styles.heroImage}
        />
      </View>

      <View style={[styles.card, { paddingBottom: insets.bottom + 24 }]}>
        <Text style={styles.greeting}>Goedemorgen</Text>
        <Text style={styles.title}>Een klein moment{'\n'}voor jezelf.</Text>
        <Text style={styles.subtitle}>Een moment voor jezelf kan veel doen.</Text>

        <View style={styles.actions}>
          <Pill label="Log in met e-mail" onPress={() => router.push('/onboarding')} />
          <Text style={styles.divider}>Of login met</Text>
          <Pill
            label="Continue with Google"
            variant="outline"
            onPress={() => router.push('/onboarding')}
          />
          <Pill
            label="Continue with Apple"
            variant="outline"
            onPress={() => router.push('/onboarding')}
            style={styles.applePill}
          />
        </View>

        <Text style={styles.legal}>
          Door verder te gaan, ga je akkoord met de{' '}
          <Text style={styles.legalLink} onPress={() => router.push('/voorwaarden')}>
            Algemene Voorwaarden
          </Text>{' '}
          en het{' '}
          <Text style={styles.legalLink} onPress={() => router.push('/voorwaarden')}>
            Privacybeleid
          </Text>{' '}
          van MIND.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white },
  hero: { position: 'absolute', top: -160, left: -50, right: 0 },
  heroImage: { borderRadius: 0 },
  card: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.cream,
    borderTopLeftRadius: 27,
    borderTopRightRadius: 27,
    paddingHorizontal: gutter,
    paddingTop: 44,
  },
  greeting: {
    fontFamily: fonts.displayItalic,
    fontSize: 24,
    color: colors.ink,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 36,
    lineHeight: 40,
    color: colors.ink,
    marginTop: 6,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 24,
    color: colors.ink,
    marginTop: 16,
  },
  actions: { marginTop: 32, gap: 12, alignItems: 'stretch' },
  divider: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 10,
    color: colors.ink,
    textAlign: 'center',
    marginTop: 10,
  },
  applePill: { marginTop: 0 },
  legal: {
    fontFamily: fonts.body,
    fontSize: 11,
    lineHeight: 15.4,
    color: colors.ink,
    textAlign: 'center',
    marginTop: 24,
  },
  legalLink: {
    fontFamily: fonts.body,
    fontSize: 11,
    lineHeight: 15.4,
    color: colors.ink,
    textDecorationLine: 'underline',
  },
});
