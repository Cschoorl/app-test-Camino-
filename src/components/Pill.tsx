import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

import { colors, fonts, radius } from '../theme/tokens';

type Props = {
  label: string;
  onPress?: () => void;
  /** "primary" is the lime fill; "outline" is the bordered cream variant. */
  variant?: 'primary' | 'outline';
  style?: ViewStyle;
};

/**
 * The pill button from the designs: 300x46 with a 23pt radius, lime for the
 * primary action and a cream fill with an ink border for secondary ones.
 */
export function Pill({ label, onPress, variant = 'primary', style }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.base,
        variant === 'primary' ? styles.primary : styles.outline,
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 46,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  primary: { backgroundColor: colors.lime },
  outline: {
    backgroundColor: colors.cream,
    borderWidth: 1,
    borderColor: colors.ink,
  },
  pressed: { opacity: 0.75 },
  label: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
    color: colors.ink,
  },
});
