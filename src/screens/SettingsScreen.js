import { ScrollView, StyleSheet, Text } from 'react-native';
import { ScreenContainer } from '../components';
import { colors, fontSize, spacing } from '../theme';

export function SettingsScreen() {
  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.description}>
          Configure app language, notifications, theme preferences, cache
          management, and privacy controls.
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
