import React from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {AppText, DestinationListItem, EmptyState} from '../components';
import {getDestination} from '../data/destinations';
import {Destination} from '../data/types';
import {TabNavigation} from '../navigation/types';
import {useFavorites} from '../state/favorites';
import {colors, screenPadding, spacing} from '../theme';

const FavoritesScreen = () => {
  const navigation = useNavigation<TabNavigation>();
  const insets = useSafeAreaInsets();
  const {favoriteIds} = useFavorites();

  const favorites = favoriteIds
    .map(getDestination)
    .filter((destination): destination is Destination => Boolean(destination));

  return (
    <FlatList
      style={styles.screen}
      data={favorites}
      keyExtractor={(item) => item.id}
      contentContainerStyle={[
        styles.content,
        {paddingTop: insets.top + spacing.md},
        favorites.length === 0 && styles.emptyContent,
      ]}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <View style={styles.header}>
          <AppText variant="display" accessibilityRole="header">
            Favoritos
          </AppText>
          {favorites.length > 0 && (
            <AppText
              variant="body"
              color={colors.textMuted}
              style={styles.subtitle}>
              {favorites.length === 1
                ? '1 destino guardado'
                : `${favorites.length} destinos guardados`}
            </AppText>
          )}
        </View>
      }
      ListEmptyComponent={
        <EmptyState
          icon="heart-outline"
          title="Todavía no guardaste destinos"
          message="Tocá el corazón en cualquier destino para tenerlo a mano cuando planees tu próximo viaje."
          actionLabel="Explorar destinos"
          onActionPress={() => navigation.navigate('Explore')}
        />
      }
      renderItem={({item}) => (
        <View style={styles.item}>
          <DestinationListItem
            destination={item}
            onPress={() => navigation.navigate('Destination', {id: item.id})}
          />
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: screenPadding,
    paddingBottom: spacing.xxl,
  },
  emptyContent: {
    flexGrow: 1,
  },
  header: {
    marginBottom: spacing.lg,
  },
  subtitle: {
    marginTop: spacing.xxs,
  },
  item: {
    marginBottom: spacing.sm,
  },
});

export default FavoritesScreen;
