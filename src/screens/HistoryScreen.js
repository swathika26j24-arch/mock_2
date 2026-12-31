import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ScreenContainer, ScreenLinkCard } from '../components';
import { ROUTES } from '../navigation/routes';
import { colors, fontSize, spacing } from '../theme';

export function HistoryScreen({ navigation }) {
  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.description}>
          Chronological activity log of recently viewed schemes, eligibility
          checks, and opened application guides.
        </Text>
        <View style={styles.list}>
          <ScreenLinkCard
            icon="document-text-outline"
            title="Recently Viewed Scheme"
            subtitle="Reopen SchemeDetails"
            onPress={() =>
              navigation.navigate(ROUTES.SCHEME_DETAILS, {
                schemeId: 'recent-1',
              })
            }
          />
          <ScreenLinkCard
            icon="clipboard-outline"
            title="Last Application Guide"
            subtitle="Resume ApplicationGuide"
            onPress={() =>
              navigation.navigate(ROUTES.APPLICATION_GUIDE, {
                schemeId: 'recent-1',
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
