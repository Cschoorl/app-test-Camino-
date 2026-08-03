import { useRouter } from 'expo-router';
import { Dimensions, Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FigmaImage } from '../src/components/FigmaImage';
import { Pill } from '../src/components/Pill';
import { alpha, colors, fonts, gutter } from '../src/theme/tokens';

const MIND_HULPLIJN = 'https://wijzijnmind.nl/hulplijnen';

const TIPS = [
  { id: 'tip-1', label: 'Label' },
  { id: 'tip-2', label: 'Label' },
  { id: 'tip-3', label: 'Label' },
];

/**
 * Overzichtspagina (Figma node 137:1105).
 *
 * An alternative, longer home layout: check-in prompt, the national mental
 * weather, the quote of the day, a tips carousel and the MIND helpline card.
 */
export default function OverzichtScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = Dimensions.get('window');

  return (
    <View style={styles.screen}>
      <View style={styles.hero} pointerEvents="none">
        <FigmaImage
          name="overzicht/gradient-hero"
          width={width + 100}
          height={889}
          label="Gradient hero"
          resizeMode="cover"
        />
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroText}>
          <Text style={styles.greeting}>Goedemorgen,{'\n'}Maria</Text>
          <Text style={styles.heroSub}>Hoe is je weer vandaag?</Text>
        </View>

        <View style={[styles.card, { paddingBottom: insets.bottom + 60 }]}>
          {/* Even inchecken? */}
          <View style={styles.checkInSection}>
            <View style={styles.checkInText}>
              <Text style={styles.sectionTitle}>Even inchecken?</Text>
              <Text style={styles.eyebrow}>Neem een momentje voor jezelf</Text>
              <Text style={styles.body}>
                Kies het weer dat vandaag het best past. Jouw check-in telt mee in het
                mentale weerbericht van Nederland.
              </Text>
            </View>
            <FigmaImage
              name="overzicht/illustratie-inchecken"
              width={86}
              height={158}
              label="Illustratie"
            />
          </View>
          <Pill
            label="Even inchecken"
            onPress={() => router.push('/weerbericht')}
            style={styles.smallPill}
          />

          {/* Het mentale weer van Nederland */}
          <View style={styles.weatherCard}>
            <Text style={styles.weatherTitle}>Het mentale weer van{'\n'}Nederland</Text>
            <Text style={styles.weatherSub}>Dit weer zien we vandaag het vaakst</Text>

            <View style={styles.weatherRow}>
              <View style={styles.weatherTile}>
                <FigmaImage
                  name="weather/onweer"
                  width={62.55}
                  height={50.53}
                  label="Onweer"
                />
              </View>
              <View style={styles.weatherMeta}>
                <Text style={styles.weatherMetaTitle}>Rustig met wat mist</Text>
                <Text style={styles.weatherMetaValue}>28%</Text>
              </View>
            </View>

            <Text style={styles.weatherFootnote}>Op basis van 1.284 check-ins vandaag</Text>
            <Pill
              label="Bekijk het hele weerbericht →"
              onPress={() => router.push('/weerbericht')}
              style={styles.weatherPill}
            />
          </View>

          {/* Quote van vandaag */}
          <View style={styles.quoteCard}>
            <FigmaImage
              name="icon/quote-mark-large"
              width={62}
              height={49.94}
              label="Quote-mark"
            />
            <Text style={styles.quoteText}>
              Het lijkt altijd onmogelijk, totdat het gedaan is.
            </Text>
          </View>

          {/* Tips */}
          <View style={styles.tipsSection}>
            <Text style={styles.eyebrow}>Aanbevolen</Text>
            <Text style={styles.sectionTitle}>Tips</Text>
            <View style={styles.tipsRow}>
              {TIPS.map((tip) => (
                <View key={tip.id} style={styles.tip}>
                  <View style={styles.tipThumb}>
                    <FigmaImage
                      name={`overzicht/${tip.id}`}
                      width={44}
                      height={44}
                      label="Tip"
                    />
                  </View>
                  <Text style={styles.tipLabel}>{tip.label}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* MIND Hulplijn */}
          <View style={styles.hulplijnCard}>
            <View style={styles.hulplijnText}>
              <Text style={styles.hulplijnTitle}>MIND Hulplijn</Text>
              <Text style={styles.body}>Kom gratis met onze professionals in contact.</Text>
              <Pill
                label="Kom in contact →"
                onPress={() => Linking.openURL(MIND_HULPLIJN)}
                style={styles.smallPillLeft}
              />
            </View>
            <FigmaImage
              name="overzicht/illustratie-hulplijn"
              width={60.64}
              height={80}
              label="Illustratie"
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white },
  hero: { position: 'absolute', top: -160, left: -50, right: 0 },
  content: { paddingBottom: 0 },
  heroText: { paddingHorizontal: gutter, paddingBottom: 90 },
  greeting: {
    fontFamily: fonts.display,
    fontSize: 36,
    lineHeight: 44,
    color: colors.cream,
  },
  heroSub: {
    fontFamily: fonts.displayItalic,
    fontSize: 16,
    color: colors.cream,
    marginTop: 12,
  },
  card: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: 27,
    borderTopRightRadius: 27,
    paddingHorizontal: 18,
    paddingTop: 40,
  },
  checkInSection: { flexDirection: 'row', gap: 12, paddingHorizontal: 10 },
  checkInText: { flex: 1 },
  sectionTitle: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.ink,
  },
  eyebrow: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 10,
    color: alpha.inkMuted,
    marginTop: 6,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 20,
    color: colors.ink,
    marginTop: 12,
  },
  smallPill: { alignSelf: 'flex-start', height: 41, marginTop: 20, marginLeft: 28 },
  smallPillLeft: { alignSelf: 'flex-start', height: 41, marginTop: 16 },

  weatherCard: {
    backgroundColor: colors.weather,
    borderRadius: 34,
    padding: 30,
    marginTop: 46,
  },
  weatherTitle: {
    fontFamily: fonts.displayItalic,
    fontSize: 22,
    lineHeight: 28,
    color: colors.ink,
  },
  weatherSub: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.ink,
    marginTop: 10,
  },
  weatherRow: { flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 22 },
  weatherTile: {
    width: 96,
    height: 96,
    borderRadius: 22,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weatherMeta: { flex: 1 },
  weatherMetaTitle: {
    fontFamily: fonts.display,
    fontSize: 17,
    lineHeight: 24,
    color: colors.ink,
  },
  weatherMetaValue: {
    fontFamily: fonts.display,
    fontSize: 19,
    color: colors.ink,
    marginTop: 6,
  },
  weatherFootnote: {
    fontFamily: fonts.body,
    fontSize: 8,
    color: colors.ink,
    marginTop: 26,
  },
  weatherPill: { alignSelf: 'center', marginTop: 26, paddingHorizontal: 26 },

  quoteCard: {
    borderRadius: 34,
    borderWidth: 1,
    borderColor: alpha.inkHairline,
    padding: 26,
    marginTop: 26,
    gap: 14,
  },
  quoteText: {
    fontFamily: fonts.display,
    fontSize: 19,
    lineHeight: 27,
    color: colors.ink,
  },

  tipsSection: { marginTop: 40, paddingHorizontal: 10 },
  tipsRow: { flexDirection: 'row', gap: 14, marginTop: 18 },
  tip: { flex: 1, gap: 8 },
  tipThumb: {
    height: 96,
    borderRadius: 18,
    backgroundColor: colors.checkIn,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipLabel: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.ink,
  },

  hulplijnCard: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
    backgroundColor: colors.quote,
    borderRadius: 34,
    padding: 28,
    marginTop: 40,
  },
  hulplijnText: { flex: 1 },
  hulplijnTitle: {
    fontFamily: fonts.display,
    fontSize: 24,
    color: colors.ink,
  },
});
