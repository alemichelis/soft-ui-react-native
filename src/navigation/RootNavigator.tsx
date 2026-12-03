import React from 'react';
import {Platform, StyleSheet} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {
  CardStyleInterpolators,
  createStackNavigator,
} from '@react-navigation/stack';

import {RootStackParamList, TabParamList} from './types';
import {colors, fonts} from '../theme';
import {useSession} from '../state/session';
import AuthScreen from '../screens/AuthScreen';
import DestinationScreen from '../screens/DestinationScreen';
import ExploreScreen from '../screens/ExploreScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import GuideScreen from '../screens/GuideScreen';
import GuidesScreen from '../screens/GuidesScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

type IconName = keyof typeof Ionicons.glyphMap;

const TAB_ICONS: Record<keyof TabParamList, [IconName, IconName]> = {
  Explore: ['compass', 'compass-outline'],
  Guides: ['book', 'book-outline'],
  Favorites: ['heart', 'heart-outline'],
  Profile: ['person', 'person-outline'],
};

const Tabs = () => (
  <Tab.Navigator
    screenOptions={({route}) => ({
      tabBarIcon: ({focused, color, size}) => (
        <Ionicons
          name={TAB_ICONS[route.name][focused ? 0 : 1]}
          size={size - 2}
          color={color}
        />
      ),
    })}
    tabBarOptions={{
      activeTintColor: colors.primary,
      inactiveTintColor: colors.textSubtle,
      labelStyle: styles.tabLabel,
      style: styles.tabBar,
      tabStyle: styles.tab,
    }}>
    <Tab.Screen
      name="Explore"
      component={ExploreScreen}
      options={{title: 'Explorar'}}
    />
    <Tab.Screen
      name="Guides"
      component={GuidesScreen}
      options={{title: 'Guías'}}
    />
    <Tab.Screen
      name="Favorites"
      component={FavoritesScreen}
      options={{title: 'Favoritos'}}
    />
    <Tab.Screen
      name="Profile"
      component={ProfileScreen}
      options={{title: 'Perfil'}}
    />
  </Tab.Navigator>
);

const RootNavigator = () => {
  const {user} = useSession();

  return (
    <Stack.Navigator
      headerMode="none"
      screenOptions={{
        cardStyle: {backgroundColor: colors.background},
        cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
      }}>
      {user ? (
        <>
          <Stack.Screen name="Tabs" component={Tabs} />
          <Stack.Screen name="Destination" component={DestinationScreen} />
          <Stack.Screen name="Guide" component={GuideScreen} />
        </>
      ) : (
        <Stack.Screen
          name="Auth"
          component={AuthScreen}
          options={{animationTypeForReplace: 'pop'}}
        />
      )}
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.surface,
    borderTopColor: colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 6,
    ...Platform.select({web: {height: 64}, default: {}}),
  },
  tab: {
    paddingBottom: Platform.OS === 'web' ? 8 : 0,
  },
  tabLabel: {
    fontFamily: fonts.semibold,
    fontSize: 11,
  },
});

export default RootNavigator;
