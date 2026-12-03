import React, {useMemo, useState} from 'react';
import {FlatList, ScrollView, StyleSheet, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {AppText, Chip, GuideCard} from '../components';
import {GUIDE_CATEGORIES, GUIDES} from '../data/guides';
import {GuideCategory} from '../data/types';
import {TabNavigation} from '../navigation/types';
import {colors, screenPadding, spacing} from '../theme';

const GuidesScreen = () => {
  const navigation = useNavigation<TabNavigation>();
  const insets = useSafeAreaInsets();
  const [category, setCategory] = useState<GuideCategory | null>(null);

  const guides = useMemo(
    () => GUIDES.filter((guide) => !category || guide.category === category),
    [category],
  );

  const header = (
    <View>
      <View style={styles.padded}>
        <AppText variant="display" accessibilityRole="header">
          Guías de viaje
        </AppText>
        <AppText
          variant="body"
          color={colors.textMuted}
          style={styles.subtitle}>
          Consejos y recomendaciones de viajeros que ya estuvieron ahí.
        </AppText>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chips}
        contentContainerStyle={styles.padded}>
        <Chip
          label="Todas"
          selected={category === null}
          onPress={() => setCategory(null)}
        />
        {GUIDE_CATEGORIES.map((item) => (
          <View key={item} style={styles.chipGap}>
            <Chip
              label={item}
              selected={category === item}
              onPress={() => setCategory(category === item ? null : item)}
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <FlatList
      style={styles.screen}
      data={guides}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={header}
      contentContainerStyle={{
        paddingTop: insets.top + spacing.md,
        paddingBottom: spacing.xxl,
      }}
      showsVerticalScrollIndicator={false}
      renderItem={({item}) => (
        <View style={[styles.padded, styles.item]}>
          <GuideCard
            guide={item}
            onPress={() => navigation.navigate('Guide', {id: item.id})}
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
  padded: {
    paddingHorizontal: screenPadding,
  },
  subtitle: {
    marginTop: spacing.xs,
  },
  chips: {
    flexGrow: 0,
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
  },
  chipGap: {
    marginLeft: spacing.xs,
  },
  item: {
    marginBottom: spacing.lg,
  },
});

export default GuidesScreen;
