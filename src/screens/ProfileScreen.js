import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ScreenContainer, ScreenLinkCard } from '../components';
import { ROUTES } from '../navigation/routes';
import { colors, fontSize, fontWeight, spacing } from '../theme';

export function ProfileScreen({ navigation }) {
  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.description}>
          Manage your personal details used to pre-fill eligibility checks, and
          access account utilities below.
        </Text>
        <Text style={styles.sectionTitle}>More</Text>
        <View style={styles.list}>
          <ScreenLinkCard
            icon="time-outline"
            title="History"
            subtitle="Viewed schemes and past eligibility checks"
            onPress={() => navigation.navigate(ROUTES.HISTORY)}
          />
          <ScreenLinkCard
            icon="settings-outline"
            title="Settings"
            subtitle="Language, notifications, and privacy preferences"
            onPress={() => navigation.navigate(ROUTES.SETTINGS)}
          />
          <ScreenLinkCard
            icon="help-circle-outline"
            title="Help & Support"
            subtitle="FAQs, glossary, and contact options"
            onPress={() => navigation.navigate(ROUTES.HELP)}
          />
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingVertical: spacing.lg,
    gap: spacing.md,
  },
  description: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  sectionTitle: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  list: {
    gap: spacing.sm,
  },
});
