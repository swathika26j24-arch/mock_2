import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useApp } from '../context';
import { useTranslation } from '../hooks';
import {
  AboutScreen,
  ApplicationGuideScreen,
  CompareScreen,
  FaqsScreen,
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
  const { t } = useTranslation();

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
          headerBackButtonDisplayMode: 'minimal',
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
              options={{ title: t.nav.detailsHeader }}
            />
            <Stack.Screen
              name={ROUTES.COMPARE}
              component={CompareScreen}
              options={{ title: t.nav.compareHeader }}
            />
            <Stack.Screen
              name={ROUTES.APPLICATION_GUIDE}
              component={ApplicationGuideScreen}
              options={{ title: t.nav.guideHeader }}
            />
            <Stack.Screen
              name={ROUTES.HISTORY}
              component={HistoryScreen}
              options={{ title: t.nav.historyHeader }}
            />
            <Stack.Screen
              name={ROUTES.SETTINGS}
              component={SettingsScreen}
              options={{ title: t.nav.settingsHeader }}
            />
            <Stack.Screen
              name={ROUTES.HELP}
              component={HelpScreen}
              options={{ title: t.nav.helpHeader }}
            />
            <Stack.Screen
              name={ROUTES.FAQS}
              component={FaqsScreen}
              options={{ title: t.nav.faqsHeader }}
            />
            <Stack.Screen
              name={ROUTES.ABOUT}
              component={AboutScreen}
              options={{ title: t.nav.aboutHeader }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
