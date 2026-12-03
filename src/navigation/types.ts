import {
  CompositeNavigationProp,
  NavigatorScreenParams,
  RouteProp,
} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';

export type TabParamList = {
  Explore: undefined;
  Guides: undefined;
  Favorites: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabParamList>;
  Destination: {id: string};
  Guide: {id: string};
  Auth: undefined;
};

export type RootNavigation = StackNavigationProp<RootStackParamList>;

export type TabNavigation = CompositeNavigationProp<
  BottomTabNavigationProp<TabParamList>,
  StackNavigationProp<RootStackParamList>
>;

export type DestinationRoute = RouteProp<RootStackParamList, 'Destination'>;
export type GuideRoute = RouteProp<RootStackParamList, 'Guide'>;
