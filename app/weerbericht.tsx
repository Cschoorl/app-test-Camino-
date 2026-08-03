import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FigmaImage } from '../src/components/FigmaImage';
import { alpha, colors, fonts, gutter } from '../src/theme/tokens';

/**
 * Weerbericht vragenlijst (Figma node 179:8358).
 *
 * Three questions, each answered by picking one chip. The design is still in
 * progress: only the first chip of the first question carries a label
 * ("Flink wat wind"), so the remaining chips are rendered empty exactly as
 * drawn, awaiting their copy.
 */
type Question = {
  id: string;
  prompt: string;
  /** Empty strings are chips that have no label in the design yet. */
  options: string[];
  /** The single wide chip of the last question spans the full row. */
  wide?: boolean;
};

const QUESTIONS: Question[] = [
  {
    id: 'weer',
    prompt: 'Hoe is je weer vandaag?',
    options: ['', '', 'Flink wat wind'],
  },
  {
    id: 'beweging',
    prompt: 'Hoeveel beweging zit er vandaag in je dag?',
    options: ['', '', ''],
  },
  {
    id: 'tempo',
    prompt: 'Hoe voelt je tempo?',
    options: [''],
    wide: true,
  },
];

export default function WeerberichtScreen() {
  const insets = useSafeAreaInsets();
  const [answers, setAnswers] = useState<Record<string, number>>({});

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 150 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.card, { paddingBottom: insets.bottom + 60 }]}>
          <View style={styles.header}>
            <View style={styles.headerText}>
              <Text style={styles.eyebrow}>Check-in</Text>
              <Text style={styles.title}>Jouw weerbericht</Text>
            </View>
            <FigmaImage
              name="weerbericht/illustratie"
              width={74.73}
              height={122.05}
              label="Illustratie"
              style={styles.illustration}
            />
          </View>

          {QUESTIONS.map((question) => (
            <View key={question.id} style={styles.question}>
              <Text style={styles.prompt}>{question.prompt}</Text>
              <View style={styles.chips}>
                {question.options.map((option, index) => {
                  const selected = answers[question.id] === index;
                  return (
                    <Pressable
                      key={`${question.id}-${index}`}
                      onPress={() =>
                        setAnswers((prev) => ({ ...prev, [question.id]: index }))
                      }
                      accessibilityRole="radio"
                      accessibilityState={{ selected }}
                      accessibilityLabel={option || `${question.prompt} — optie ${index + 1}`}
                      style={[
                        styles.chip,
                        question.wide && styles.chipWide,
                        selected && styles.chipSelected,
                      ]}
                    >
                      {option ? <Text style={styles.chipLabel}>{option}</Text> : null}
                    </Pressable>
                  );
                })}
              </View>
            </View>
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
  header: { flexDirection: 'row', alignItems: 'flex-start' },
  headerText: { flex: 1 },
  illustration: { marginTop: -92 },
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
  question: { marginTop: 30 },
  prompt: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
    color: colors.ink,
    textAlign: 'center',
  },
  chips: { flexDirection: 'row', gap: 10, marginTop: 12 },
  chip: {
    flex: 1,
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: colors.ink,
    backgroundColor: '#FDFDF6',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  chipWide: { flex: 1 },
  chipSelected: { backgroundColor: colors.lime },
  chipLabel: {
    fontFamily: fonts.body,
    fontSize: 10,
    color: alpha.inkMuted,
    textAlign: 'center',
  },
});
