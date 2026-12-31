import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ScreenContainer, ScreenLinkCard } from '../components';
import { ROUTES } from '../navigation/routes';
import { colors, fontSize, fontWeight, spacing } from '../theme';

export function SchemesScreen({ navigation }) {
  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.description}>
          Browse, search, and filter all schemes by category, benefit type, and
          location.
        </Text>
        <View style={styles.list}>
          <ScreenLinkCard
            icon="document-text-outline"
            title="Sample Scheme Details"
            subtitle="Open SchemeDetails screen (route placeholder)"
            onPress={() =>
              navigation.navigate(ROUTES.SCHEME_DETAILS, { schemeId: 'sample-1' })
            }
          />
          <ScreenLinkCard
            icon="git-compare-outline"
            title="Compare Selected Schemes"
            subtitle="Open Compare screen"
            onPress={() =>
              navigation.navigate(ROUTES.COMPARE, {
                schemeIds: ['sample-1', 'sample-2'],
              })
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
