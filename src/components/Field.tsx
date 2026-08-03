import { StyleSheet, Text, TextInput, View } from 'react-native';

import { alpha, colors, fonts } from '../theme/tokens';

type Props = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
  /** Appends the asterisk the designs use to mark required fields. */
  required?: boolean;
};

/**
 * The onboarding text field: a centred label above a 50pt pill-shaped input
 * with an ink hairline border (Figma nodes 81:3557 onwards).
 */
export function Field({ label, placeholder, value, onChangeText, required }: Props) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>
        {label}
        {required ? '*' : ''}
      </Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={alpha.inkMuted}
        accessibilityLabel={label}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: 7 },
  label: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 10,
    color: colors.ink,
    textAlign: 'center',
  },
  input: {
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: colors.ink,
    backgroundColor: '#FDFDF6',
    paddingHorizontal: 18,
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.ink,
  },
});
