import { useRouter } from 'expo-router';
import { Dimensions, Linking, StyleSheet, Text, View } from 'react-native';

import { FigmaImage } from '../src/components/FigmaImage';
import { Pill } from '../src/components/Pill';
import { colors, fonts } from '../src/theme/tokens';

const MIND_HULPLIJN = 'https://wijzijnmind.nl/hulplijnen';

/**
 * Disclaimer v2 (Figma node 83:553).
 *
 * A card centred over a scrimmed gradient, shown before the user reaches the
 * app proper. Presented as a modal by the root stack.
 */
export default function DisclaimerScreen() {
  const router = useRouter();
  const { width } = Dimensions.get('window');

  return (
    <View style={styles.screen}>
      <View style={styles.background} pointerEvents="none">
        <FigmaImage
          name="disclaimer/gradient-achtergrond"
          width={width + 100}
          height={889}
          label="Gradient achtergrond"
          resizeMode="cover"
        />
      </View>
      <View style={styles.scrim} pointerEvents="none" />

      <View style={styles.centre}>
        <View style={styles.card}>
          <Text style={styles.title}>Belangrijk</Text>
          <Text style={styles.body}>
            Deze app biedt informatie en ondersteuning, maar vervangt geen professionele
            hulp of behandeling.
          </Text>
          <Text style={styles.body}>
            Heb je hulp of persoonlijk advies nodig? Neem dan contact op met de MIND
            Hulplijn.
          </Text>

          <View style={styles.actions}>
            <Pill label="Begrepen" onPress={() => router.replace('/(tabs)/dashboard')} />
            <Pill
              label="Naar de MIND Hulplijn"
              variant="outline"
              onPress={() => Linking.openURL(MIND_HULPLIJN)}
            />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white },
  background: { position: 'absolute', top: -15, left: -50, right: 0 },
  scrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(22, 22, 21, 0.35)',
  },
  centre: { flex: 1, justifyContent: 'center', paddingHorizontal: 24 },
  card: {
    backgroundColor: colors.cream,
    borderRadius: 34,
    paddingHorizontal: 34,
    paddingVertical: 46,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 36,
    color: colors.ink,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 23.25,
    color: colors.ink,
    marginTop: 16,
  },
  actions: { marginTop: 34, gap: 12 },
});
