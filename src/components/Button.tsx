import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import {Ionicons} from '@expo/vector-icons';

import AppText from './AppText';
import {colors, radius, spacing} from '../theme';

type Variant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  icon?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityHint?: string;
}

const VARIANTS: Record<
  Variant,
  {background: string; pressed: string; text: string; border: string}
> = {
  primary: {
    background: colors.primary,
    pressed: colors.primaryPressed,
    text: colors.textOnDark,
    border: colors.primary,
  },
  secondary: {
    background: colors.surface,
    pressed: colors.surfaceMuted,
    text: colors.text,
    border: colors.borderStrong,
  },
  ghost: {
    background: 'transparent',
    pressed: colors.primarySoft,
    text: colors.primary,
    border: 'transparent',
  },
};

const Button = ({
  label,
  onPress,
  variant = 'primary',
  icon,
  disabled,
  loading,
  style,
  accessibilityHint,
}: ButtonProps) => {
  const palette = VARIANTS[variant];
  const inactive = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{disabled: inactive}}
      disabled={inactive}
      onPress={onPress}
      style={({pressed}) => [
        styles.base,
        {
          backgroundColor: pressed ? palette.pressed : palette.background,
          borderColor: palette.border,
        },
        inactive && styles.disabled,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={palette.text} />
      ) : (
        <View style={styles.content}>
          {icon && (
            <Ionicons
              name={icon}
              size={18}
              color={palette.text}
              style={styles.icon}
            />
          )}
          <AppText variant="label" color={palette.text}>
            {label}
          </AppText>
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    minHeight: 52,
    borderRadius: radius.md,
    borderWidth: 1,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: spacing.xs,
  },
  disabled: {
    opacity: 0.45,
  },
});

export default Button;
