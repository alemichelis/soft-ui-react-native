import React from 'react';
import {ImageBackground, Pressable, StyleSheet, View} from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';
import {Ionicons} from '@expo/vector-icons';

import AppText from './AppText';
import FavoriteButton from './FavoriteButton';
import Rating from './Rating';
import {Destination} from '../data/types';
import {colors, radius, shadows, spacing} from '../theme';
import {formatPrice} from '../utils/format';

interface DestinationCardProps {
  destination: Destination;
  width: number;
  onPress: () => void;
}

/** Tall photo card used in the "popular destinations" carousel. */
const DestinationCard = ({
  destination,
  width,
  onPress,
}: DestinationCardProps) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={`${destination.name}, ${destination.country}`}
    onPress={onPress}
    style={({pressed}) => [
      styles.card,
      {width, height: Math.round(width * 1.3)},
      pressed && styles.pressed,
    ]}>
    <ImageBackground
      source={{uri: destination.image}}
      style={styles.image}
      imageStyle={styles.imageRadius}>
      <LinearGradient
        colors={['rgba(17,24,39,0)', colors.scrim]}
        locations={[0.4, 1]}
        style={StyleSheet.absoluteFill}
      />
      <FavoriteButton
        destinationId={destination.id}
        destinationName={destination.name}
        style={styles.favorite}
      />
      <View style={styles.content}>
        <AppText variant="title" color={colors.textOnDark} numberOfLines={1}>
          {destination.name}
        </AppText>
        <View style={styles.row}>
          <Ionicons
            name="location-outline"
            size={14}
            color={colors.textOnDarkMuted}
          />
          <AppText
            variant="caption"
            color={colors.textOnDarkMuted}
            style={styles.country}>
            {destination.country}
          </AppText>
        </View>
        <View style={[styles.row, styles.footer]}>
          <Rating value={destination.rating} onDark />
          <AppText variant="caption" color={colors.textOnDark}>
            Desde {formatPrice(destination.priceFrom)}
          </AppText>
        </View>
      </View>
    </ImageBackground>
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    backgroundColor: colors.surfaceMuted,
    ...shadows.md,
  },
  pressed: {
    opacity: 0.92,
    transform: [{scale: 0.985}],
  },
  image: {
    flex: 1,
    justifyContent: 'space-between',
  },
  imageRadius: {
    borderRadius: radius.xl,
  },
  favorite: {
    alignSelf: 'flex-end',
    margin: spacing.sm,
  },
  content: {
    padding: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  country: {
    marginLeft: 4,
  },
  footer: {
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
});

export default DestinationCard;
