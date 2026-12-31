import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from '../hooks';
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
  const { t } = useTranslation();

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
        options={{ title: t.nav.homeHeader, tabBarLabel: t.nav.homeTab }}
      />
      <Tab.Screen
        name={ROUTES.SCHEMES}
        component={SchemesScreen}
        options={{ title: t.nav.schemesHeader, tabBarLabel: t.nav.schemesTab }}
      />
      <Tab.Screen
        name={ROUTES.ELIGIBILITY}
        component={EligibilityScreen}
        options={{
          title: t.nav.eligibilityHeader,
          tabBarLabel: t.nav.eligibilityTab,
        }}
      />
      <Tab.Screen
        name={ROUTES.SAVED_SCHEMES}
        component={SavedSchemesScreen}
        options={{ title: t.nav.savedHeader, tabBarLabel: t.nav.savedTab }}
      />
      <Tab.Screen
        name={ROUTES.PROFILE}
        component={ProfileScreen}
        options={{ title: t.nav.profileHeader, tabBarLabel: t.nav.profileTab }}
      />
    </Tab.Navigator>
  );
}
