import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ScreenContainer, ScreenLinkCard } from '../components';
import { ROUTES } from '../navigation/routes';
import { colors, fontSize, spacing } from '../theme';

export function EligibilityScreen({ navigation }) {
  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.description}>
          Guided eligibility checker collecting age, state, income, category,
          and occupation to match relevant schemes.
        </Text>
        <View style={styles.list}>
          <ScreenLinkCard
            icon="list-outline"
            title="View Matching Schemes"
            subtitle="Navigate to Schemes catalog"
            onPress={() => navigation.navigate(ROUTES.SCHEMES)}
          />
          <ScreenLinkCard
            icon="document-text-outline"
            title="Preview Matched Scheme"
            subtitle="Open SchemeDetails screen"
            onPress={() =>
              navigation.navigate(ROUTES.SCHEME_DETAILS, { schemeId: 'match-1' })
            }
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
  list: {
    gap: spacing.sm,
  },
});
