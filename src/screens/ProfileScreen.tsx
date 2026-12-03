import React, {useState} from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  View,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';

import {AppText, Avatar, Button, SectionHeader} from '../components';
import {getDestination} from '../data/destinations';
import {PAST_TRIP_IDS} from '../data/user';
import {Destination} from '../data/types';
import {TabNavigation} from '../navigation/types';
import {useSession} from '../state/session';
import {colors, radius, screenPadding, shadows, spacing} from '../theme';
import {formatNumber} from '../utils/format';

type IconName = keyof typeof Ionicons.glyphMap;

const SettingRow = ({
  icon,
  label,
  value,
  children,
  last,
}: {
  icon: IconName;
  label: string;
  value?: string;
  children?: React.ReactNode;
  last?: boolean;
}) => (
  <View style={[styles.settingRow, !last && styles.settingDivider]}>
    <View style={styles.settingIcon}>
      <Ionicons name={icon} size={18} color={colors.primary} />
    </View>
    <AppText variant="bodyStrong" style={styles.settingLabel}>
      {label}
    </AppText>
    {value && (
      <AppText
        variant="body"
        color={colors.textMuted}
        numberOfLines={1}
        style={styles.settingValue}>
        {value}
      </AppText>
    )}
    {children}
  </View>
);

const ProfileScreen = () => {
  const navigation = useNavigation<TabNavigation>();
  const insets = useSafeAreaInsets();
  const {user, signOut} = useSession();
  const [notifications, setNotifications] = useState(true);

  if (!user) {
    return null;
  }

  const trips =
    user.stats.trips > 0
      ? PAST_TRIP_IDS.map(getDestination).filter((d): d is Destination =>
          Boolean(d),
        )
      : [];
  const stats = [
    {label: 'Viajes', value: user.stats.trips},
    {label: 'Países', value: user.stats.countries},
    {label: 'Reseñas', value: user.stats.reviews},
  ];

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{
        paddingTop: insets.top + spacing.md,
        paddingBottom: spacing.xxl,
      }}
      showsVerticalScrollIndicator={false}>
      <View style={[styles.padded, styles.identity]}>
        <Avatar name={user.name} uri={user.avatar} size={88} />
        <AppText variant="title" accessibilityRole="header" style={styles.name}>
          {user.name}
        </AppText>
        <View style={styles.location}>
          <Ionicons
            name="location-outline"
            size={14}
            color={colors.textMuted}
          />
          <AppText
            variant="caption"
            color={colors.textMuted}
            style={styles.locationText}>
            {user.homeCity} · Miembro desde {user.memberSince}
          </AppText>
        </View>
      </View>

      <View style={[styles.stats, styles.card]}>
        {stats.map((stat, index) => (
          <React.Fragment key={stat.label}>
            {index > 0 && <View style={styles.statDivider} />}
            <View style={styles.stat}>
              <AppText variant="title">{formatNumber(stat.value)}</AppText>
              <AppText variant="caption" color={colors.textMuted}>
                {stat.label}
              </AppText>
            </View>
          </React.Fragment>
        ))}
      </View>

      <SectionHeader
        title="Mis viajes"
        style={[styles.padded, styles.section]}
      />
      {trips.length > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.padded}>
          {trips.map((trip, index) => (
            <Pressable
              key={trip.id}
              accessibilityRole="button"
              accessibilityLabel={`${trip.name}, ${trip.country}`}
              onPress={() => navigation.navigate('Destination', {id: trip.id})}
              style={[styles.trip, index > 0 && {marginLeft: spacing.sm}]}>
              <Image source={{uri: trip.image}} style={styles.tripImage} />
              <AppText
                variant="label"
                numberOfLines={1}
                style={styles.tripName}>
                {trip.name}
              </AppText>
              <AppText variant="caption" color={colors.textMuted}>
                {trip.country}
              </AppText>
            </Pressable>
          ))}
        </ScrollView>
      ) : (
        <AppText variant="body" color={colors.textMuted} style={styles.padded}>
          Cuando completes tu primer viaje lo vas a ver acá.
        </AppText>
      )}

      <SectionHeader
        title="Preferencias"
        style={[styles.padded, styles.section]}
      />
      <View style={[styles.card, styles.settings]}>
        <SettingRow icon="notifications-outline" label="Notificaciones">
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            accessibilityLabel="Notificaciones"
            trackColor={{false: colors.borderStrong, true: colors.primary}}
            thumbColor={colors.surface}
            // react-native-web paints the "on" thumb with its own teal unless told otherwise
            {...({activeThumbColor: colors.surface} as object)}
          />
        </SettingRow>
        <SettingRow icon="mail-outline" label="Email" value={user.email} />
        <SettingRow icon="cash-outline" label="Moneda" value="USD" />
        <SettingRow
          icon="language-outline"
          label="Idioma"
          value="Español"
          last
        />
      </View>

      <View style={[styles.padded, styles.section]}>
        <Button
          label="Cerrar sesión"
          icon="log-out-outline"
          variant="secondary"
          onPress={signOut}
        />
      </View>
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
  identity: {
    alignItems: 'center',
  },
  name: {
    marginTop: spacing.md,
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  locationText: {
    marginLeft: 4,
  },
  card: {
    marginHorizontal: screenPadding,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    ...shadows.sm,
  },
  stats: {
    flexDirection: 'row',
    marginTop: spacing.xl,
    paddingVertical: spacing.md,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
  },
  section: {
    marginTop: spacing.xxl,
  },
  trip: {
    width: 140,
  },
  tripImage: {
    width: 140,
    height: 170,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceMuted,
  },
  tripName: {
    marginTop: spacing.xs,
  },
  settings: {
    paddingHorizontal: spacing.md,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 56,
  },
  settingDivider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  settingIcon: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
    marginRight: spacing.sm,
  },
  settingLabel: {
    flex: 1,
    marginRight: spacing.sm,
  },
  settingValue: {
    flexShrink: 1,
  },
});

export default ProfileScreen;
