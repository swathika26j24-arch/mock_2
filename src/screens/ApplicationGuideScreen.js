import { ScrollView, StyleSheet, Text } from 'react-native';
import { ScreenContainer } from '../components';
import { colors, fontSize, fontWeight, spacing } from '../theme';

export function ApplicationGuideScreen({ route }) {
  const schemeId = route?.params?.schemeId || 'unselected';

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.meta}>Guide for scheme: {schemeId}</Text>
        <Text style={styles.description}>
          Step-by-step application checklist, required documents, official
          portal steps, and submission deadlines.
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
