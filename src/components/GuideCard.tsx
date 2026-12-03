import React from 'react';
import {Image, Pressable, StyleSheet, View} from 'react-native';

import AppText from './AppText';
import Avatar from './Avatar';
import {Guide} from '../data/types';
import {colors, radius, shadows, spacing} from '../theme';
import {formatDate} from '../utils/format';

interface GuideCardProps {
  guide: Guide;
  onPress: () => void;
}

const GuideCard = ({guide, onPress}: GuideCardProps) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={guide.title}
    onPress={onPress}
    style={({pressed}) => [styles.card, pressed && styles.pressed]}>
    <Image source={{uri: guide.image}} style={styles.image} />
    <View style={styles.body}>
      <AppText variant="overline" color={colors.primary}>
        {guide.category} · {guide.readMinutes} min de lectura
      </AppText>
      <AppText variant="heading" style={styles.title}>
        {guide.title}
      </AppText>
      <AppText variant="body" color={colors.textMuted} numberOfLines={2}>
        {guide.excerpt}
      </AppText>
      <View style={styles.author}>
        <Avatar name={guide.author.name} uri={guide.author.avatar} size={28} />
        <AppText variant="caption" style={styles.authorName}>
          {guide.author.name}
        </AppText>
        <AppText variant="caption" color={colors.textSubtle}>
          {formatDate(guide.publishedAt)}
        </AppText>
      </View>
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    overflow: 'hidden',
    ...shadows.sm,
  },
  pressed: {
    opacity: 0.92,
  },
  image: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: colors.surfaceMuted,
  },
  body: {
    padding: spacing.md,
  },
  title: {
    marginTop: 6,
    marginBottom: 6,
  },
  author: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    paddingTop: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  authorName: {
    flex: 1,
    marginLeft: spacing.xs,
  },
});

export default GuideCard;
