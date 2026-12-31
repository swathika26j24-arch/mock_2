import { ScrollView, StyleSheet, Text } from 'react-native';
import { ScreenContainer } from '../components';
import { colors, fontSize, fontWeight, spacing } from '../theme';

export function CompareScreen({ route }) {
  const schemeIds = route?.params?.schemeIds || [];

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.meta}>
          Selected schemes:{' '}
          {schemeIds.length > 0 ? schemeIds.join(', ') : 'None yet'}
        </Text>
        <Text style={styles.description}>
          Side-by-side comparison matrix for benefits, eligibility criteria,
          required documents, and application deadlines.
        </Text>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingVertical: spacing.lg,
    gap: spacing.md,
  },
  meta: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.primary,
  },
  description: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    lineHeight: 22,
  },
});
