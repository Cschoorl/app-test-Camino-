import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Field } from '../src/components/Field';
import { FigmaImage } from '../src/components/FigmaImage';
import { Pill } from '../src/components/Pill';
import { colors, fonts, gutter } from '../src/theme/tokens';

/**
 * Onboarding v2 (Figma node 81:553).
 *
 * Four optional-but-one questions over the gradient hero, with "Verder" and
 * "Sla over" side by side and a skip link in the top right.
 */
export default function OnboardingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = Dimensions.get('window');

  const [naam, setNaam] = useState('');
  const [geboortedatum, setGeboortedatum] = useState('');
  const [dagelijksLeven, setDagelijksLeven] = useState('');
  const [voorkeur, setVoorkeur] = useState('');

  const verder = () => router.push('/disclaimer');

  return (
    <View style={styles.screen}>
      <View style={styles.hero} pointerEvents="none">
        <FigmaImage
          name="onboarding/gradient-hero"
          width={width + 340}
          height={1288}
          label="Gradient hero"
          resizeMode="cover"
        />
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={[styles.content, { paddingTop: insets.top + 130 }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.skipTop} onPress={verder}>
            Sla over
          </Text>

          <View style={[styles.card, { paddingBottom: insets.bottom + 40 }]}>
            <Text style={styles.eyebrow}>Even kennismaken</Text>
            <Text style={styles.title}>Vertel ons kort{'\n'}wie je bent</Text>

            <View style={styles.fields}>
              <Field
                label="Wat is je naam?"
                placeholder="Jan"
                value={naam}
                onChangeText={setNaam}
                required
              />
              <Field
                label="Wat is je geboortedatum?"
                placeholder="12-10-2004"
                value={geboortedatum}
                onChangeText={setGeboortedatum}
              />
              <Field
                label="Wat doe je in het dagelijks leven?"
                placeholder="Sporten, lezen ..."
                value={dagelijksLeven}
                onChangeText={setDagelijksLeven}
              />
              <Field
                label="Lees, kijk of luister je liever?"
                placeholder="Ik lees liever ..."
                value={voorkeur}
                onChangeText={setVoorkeur}
              />
            </View>

            <View style={styles.actions}>
              <Pill label="Verder" onPress={verder} style={styles.verder} />
              <Pill label="Sla over" onPress={verder} style={styles.slaOver} />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white },
  flex: { flex: 1 },
  hero: { position: 'absolute', top: -50, left: -210, right: 0 },
  content: { paddingBottom: 0 },
  skipTop: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
    color: colors.ink,
    textAlign: 'right',
    paddingHorizontal: gutter,
    paddingBottom: 18,
  },
  card: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: 27,
    borderTopRightRadius: 27,
    paddingHorizontal: gutter,
    paddingTop: 44,
    minHeight: 771,
  },
  eyebrow: {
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
  fields: { marginTop: 32, gap: 18 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 40 },
  verder: { flex: 199 },
  slaOver: { flex: 102 },
});
