import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Ionicons} from '@expo/vector-icons';

import AppText from './AppText';
import Button from './Button';
import {colors, spacing} from '../theme';

interface EmptyStateProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  message: string;
  actionLabel?: string;
  onActionPress?: () => void;
}

const EmptyState = ({
  icon,
  title,
  message,
  actionLabel,
  onActionPress,
}: EmptyStateProps) => (
  <View style={styles.container}>
    <View style={styles.iconWrap}>
      <Ionicons name={icon} size={28} color={colors.primary} />
    </View>
    <AppText variant="heading" align="center">
      {title}
    </AppText>
    <AppText
      variant="body"
      color={colors.textMuted}
      align="center"
      style={styles.message}>
      {message}
    </AppText>
    {actionLabel && onActionPress && (
      <Button
        label={actionLabel}
        onPress={onActionPress}
        style={styles.action}
      />
    )}
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.xxxl,
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
    marginBottom: spacing.md,
  },
  message: {
    marginTop: spacing.xs,
  },
  action: {
    marginTop: spacing.xl,
    alignSelf: 'stretch',
  },
});

export default EmptyState;
