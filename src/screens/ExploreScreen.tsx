import React, {useMemo, useState} from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {
  AppText,
  Avatar,
  Chip,
  DestinationCard,
  DestinationListItem,
  DestinationTile,
  EmptyState,
  ExperienceCard,
  SearchBar,
  SectionHeader,
} from '../components';
import {
  CATEGORIES,
  DESTINATIONS,
  POPULAR_DESTINATION_IDS,
} from '../data/destinations';
import {EXPERIENCES} from '../data/experiences';
import {CategoryId} from '../data/types';
import {TabNavigation} from '../navigation/types';
import {useSession} from '../state/session';
import {colors, screenPadding, spacing} from '../theme';

/** Lowercase and strip accents, so "peru" matches "Perú". */
const normalize = (text: string) =>
  text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

const POPULAR = DESTINATIONS.filter((d) =>
  POPULAR_DESTINATION_IDS.includes(d.id),
);
const MORE = DESTINATIONS.filter(
  (d) => !POPULAR_DESTINATION_IDS.includes(d.id),
);

const ExploreScreen = () => {
  const navigation = useNavigation<TabNavigation>();
  const insets = useSafeAreaInsets();
  const {width} = useWindowDimensions();
  const {user} = useSession();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryId | null>(null);

  const isFiltering = query.trim().length > 0 || category !== null;
  const results = useMemo(() => {
    const term = normalize(query.trim());
    return DESTINATIONS.filter(
      (destination) =>
        (!category || destination.category === category) &&
        (!term ||
          normalize(`${destination.name} ${destination.country}`).includes(
            term,
          )),
    );
  }, [query, category]);

  const firstName = user?.name.split(' ')[0] ?? '';
  const cardWidth = Math.min(width * 0.68, 300);
  const tileWidth = (width - screenPadding * 2 - spacing.md) / 2;
  const openDestination = (id: string) =>
    navigation.navigate('Destination', {id});

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{
        paddingTop: insets.top + spacing.md,
        paddingBottom: spacing.xxl,
      }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}>
      {/* greeting */}
      <View style={[styles.padded, styles.header]}>
        <View style={styles.headerText}>
          <AppText variant="caption" color={colors.textMuted}>
            Hola, {firstName}
          </AppText>
          <AppText variant="display" accessibilityRole="header">
            ¿A dónde querés viajar?
          </AppText>
        </View>
        {user && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Ver mi perfil"
            onPress={() => navigation.navigate('Profile')}>
            <Avatar name={user.name} uri={user.avatar} size={44} />
          </Pressable>
        )}
      </View>

      <View style={styles.padded}>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Buscá un destino o país"
        />
      </View>

      {/* categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chips}
        contentContainerStyle={styles.chipsContent}>
        <Chip
          label="Todos"
          selected={category === null}
          onPress={() => setCategory(null)}
        />
        {CATEGORIES.map((item) => (
          <View key={item.id} style={styles.chipGap}>
            <Chip
              label={item.label}
              icon={item.icon}
              selected={category === item.id}
              onPress={() => setCategory(category === item.id ? null : item.id)}
            />
          </View>
        ))}
      </ScrollView>

      {isFiltering ? (
        <View style={styles.padded}>
          {results.length > 0 && (
            <AppText
              variant="label"
              color={colors.textMuted}
              style={styles.resultCount}>
              {results.length === 1
                ? '1 destino'
                : `${results.length} destinos`}
            </AppText>
          )}
          {results.length === 0 ? (
            <EmptyState
              icon="search-outline"
              title="Sin resultados"
              message="Probá con otro nombre o elegí otra categoría."
            />
          ) : (
            results.map((destination) => (
              <View key={destination.id} style={styles.listGap}>
                <DestinationListItem
                  destination={destination}
                  onPress={() => openDestination(destination.id)}
                />
              </View>
            ))
          )}
        </View>
      ) : (
        <>
          <SectionHeader title="Destinos populares" style={styles.padded} />
          <FlatList
            horizontal
            data={POPULAR}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            snapToInterval={cardWidth + spacing.md}
            decelerationRate="fast"
            contentContainerStyle={styles.carousel}
            ItemSeparatorComponent={() => <View style={{width: spacing.md}} />}
            renderItem={({item}) => (
              <DestinationCard
                destination={item}
                width={cardWidth}
                onPress={() => openDestination(item.id)}
              />
            )}
          />

          <View style={[styles.padded, styles.section]}>
            <SectionHeader title="Experiencias recomendadas" />
            {EXPERIENCES.slice(0, 4).map((experience) => (
              <View key={experience.id} style={styles.listGap}>
                <ExperienceCard
                  experience={experience}
                  onPress={() => openDestination(experience.destinationId)}
                />
              </View>
            ))}
          </View>

          <View style={[styles.padded, styles.section]}>
            <SectionHeader title="Más destinos para descubrir" />
            <View style={styles.grid}>
              {MORE.map((destination) => (
                <View key={destination.id} style={styles.gridItem}>
                  <DestinationTile
                    destination={destination}
                    width={tileWidth}
                    onPress={() => openDestination(destination.id)}
                  />
                </View>
              ))}
            </View>
          </View>
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  padded: {
    paddingHorizontal: screenPadding,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  headerText: {
    flex: 1,
    marginRight: spacing.md,
  },
  chips: {
    flexGrow: 0,
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },
  chipsContent: {
    paddingHorizontal: screenPadding,
  },
  chipGap: {
    marginLeft: spacing.xs,
  },
  resultCount: {
    marginBottom: spacing.sm,
  },
  listGap: {
    marginBottom: spacing.sm,
  },
  carousel: {
    paddingHorizontal: screenPadding,
    paddingBottom: spacing.xs,
  },
  section: {
    marginTop: spacing.xxl,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    marginBottom: spacing.xl,
  },
});

export default ExploreScreen;
