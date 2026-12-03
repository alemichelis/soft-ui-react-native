import React from 'react';
import {Pressable, StyleProp, StyleSheet, ViewStyle} from 'react-native';
import {Ionicons} from '@expo/vector-icons';

import {colors, hitSlop, shadows} from '../theme';

interface IconButtonProps {
  icon: keyof typeof Ionicons.glyphMap;
  accessibilityLabel: string;
  onPress?: () => void;
  /** `glass` sits on top of photos, `surface` on plain backgrounds. */
  variant?: 'glass' | 'surface';
  iconColor?: string;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

const IconButton = ({
  icon,
  accessibilityLabel,
  onPress,
  variant = 'surface',
  iconColor = colors.text,
  size = 40,
  style,
}: IconButtonProps) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={accessibilityLabel}
    hitSlop={hitSlop}
    onPress={onPress}
    style={({pressed}) => [
      styles.base,
      {width: size, height: size, borderRadius: size / 2},
      variant === 'glass' ? styles.glass : styles.surface,
      pressed && styles.pressed,
      style,
    ]}>
    <Ionicons name={icon} size={Math.round(size * 0.5)} color={iconColor} />
  </Pressable>
);

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  glass: {
    backgroundColor: colors.glass,
    ...shadows.sm,
  },
  surface: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: {
    opacity: 0.7,
    transform: [{scale: 0.96}],
  },
});

export default IconButton;
