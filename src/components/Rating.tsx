import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Ionicons} from '@expo/vector-icons';

import AppText from './AppText';
import {colors} from '../theme';
import {formatNumber, formatRating} from '../utils/format';

interface RatingProps {
  value: number;
  reviews?: number;
  /** Use light text when the rating sits on top of a photo. */
  onDark?: boolean;
}

const Rating = ({value, reviews, onDark = false}: RatingProps) => (
  <View
    style={styles.container}
    accessible
    accessibilityLabel={`Calificación ${formatRating(value)} de 5${
      reviews ? `, ${formatNumber(reviews)} reseñas` : ''
    }`}>
    <Ionicons name="star" size={14} color={colors.star} />
    <AppText
      variant="caption"
      color={onDark ? colors.textOnDark : colors.text}
      style={styles.value}>
      {formatRating(value)}
    </AppText>
    {reviews !== undefined && (
      <AppText
        variant="caption"
        color={onDark ? colors.textOnDarkMuted : colors.textMuted}>
        {` (${formatNumber(reviews)})`}
      </AppText>
    )}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  value: {
    marginLeft: 4,
  },
});

export default Rating;
