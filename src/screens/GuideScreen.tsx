import React from 'react';
import {Image, ScrollView, StyleSheet, View} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {StatusBar} from 'expo-status-bar';
import {LinearGradient} from 'expo-linear-gradient';

import {
  AppText,
  Avatar,
  EmptyState,
  GuideCard,
  IconButton,
  SectionHeader,
} from '../components';
import {getGuide, GUIDES} from '../data/guides';
import {GuideRoute, RootNavigation} from '../navigation/types';
import {colors, radius, screenPadding, spacing} from '../theme';
import {formatDate} from '../utils/format';

const GuideScreen = () => {
  const navigation = useNavigation<RootNavigation>();
  const {params} = useRoute<GuideRoute>();
  const insets = useSafeAreaInsets();
  const guide = getGuide(params.id);

  if (!guide) {
    return (
      <View style={[styles.screen, {paddingTop: insets.top}]}>
        <EmptyState
          icon="book-outline"
          title="Guía no encontrada"
          message="Puede que ya no esté disponible."
          actionLabel="Volver"
          onActionPress={() => navigation.goBack()}
        />
      </View>
    );
  }

  const related = GUIDES.filter((item) => item.id !== guide.id)
    .sort(
      (a, b) =>
        Number(b.category === guide.category) -
        Number(a.category === guide.category),
    )
    .slice(0, 2);

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: insets.bottom + spacing.xxl}}>
        <View>
          <Image
            source={{uri: guide.image}}
            style={[styles.hero, {height: 300 + insets.top}]}
          />
          <LinearGradient
            colors={['rgba(17,24,39,0.45)', 'rgba(17,24,39,0)']}
            locations={[0, 0.45]}
            style={StyleSheet.absoluteFill}
          />
          <View style={[styles.heroBar, {top: insets.top + spacing.xs}]}>
            <IconButton
              icon="chevron-back"
              variant="glass"
              accessibilityLabel="Volver"
              onPress={() => navigation.goBack()}
            />
          </View>
        </View>

        <View style={styles.sheet}>
          <AppText variant="overline" color={colors.primary}>
            {guide.category} · {guide.readMinutes} min de lectura
          </AppText>
          <AppText
            variant="title"
            accessibilityRole="header"
            style={styles.title}>
            {guide.title}
          </AppText>

          <View style={styles.author}>
            <Avatar
              name={guide.author.name}
              uri={guide.author.avatar}
              size={40}
            />
            <View style={styles.authorText}>
              <AppText variant="label">{guide.author.name}</AppText>
              <AppText variant="caption" color={colors.textMuted}>
                Publicado el {formatDate(guide.publishedAt)}
              </AppText>
            </View>
          </View>

          <AppText variant="subheading" color={colors.text} style={styles.lead}>
            {guide.excerpt}
          </AppText>
          {guide.body.map((paragraph, index) => (
            <AppText
              key={index}
              variant="body"
              color={colors.textMuted}
              style={styles.paragraph}>
              {paragraph}
            </AppText>
          ))}

          <SectionHeader title="Seguí leyendo" style={styles.related} />
          {related.map((item) => (
            <View key={item.id} style={styles.relatedItem}>
              <GuideCard
                guide={item}
                onPress={() => navigation.push('Guide', {id: item.id})}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  hero: {
    width: '100%',
    backgroundColor: colors.surfaceMuted,
  },
  heroBar: {
    position: 'absolute',
    left: screenPadding,
  },
  sheet: {
    marginTop: -spacing.xl,
    paddingHorizontal: screenPadding,
    paddingTop: spacing.xl,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    backgroundColor: colors.background,
  },
  title: {
    marginTop: spacing.xs,
  },
  author: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.lg,
    paddingBottom: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  authorText: {
    marginLeft: spacing.sm,
  },
  lead: {
    marginTop: spacing.lg,
  },
  paragraph: {
    marginTop: spacing.md,
    lineHeight: 25,
  },
  related: {
    marginTop: spacing.xxxl,
  },
  relatedItem: {
    marginBottom: spacing.lg,
  },
});

export default GuideScreen;
