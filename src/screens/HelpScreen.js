import { ScrollView, StyleSheet, Text } from 'react-native';
import { ScreenContainer } from '../components';
import { colors, fontSize, spacing } from '../theme';

export function HelpScreen() {
  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.description}>
          Frequently asked questions, scheme glossary, troubleshooting tips, and
          support/feedback options.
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
  description: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    lineHeight: 22,
  },
});
