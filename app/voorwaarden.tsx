import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Dimensions, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FigmaImage } from '../src/components/FigmaImage';
import { Pill } from '../src/components/Pill';
import { colors, fonts, gutter } from '../src/theme/tokens';

/**
 * Algemene voorwaarden v2 (Figma node 82:553).
 *
 * The terms summary over the gradient hero, followed by a teal block with the
 * two optional consent choices and the accept button.
 */
export default function VoorwaardenScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = Dimensions.get('window');

  const [weerbericht, setWeerbericht] = useState(false);
  const [bewaren, setBewaren] = useState(false);

  const choices: { label: string; value: boolean; onToggle: () => void }[] = [
    {
      label: 'Ik doe mee aan het collectieve weerbericht, anoniem.',
      value: weerbericht,
      onToggle: () => setWeerbericht((v) => !v),
    },
    {
      label:
        'Mijn check-ins mogen bewaard worden voor het collectieve beeld, niet herleidbaar tot mij.',
      value: bewaren,
      onToggle: () => setBewaren((v) => !v),
    },
  ];

  return (
    <View style={styles.screen}>
      <View style={styles.hero} pointerEvents="none">
        <FigmaImage
          name="voorwaarden/gradient-hero"
          width={width + 100}
          height={889}
          label="Gradient hero"
          resizeMode="cover"
        />
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 150 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text style={styles.eyebrow}>Voordat je begint</Text>
          <Text style={styles.title}>Algemene{'\n'}voorwaarden</Text>
          <Text style={styles.body}>
            Door verder te gaan, ga je akkoord met de Algemene Voorwaarden en het
            Privacybeleid van MIND.
          </Text>
        </View>

        <View style={[styles.consentBlock, { paddingBottom: insets.bottom + 40 }]}>
          <Text style={styles.consentTitle}>Nog twee keuzes</Text>
          <Text style={styles.consentNote}>
            Optioneel. Je kunt dit later altijd aanpassen of intrekken.
          </Text>

          <View style={styles.choices}>
            {choices.map((choice) => (
              <Pressable
                key={choice.label}
                onPress={choice.onToggle}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: choice.value }}
                style={styles.choice}
              >
                <View style={[styles.checkbox, choice.value && styles.checkboxChecked]}>
                  {choice.value && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={styles.choiceLabel}>{choice.label}</Text>
              </Pressable>
            ))}
          </View>

          <Pill
            label="Akkoord & doorgaan"
            onPress={() => router.push('/disclaimer')}
            style={styles.accept}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white },
  hero: { position: 'absolute', top: -160, left: -50, right: 0 },
  content: { paddingBottom: 0 },
  card: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: 27,
    borderTopRightRadius: 27,
    paddingHorizontal: gutter,
    paddingTop: 44,
    paddingBottom: 40,
  },
  eyebrow: {
    fontFamily: fonts.displayItalic,
    fontSize: 24,
    color: colors.ink,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 36,
    lineHeight: 42,
    color: colors.ink,
    marginTop: 6,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 23,
    color: colors.ink,
    marginTop: 22,
  },
  consentBlock: {
    backgroundColor: colors.weather,
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    paddingHorizontal: gutter,
    paddingTop: 34,
  },
  consentTitle: {
    fontFamily: fonts.displayItalic,
    fontSize: 22,
    color: colors.ink,
  },
  consentNote: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 10,
    color: colors.ink,
    marginTop: 8,
  },
  choices: { marginTop: 24, gap: 18 },
  choice: { flexDirection: 'row', alignItems: 'flex-start', gap: 14 },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: colors.ink,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: { backgroundColor: colors.lime },
  checkmark: { fontSize: 13, color: colors.ink, lineHeight: 16 },
  choiceLabel: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 19,
    color: colors.ink,
  },
  accept: { marginTop: 32 },
});
