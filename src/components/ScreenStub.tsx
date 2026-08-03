import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { alpha, colors, fonts, gutter } from '../theme/tokens';
import { Pill } from './Pill';

type Props = {
  title: string;
  /** Figma node this screen will be built from, e.g. "81:553". */
  figmaNode?: string;
  /** Why the screen is not built yet, when there is no design for it. */
  note?: string;
  links?: { label: string; href: string }[];
};

/**
 * Stand-in for a screen that is routed but not yet designed or built. It keeps
 * the navigation graph complete and testable, and states plainly what is
 * missing rather than pretending to be finished UI.
 */
export function ScreenStub({ title, figmaNode, note, links = [] }: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 140 },
      ]}
    >
      <Text style={styles.title}>{title}</Text>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>
          {figmaNode ? `Nog te bouwen · Figma ${figmaNode}` : 'Nog geen design'}
        </Text>
      </View>
      {note && <Text style={styles.note}>{note}</Text>}

      {links.length > 0 && (
        <View style={styles.links}>
          {links.map((link) => (
            <Pill
              key={link.href}
              label={link.label}
              variant="outline"
              onPress={() => router.push(link.href as never)}
            />
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { paddingHorizontal: gutter, gap: 16 },
  title: {
    fontFamily: fonts.display,
    fontSize: 32,
    lineHeight: 38,
    color: colors.ink,
  },
  badge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: alpha.inkFaint,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  badgeText: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: alpha.inkMuted,
  },
  note: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 24,
    color: colors.ink,
  },
  links: { gap: 12, marginTop: 16 },
});
