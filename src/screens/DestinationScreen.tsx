import React, {useState} from 'react';
import {ImageBackground, ScrollView, StyleSheet, View} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {StatusBar} from 'expo-status-bar';
import {LinearGradient} from 'expo-linear-gradient';
import {Ionicons} from '@expo/vector-icons';

import {
  AppText,
  Button,
  EmptyState,
  ExperienceCard,
  FavoriteButton,
  IconButton,
  Rating,
  SectionHeader,
} from '../components';
import {CATEGORIES, getDestination} from '../data/destinations';
import {getExperiencesFor} from '../data/experiences';
import {DestinationRoute, RootNavigation} from '../navigation/types';
import {colors, radius, screenPadding, shadows, spacing} from '../theme';
import {formatPrice} from '../utils/format';

const HERO_HEIGHT = 380;

type IconName = keyof typeof Ionicons.glyphMap;

const Fact = ({
  icon,
  label,
  value,
}: {
  icon: IconName;
  label: string;
  value: string;
}) => (
  <View style={styles.fact}>
    <Ionicons name={icon} size={20} color={colors.primary} />
    <AppText
      variant="caption"
      color={colors.textMuted}
      style={styles.factLabel}>
      {label}
    </AppText>
    <AppText variant="label">{value}</AppText>
  </View>
);

const DestinationScreen = () => {
  const navigation = useNavigation<RootNavigation>();
  const {params} = useRoute<DestinationRoute>();
  const insets = useSafeAreaInsets();
  const [requested, setRequested] = useState(false);

  const destination = getDestination(params.id);

  if (!destination) {
    return (
      <View style={[styles.screen, {paddingTop: insets.top}]}>
        <EmptyState
          icon="map-outline"
          title="Destino no encontrado"
          message="Puede que ya no esté disponible."
          actionLabel="Volver"
          onActionPress={() => navigation.goBack()}
        />
      </View>
    );
  }

  const category = CATEGORIES.find((item) => item.id === destination.category);
  const experiences = getExperiencesFor(destination.id);

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 120 + insets.bottom}}>
        <ImageBackground
          source={{uri: destination.image}}
          style={[styles.hero, {height: HERO_HEIGHT + insets.top}]}>
          <LinearGradient
            colors={['rgba(17,24,39,0.45)', 'rgba(17,24,39,0)']}
            locations={[0, 0.45]}
            style={StyleSheet.absoluteFill}
          />
          <View style={[styles.heroBar, {paddingTop: insets.top + spacing.xs}]}>
            <IconButton
              icon="chevron-back"
              variant="glass"
              accessibilityLabel="Volver"
              onPress={() => navigation.goBack()}
            />
            <FavoriteButton
              destinationId={destination.id}
              destinationName={destination.name}
              size={40}
            />
          </View>
        </ImageBackground>

        <View style={styles.sheet}>
          {category && (
            <AppText variant="overline" color={colors.primary}>
              {category.label}
            </AppText>
          )}
          <AppText
            variant="display"
            accessibilityRole="header"
            style={styles.title}>
            {destination.name}
          </AppText>
          <View style={styles.metaRow}>
            <View style={styles.location}>
              <Ionicons
                name="location-outline"
                size={16}
                color={colors.textMuted}
              />
              <AppText
                variant="caption"
                color={colors.textMuted}
                style={styles.locationText}>
                {destination.country}
              </AppText>
            </View>
            <Rating value={destination.rating} reviews={destination.reviews} />
          </View>

          <View style={styles.facts}>
            <Fact
              icon="calendar-outline"
              label="Mejor época"
              value={destination.bestSeason}
            />
            <View style={styles.factDivider} />
            <Fact
              icon="thermometer-outline"
              label="Clima"
              value={destination.temperature}
            />
            <View style={styles.factDivider} />
            <Fact
              icon="moon-outline"
              label="Duración"
              value={`${destination.nights} noches`}
            />
          </View>

          <SectionHeader title="Sobre el destino" style={styles.sectionTitle} />
          <AppText variant="body" color={colors.textMuted}>
            {destination.description}
          </AppText>

          <SectionHeader
            title="Lo que no te podés perder"
            style={styles.sectionTitle}
          />
          {destination.highlights.map((highlight) => (
            <View key={highlight} style={styles.highlight}>
              <View style={styles.check}>
                <Ionicons name="checkmark" size={14} color={colors.primary} />
              </View>
              <AppText variant="body">{highlight}</AppText>
            </View>
          ))}

          {experiences.length > 0 && (
            <>
              <SectionHeader title="Experiencias" style={styles.sectionTitle} />
              {experiences.map((experience) => (
                <View key={experience.id} style={styles.listGap}>
                  <ExperienceCard
                    experience={experience}
                    showLocation={false}
                  />
                </View>
              ))}
            </>
          )}
        </View>
      </ScrollView>

      {/* booking bar, with the confirmation above it once requested */}
      <View style={styles.footer} pointerEvents="box-none">
        {requested && (
          <View style={styles.toast} accessibilityLiveRegion="polite">
            <Ionicons name="mail-outline" size={18} color={colors.textOnDark} />
            <AppText
              variant="caption"
              color={colors.textOnDark}
              style={styles.toastText}>
              Recibimos tu solicitud. Te escribimos por email para confirmar
              fechas y pasajeros.
            </AppText>
          </View>
        )}
        <View
          style={[
            styles.bookingBar,
            {paddingBottom: insets.bottom + spacing.sm},
          ]}>
          <View style={styles.priceBlock}>
            <AppText variant="caption" color={colors.textMuted}>
              Desde
            </AppText>
            <AppText variant="heading" numberOfLines={1}>
              {formatPrice(destination.priceFrom)}
              <AppText variant="caption" color={colors.textMuted}>
                {' '}
                / persona
              </AppText>
            </AppText>
          </View>
          <Button
            label={requested ? 'Solicitada' : 'Reservar'}
            icon={requested ? 'checkmark-circle' : undefined}
            variant={requested ? 'secondary' : 'primary'}
            accessibilityHint="Envía una solicitud de reserva para este paquete"
            onPress={() => setRequested(true)}
          />
        </View>
      </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: screenPadding,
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
    marginTop: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    marginLeft: 4,
  },
  facts: {
    flexDirection: 'row',
    marginTop: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    ...shadows.sm,
  },
  fact: {
    flex: 1,
    alignItems: 'center',
  },
  factLabel: {
    marginTop: 6,
  },
  factDivider: {
    width: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
  },
  sectionTitle: {
    marginTop: spacing.xxl,
    marginBottom: spacing.sm,
  },
  highlight: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  check: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
    backgroundColor: colors.primarySoft,
  },
  listGap: {
    marginBottom: spacing.sm,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  bookingBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: spacing.sm,
    paddingHorizontal: screenPadding,
    backgroundColor: colors.surface,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    ...shadows.lg,
  },
  priceBlock: {
    flex: 1,
    marginRight: spacing.md,
  },
  toast: {
    marginHorizontal: screenPadding,
    marginBottom: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.text,
    ...shadows.md,
  },
  toastText: {
    flex: 1,
    marginLeft: spacing.xs,
  },
});

export default DestinationScreen;
