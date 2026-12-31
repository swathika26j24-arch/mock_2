import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ScreenContainer, ScreenLinkCard } from '../components';
import { APP_CONFIG } from '../constants';
import { ROUTES } from '../navigation/routes';
import { colors, fontSize, fontWeight, spacing } from '../theme';

export function HomeScreen({ navigation }) {
  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>{APP_CONFIG.name}</Text>
          <Text style={styles.subtitle}>
            Discover schemes, verify eligibility, compare benefits, and follow
            step-by-step application guides.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.list}>
          <ScreenLinkCard
            icon="list-outline"
            title="Browse Schemes"
            subtitle="Explore available welfare & support schemes"
            onPress={() => navigation.navigate(ROUTES.SCHEMES)}
          />
          <ScreenLinkCard
            icon="checkmark-circle-outline"
            title="Check Eligibility"
            subtitle="Answer a few questions to find matches"
            onPress={() => navigation.navigate(ROUTES.ELIGIBILITY)}
          />
          <ScreenLinkCard
            icon="git-compare-outline"
            title="Compare Schemes"
            subtitle="Compare benefits and criteria side by side"
            onPress={() => navigation.navigate(ROUTES.COMPARE)}
          />
          <ScreenLinkCard
            icon="bookmark-outline"
            title="Saved Schemes"
            subtitle="Quick access to bookmarked schemes"
            onPress={() => navigation.navigate(ROUTES.SAVED_SCHEMES)}
          />
          <ScreenLinkCard
            icon="time-outline"
            title="History"
            subtitle="Review recently viewed schemes and checks"
            onPress={() => navigation.navigate(ROUTES.HISTORY)}
          />
          <ScreenLinkCard
            icon="help-circle-outline"
            title="Help & Support"
            subtitle="FAQs and guidance on using Kisora"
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
  header: {
    gap: spacing.xs,
    marginBottom: spacing.xs,
  },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
  },
  subtitle: {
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
