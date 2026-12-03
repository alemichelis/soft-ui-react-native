import React from 'react';
import {Image, Pressable, StyleSheet, View} from 'react-native';

import AppText from './AppText';
import FavoriteButton from './FavoriteButton';
import Rating from './Rating';
import {Destination} from '../data/types';
import {colors, radius, shadows, spacing} from '../theme';
import {formatPrice} from '../utils/format';

interface DestinationListItemProps {
  destination: Destination;
  onPress: () => void;
}

/** Compact row used for search results and favorites. */
const DestinationListItem = ({
  destination,
  onPress,
}: DestinationListItemProps) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={`${destination.name}, ${destination.country}`}
    onPress={onPress}
    style={({pressed}) => [styles.card, pressed && styles.pressed]}>
    <Image source={{uri: destination.image}} style={styles.image} />
    <View style={styles.body}>
      <AppText variant="subheading" numberOfLines={1}>
        {destination.name}
      </AppText>
      <AppText variant="caption" color={colors.textMuted} numberOfLines={1}>
        {destination.country} · {destination.nights} noches
      </AppText>
      <View style={styles.footer}>
        <Rating value={destination.rating} reviews={destination.reviews} />
      </View>
      <AppText variant="label" color={colors.primary}>
        Desde {formatPrice(destination.priceFrom)}
      </AppText>
    </View>
    <FavoriteButton
      destinationId={destination.id}
      destinationName={destination.name}
      variant="surface"
      size={36}
    />
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    ...shadows.sm,
  },
  pressed: {
    backgroundColor: colors.surfaceMuted,
  },
  image: {
    width: 96,
    height: 96,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
  },
  body: {
    flex: 1,
    marginHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  footer: {
    marginVertical: 6,
  },
});

export default DestinationListItem;
