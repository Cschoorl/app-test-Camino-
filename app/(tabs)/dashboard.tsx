import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Dimensions, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FigmaImage } from '../../src/components/FigmaImage';
import { Pill } from '../../src/components/Pill';
import { nationalForecast, weatherOptions, WeatherType } from '../../src/data/weather';
import { alpha, colors, fonts, gutter } from '../../src/theme/tokens';

/**
 * Dashboard v2 (Figma node 90:555) — the Home tab.
 *
 * Scrolls through the greeting over the gradient hero, the quote of the day,
 * the weather check-in and the anonymised national forecast.
 */
export default function DashboardScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = Dimensions.get('window');
  const [picked, setPicked] = useState<WeatherType | null>(null);

  return (
    <View style={styles.screen}>
      <View style={styles.hero} pointerEvents="none">
        <FigmaImage
          name="dashboard/gradient-hero"
          width={width + 100}
          height={889}
          label="Gradient hero"
          resizeMode="cover"
        />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 210 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text style={styles.greeting}>Goedemorgen Caesar</Text>

          <View style={styles.titleRow}>
            <Text style={styles.title}>Hoe is je{'\n'}weer vandaag?</Text>
            <FigmaImage name="icon/sparkle" width={36.36} height={38.39} label="Sparkle" />
          </View>

          {/* Quote van vandaag */}
          <View style={styles.quoteCard}>
            <View style={styles.quoteMarks}>
              <FigmaImage name="icon/quote-mark" width={18.78} height={31.14} label="&ldquo;" />
              <FigmaImage name="icon/quote-mark" width={18.78} height={31.14} label="&ldquo;" />
            </View>
            <Text style={styles.quoteText}>
              Het lijkt altijd onmogelijk, totdat het gedaan is.
            </Text>
            <Text style={styles.quoteAuthor}>Nelson Mandela</Text>
          </View>

          {/* Check-in kaart */}
          <View style={styles.checkInCard}>
            {weatherOptions.map((option) => {
              const active = picked === option.id;
              return (
                <Pressable
                  key={option.id}
                  onPress={() => setPicked(option.id)}
                  accessibilityRole="button"
                  accessibilityState={active ? { selected: true } : {}}
                  style={[styles.weatherTile, active && styles.weatherTileActive]}
                >
                  <FigmaImage
                    name={`weather/${option.id}`}
                    width={option.iconWidth}
                    height={option.iconHeight}
                    label={option.label}
                  />
                  <Text style={styles.weatherLabel}>{option.label}</Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.eyebrow}>Vandaag · 1 minuut</Text>
          <Text style={styles.sectionTitle}>Even kijken hoe het gaat.</Text>
          <Text style={styles.body}>
            Kies het weertype dat het dichtst bij je gevoel van vandaag komt. Eén tik, meer
            is het niet.
          </Text>

          <Pill
            label="Doe de check-in"
            onPress={() => router.push('/(tabs)/checkin')}
            style={styles.centeredPill}
          />
        </View>

        {/* Blok / weerbericht van Nederland */}
        <View style={[styles.weatherBlock, { paddingBottom: insets.bottom + 130 }]}>
          <View style={styles.titleRow}>
            <Text style={styles.weatherBlockTitle}>Het weerbericht van{'\n'}Nederland</Text>
            <FigmaImage name="icon/sparkle" width={36.36} height={38.39} label="Sparkle" />
          </View>
          <Text style={styles.weatherBlockBody}>
            Zo staat het er vandaag voor bij iedereen die de check-in deed, anoniem.
          </Text>

          <View style={styles.forecastRow}>
            {nationalForecast.map((item) => (
              <View key={item.id} style={styles.forecastItem}>
                <FigmaImage
                  name={`weather/${item.id}`}
                  width={40}
                  height={37}
                  label={item.label}
                />
                <Text style={styles.forecastPercentage}>{item.percentage}%</Text>
                <Text style={styles.forecastLabel}>{item.label}</Text>
              </View>
            ))}
          </View>

          <Pill
            label="Bekijk het weerbericht"
            onPress={() => router.push('/weerbericht')}
            style={styles.centeredPill}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  hero: { position: 'absolute', top: -160, left: -50, right: 0 },
  scroll: { flex: 1 },
  content: { paddingBottom: 0 },
  card: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: 27,
    borderTopRightRadius: 27,
    paddingHorizontal: gutter,
    paddingTop: 42,
  },
  greeting: {
    fontFamily: fonts.displayItalic,
    fontSize: 20,
    color: colors.ink,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 6,
  },
  title: {
    flex: 1,
    fontFamily: fonts.display,
    fontSize: 34,
    lineHeight: 42,
    color: colors.ink,
  },
  quoteCard: {
    backgroundColor: colors.quote,
    borderRadius: 34,
    padding: 26,
    marginTop: 30,
  },
  quoteMarks: { flexDirection: 'row', gap: 8 },
  quoteText: {
    fontFamily: fonts.displayItalic,
    fontSize: 20,
    lineHeight: 27,
    color: colors.ink,
    marginTop: 10,
  },
  quoteAuthor: {
    fontFamily: fonts.body,
    fontSize: 10,
    color: colors.ink,
    marginTop: 14,
  },
  checkInCard: {
    backgroundColor: colors.checkIn,
    borderRadius: 28,
    marginTop: 44,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 11,
  },
  weatherTile: {
    flex: 1,
    height: 96,
    borderRadius: 22,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  weatherTileActive: { borderColor: colors.ink },
  weatherLabel: {
    fontFamily: fonts.body,
    fontSize: 10,
    color: colors.ink,
  },
  eyebrow: {
    fontFamily: fonts.body,
    fontSize: 10,
    color: alpha.inkMuted,
    marginTop: 52,
  },
  sectionTitle: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.ink,
    marginTop: 12,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 24,
    color: colors.ink,
    marginTop: 12,
  },
  centeredPill: { alignSelf: 'center', marginTop: 28, paddingHorizontal: 32 },
  weatherBlock: {
    backgroundColor: colors.weather,
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    marginTop: 56,
    paddingHorizontal: gutter,
    paddingTop: 44,
  },
  weatherBlockTitle: {
    flex: 1,
    fontFamily: fonts.displayItalic,
    fontSize: 24,
    lineHeight: 30,
    color: colors.ink,
  },
  weatherBlockBody: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 22,
    color: colors.ink,
    marginTop: 16,
  },
  forecastRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 46,
  },
  forecastItem: { flex: 1, alignItems: 'flex-start', gap: 10 },
  forecastPercentage: {
    fontFamily: fonts.display,
    fontSize: 24,
    color: colors.ink,
  },
  forecastLabel: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.ink,
    marginTop: -6,
  },
});
