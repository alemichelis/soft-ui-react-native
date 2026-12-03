import React from 'react';
import {Pressable, StyleProp, StyleSheet, View, ViewStyle} from 'react-native';

import AppText from './AppText';
import {colors, hitSlop, spacing} from '../theme';

interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

const SectionHeader = ({
  title,
  actionLabel,
  onActionPress,
  style,
}: SectionHeaderProps) => (
  <View style={[styles.container, style]}>
    <AppText variant="heading" accessibilityRole="header">
      {title}
    </AppText>
    {actionLabel && onActionPress && (
      <Pressable
        accessibilityRole="button"
        hitSlop={hitSlop}
        onPress={onActionPress}>
        <AppText variant="label" color={colors.primary}>
          {actionLabel}
        </AppText>
      </Pressable>
    )}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
});

export default SectionHeader;
