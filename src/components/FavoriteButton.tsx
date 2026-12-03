import React from 'react';
import {Platform, StyleProp, ViewStyle} from 'react-native';
import * as Haptics from 'expo-haptics';

import IconButton from './IconButton';
import {colors} from '../theme';
import {useFavorites} from '../state/favorites';

interface FavoriteButtonProps {
  destinationId: string;
  destinationName: string;
  variant?: 'glass' | 'surface';
  size?: number;
  style?: StyleProp<ViewStyle>;
}

const FavoriteButton = ({
  destinationId,
  destinationName,
  variant = 'glass',
  size = 36,
  style,
}: FavoriteButtonProps) => {
  const {isFavorite, toggleFavorite} = useFavorites();
  const active = isFavorite(destinationId);

  return (
    <IconButton
      icon={active ? 'heart' : 'heart-outline'}
      iconColor={active ? colors.accent : colors.text}
      variant={variant}
      size={size}
      style={style}
      accessibilityLabel={
        active
          ? `Quitar ${destinationName} de favoritos`
          : `Guardar ${destinationName} en favoritos`
      }
      onPress={() => {
        if (Platform.OS !== 'web') {
          Haptics.selectionAsync().catch(() => undefined);
        }
        toggleFavorite(destinationId);
      }}
    />
  );
};

export default FavoriteButton;
