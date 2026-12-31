import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useApp } from '../context';
import {
  ApplicationGuideScreen,
  CompareScreen,
  HelpScreen,
  HistoryScreen,
  OnboardingScreen,
  SchemeDetailsScreen,
  SettingsScreen,
  SplashScreen,
} from '../screens';
import { colors, fontSize, fontWeight } from '../theme';
import { MainTabNavigator } from './MainTabNavigator';
import { ROUTES } from './routes';

const Stack = createNativeStackNavigator();

export function AppNavigator() {
  const { showSplash, hasOnboarded } = useApp();

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.white },
          headerShadowVisible: false,
          headerTintColor: colors.primary,
          headerTitleStyle: {
            fontWeight: fontWeight.bold,
            fontSize: fontSize.lg,
            color: colors.textPrimary,
          },
          contentStyle: { backgroundColor: colors.background },
          headerBackTitleVisible: false,
        }}
      >
        {!hasOnboarded ? (
          <Stack.Screen
            name={ROUTES.ONBOARDING}
            component={OnboardingScreen}
            options={{ headerShown: false }}
          />
        ) : (
          <>
            <Stack.Screen
              name={ROUTES.MAIN_TABS}
              component={MainTabNavigator}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name={ROUTES.SCHEME_DETAILS}
              component={SchemeDetailsScreen}
              options={{ title: 'Scheme Details' }}
            />
            <Stack.Screen
              name={ROUTES.COMPARE}
              component={CompareScreen}
              options={{ title: 'Compare Schemes' }}
            />
            <Stack.Screen
              name={ROUTES.APPLICATION_GUIDE}
              component={ApplicationGuideScreen}
              options={{ title: 'Application Guide' }}
            />
            <Stack.Screen
              name={ROUTES.HISTORY}
              component={HistoryScreen}
              options={{ title: 'History' }}
            />
            <Stack.Screen
              name={ROUTES.SETTINGS}
              component={SettingsScreen}
              options={{ title: 'Settings' }}
            />
            <Stack.Screen
              name={ROUTES.HELP}
              component={HelpScreen}
              options={{ title: 'Help & Support' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
