import React from 'react';
import {Pressable, StyleSheet} from 'react-native';
import {Ionicons} from '@expo/vector-icons';

import AppText from './AppText';
import {colors, radius, spacing} from '../theme';

interface ChipProps {
  label: string;
  selected?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
}

const Chip = ({label, selected = false, icon, onPress}: ChipProps) => {
  const contentColor = selected ? colors.textOnDark : colors.text;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{selected}}
      onPress={onPress}
      style={({pressed}) => [
        styles.base,
        selected ? styles.selected : styles.idle,
        pressed && !selected && styles.pressed,
      ]}>
      {icon && (
        <Ionicons
          name={icon}
          size={16}
          color={contentColor}
          style={styles.icon}
        />
      )}
      <AppText variant="label" color={contentColor}>
        {label}
      </AppText>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  idle: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  selected: {
    backgroundColor: colors.text,
    borderColor: colors.text,
  },
  pressed: {
    backgroundColor: colors.surfaceMuted,
  },
  icon: {
    marginRight: 6,
  },
});

export default Chip;
