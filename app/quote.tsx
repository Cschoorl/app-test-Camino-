import { Share, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FigmaImage } from '../src/components/FigmaImage';
import { Pill } from '../src/components/Pill';
import { colors, fonts, gutter } from '../src/theme/tokens';

const QUOTE = 'Het lijkt altijd onmogelijk, totdat het gedaan is.';
const AUTHOR = 'Nelson Mandela';

/**
 * Dagelijkse quote v2 (Figma node 92:636).
 *
 * The quote of the day on its own warm-yellow screen, with a share action.
 */
export default function QuoteScreen() {
  const insets = useSafeAreaInsets();

  const deel = () => {
    Share.share({ message: `“${QUOTE}” — ${AUTHOR}` });
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 60 }]}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Quote van vandaag</Text>
          <View style={styles.dot} />
        </View>

        <FigmaImage
          name="icon/quote-mark-large"
          width={76}
          height={54}
          label="Quote-mark"
          style={styles.quoteMark}
        />

        <Text style={styles.quote}>{QUOTE}</Text>
        <Text style={styles.author}>{AUTHOR}</Text>

        <Pill label="Deel de quote" onPress={deel} style={styles.share} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.quote,
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: colors.cream,
    borderRadius: 34,
    paddingHorizontal: gutter - 12,
    paddingTop: 30,
    paddingBottom: 34,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eyebrow: {
    fontFamily: fonts.displayItalic,
    fontSize: 20,
    color: colors.ink,
  },
  dot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.quote,
  },
  quoteMark: { marginTop: 26 },
  quote: {
    fontFamily: fonts.display,
    fontSize: 30,
    lineHeight: 42,
    color: colors.ink,
    marginTop: 20,
  },
  author: {
    fontFamily: fonts.body,
    fontSize: 10,
    color: colors.ink,
    marginTop: 18,
  },
  share: { marginTop: 26, marginHorizontal: 16 },
});
