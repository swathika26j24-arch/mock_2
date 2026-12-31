import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ScreenContainer, ScreenLinkCard } from '../components';
import { ROUTES } from '../navigation/routes';
import { colors, fontSize, fontWeight, spacing } from '../theme';

export function SchemeDetailsScreen({ navigation, route }) {
  const schemeId = route?.params?.schemeId || 'unselected';

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.badge}>Scheme ID: {schemeId}</Text>
        <Text style={styles.description}>
          Displays full scheme overview, benefits, eligibility summary, required
          documents, deadlines, and save/bookmark controls.
        </Text>
        <View style={styles.list}>
          <ScreenLinkCard
            icon="clipboard-outline"
            title="Application Guide"
            subtitle="Step-by-step checklist and portal instructions"
            onPress={() =>
              navigation.navigate(ROUTES.APPLICATION_GUIDE, { schemeId })
            }
          />
          <ScreenLinkCard
            icon="git-compare-outline"
            title="Compare This Scheme"
            subtitle="Compare against other schemes side by side"
            onPress={() =>
              navigation.navigate(ROUTES.COMPARE, { schemeIds: [schemeId] })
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
  badge: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.primary,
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
