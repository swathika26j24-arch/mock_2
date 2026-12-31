import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import {
  EligibilityScreen,
  HomeScreen,
  ProfileScreen,
  SavedSchemesScreen,
  SchemesScreen,
} from '../screens';
import { colors, fontSize, fontWeight } from '../theme';
import { ROUTES } from './routes';

const Tab = createBottomTabNavigator();

const TAB_ICONS = {
  [ROUTES.HOME]: { active: 'home', inactive: 'home-outline' },
  [ROUTES.SCHEMES]: { active: 'list', inactive: 'list-outline' },
  [ROUTES.ELIGIBILITY]: { active: 'checkmark-circle', inactive: 'checkmark-circle-outline' },
  [ROUTES.SAVED_SCHEMES]: { active: 'bookmark', inactive: 'bookmark-outline' },
  [ROUTES.PROFILE]: { active: 'person', inactive: 'person-outline' },
};

export function MainTabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName={ROUTES.HOME}
      screenOptions={({ route }) => ({
        headerShown: true,
        headerStyle: {
          backgroundColor: colors.white,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTintColor: colors.textPrimary,
        headerTitleStyle: {
          fontWeight: fontWeight.bold,
          fontSize: fontSize.lg,
          color: colors.textPrimary,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopColor: colors.border,
          borderTopWidth: 1,
        },
        tabBarLabelStyle: {
          fontSize: fontSize.xs,
          fontWeight: fontWeight.medium,
        },
        tabBarIcon: ({ focused, color, size }) => {
          const iconSet = TAB_ICONS[route.name];
          const iconName = focused ? iconSet.active : iconSet.inactive;
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name={ROUTES.HOME}
        component={HomeScreen}
        options={{ title: 'Kisora', tabBarLabel: 'Home' }}
      />
      <Tab.Screen
        name={ROUTES.SCHEMES}
        component={SchemesScreen}
        options={{ title: 'Schemes', tabBarLabel: 'Schemes' }}
      />
      <Tab.Screen
        name={ROUTES.ELIGIBILITY}
        component={EligibilityScreen}
        options={{ title: 'Eligibility', tabBarLabel: 'Eligibility' }}
      />
      <Tab.Screen
        name={ROUTES.SAVED_SCHEMES}
        component={SavedSchemesScreen}
        options={{ title: 'Saved Schemes', tabBarLabel: 'Saved' }}
      />
      <Tab.Screen
        name={ROUTES.PROFILE}
        component={ProfileScreen}
        options={{ title: 'Profile', tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  );
}
