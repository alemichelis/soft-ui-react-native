import React from 'react';
import {Image, Pressable, StyleSheet, View} from 'react-native';

import AppText from './AppText';
import FavoriteButton from './FavoriteButton';
import Rating from './Rating';
import {Destination} from '../data/types';
import {colors, radius, spacing} from '../theme';
import {formatPrice} from '../utils/format';

interface DestinationTileProps {
  destination: Destination;
  width: number;
  onPress: () => void;
}

/** Square photo with details below, laid out in a two-column grid. */
const DestinationTile = ({
  destination,
  width,
  onPress,
}: DestinationTileProps) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={`${destination.name}, ${destination.country}`}
    onPress={onPress}
    style={({pressed}) => [{width}, pressed && styles.pressed]}>
    <View>
      <Image
        source={{uri: destination.image}}
        style={[styles.image, {height: width}]}
      />
      <FavoriteButton
        destinationId={destination.id}
        destinationName={destination.name}
        size={32}
        style={styles.favorite}
      />
    </View>
    <View style={styles.row}>
      <AppText variant="subheading" numberOfLines={1} style={styles.name}>
        {destination.name}
      </AppText>
      <Rating value={destination.rating} />
    </View>
    <AppText variant="caption" color={colors.textMuted}>
      {destination.country}
    </AppText>
    <AppText variant="label" style={styles.price}>
      {formatPrice(destination.priceFrom)}
      <AppText variant="caption" color={colors.textMuted}>
        {' '}
        / persona
      </AppText>
    </AppText>
  </Pressable>
);

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.85,
  },
  image: {
    width: '100%',
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceMuted,
  },
  favorite: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  name: {
    flex: 1,
    marginRight: spacing.xs,
  },
  price: {
    marginTop: 4,
  },
});

export default DestinationTile;
