import React from 'react';
import {Image, Pressable, StyleSheet, View} from 'react-native';
import {Ionicons} from '@expo/vector-icons';

import AppText from './AppText';
import Rating from './Rating';
import {Experience} from '../data/types';
import {colors, radius, shadows, spacing} from '../theme';
import {formatPrice} from '../utils/format';

interface ExperienceCardProps {
  experience: Experience;
  onPress?: () => void;
  /** Hide the location when the card is already shown inside its destination. */
  showLocation?: boolean;
}

const ExperienceCard = ({
  experience,
  onPress,
  showLocation = true,
}: ExperienceCardProps) => (
  <Pressable
    accessibilityRole={onPress ? 'button' : undefined}
    accessibilityLabel={experience.title}
    disabled={!onPress}
    onPress={onPress}
    style={({pressed}) => [styles.card, pressed && styles.pressed]}>
    <Image source={{uri: experience.image}} style={styles.image} />
    <View style={styles.body}>
      <AppText variant="bodyStrong" numberOfLines={2}>
        {experience.title}
      </AppText>
      {showLocation && (
        <AppText variant="caption" color={colors.textMuted} numberOfLines={1}>
          {experience.location}
        </AppText>
      )}
      <View style={styles.meta}>
        <Ionicons name="time-outline" size={14} color={colors.textMuted} />
        <AppText
          variant="caption"
          color={colors.textMuted}
          style={styles.duration}>
          {experience.duration}
        </AppText>
        <Rating value={experience.rating} />
      </View>
    </View>
    <View style={styles.price}>
      <AppText variant="label">{formatPrice(experience.price)}</AppText>
      <AppText variant="caption" color={colors.textMuted}>
        por persona
      </AppText>
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    ...shadows.sm,
  },
  pressed: {
    backgroundColor: colors.surfaceMuted,
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
  },
  body: {
    flex: 1,
    marginHorizontal: spacing.sm,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  duration: {
    marginLeft: 4,
    marginRight: spacing.sm,
  },
  price: {
    alignItems: 'flex-end',
  },
});

export default ExperienceCard;
