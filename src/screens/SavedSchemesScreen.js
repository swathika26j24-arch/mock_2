import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ScreenContainer, ScreenLinkCard } from '../components';
import { ROUTES } from '../navigation/routes';
import { colors, fontSize, spacing } from '../theme';

export function SavedSchemesScreen({ navigation }) {
  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.description}>
          Your bookmarked schemes live here for quick review, comparison, and
          application tracking.
        </Text>
        <View style={styles.list}>
          <ScreenLinkCard
            icon="document-text-outline"
            title="Open Saved Scheme"
            subtitle="Preview SchemeDetails navigation"
            onPress={() =>
              navigation.navigate(ROUTES.SCHEME_DETAILS, { schemeId: 'saved-1' })
            }
          />
          <ScreenLinkCard
            icon="git-compare-outline"
            title="Compare Saved Schemes"
            subtitle="Open Compare screen"
            onPress={() => navigation.navigate(ROUTES.COMPARE)}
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
