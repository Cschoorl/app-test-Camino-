import {
  Image,
  ImageResizeMode,
  ImageStyle,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';

import { alpha } from '../theme/tokens';
import { figmaAssets } from '../assets/registry';

type Props = {
  /** Key into the Figma asset registry, e.g. "nav/home". */
  name: string;
  /** Exact width from the Figma frame. */
  width: number;
  /** Exact height from the Figma frame. */
  height: number;
  /** Short label shown while the artwork is still missing. */
  label?: string;
  resizeMode?: ImageResizeMode;
  style?: StyleProp<ImageStyle & ViewStyle>;
};

/**
 * Renders an image exported from Figma, falling back to a labelled outline of
 * the exact same size while the artwork is missing. Keeping the box identical
 * either way means layouts do not shift once the real assets land.
 */
export function FigmaImage({
  name,
  width,
  height,
  label,
  resizeMode = 'contain',
  style,
}: Props) {
  const source = figmaAssets[name];

  if (source !== undefined) {
    return (
      <Image
        source={source}
        style={[{ width, height }, style]}
        resizeMode={resizeMode}
        accessibilityIgnoresInvertColors
      />
    );
  }

  return (
    <View style={[styles.placeholder, { width, height }, style]}>
      <Text style={styles.label} numberOfLines={2}>
        {label ?? name}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    borderWidth: 1,
    borderColor: alpha.inkFaint,
    borderStyle: 'dashed',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 2,
  },
  label: {
    fontSize: 7,
    lineHeight: 9,
    textAlign: 'center',
    color: alpha.inkMuted,
  },
});
