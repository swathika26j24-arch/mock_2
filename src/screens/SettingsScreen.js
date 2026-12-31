import { ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  Button,
  Card,
  LanguageSelector,
  ScreenContainer,
  SectionHeader,
} from '../components';
import { useApp } from '../context';
import { useTranslation } from '../hooks';
import { colors, fontSize, layout, spacing } from '../theme';

export function SettingsScreen() {
  const { resetOnboarding } = useApp();
  const { language, setLanguage, t } = useTranslation();

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.description}>{t.settings.description}</Text>

        <View style={styles.section}>
          <SectionHeader title={t.settings.languageSection} />
          <Card variant="elevated" style={styles.card}>
            <Text style={styles.hint}>{t.settings.languageHint}</Text>
            <LanguageSelector value={language} onChange={setLanguage} />
          </Card>
        </View>

        <View style={styles.section}>
          <SectionHeader title={t.settings.onboardingSection} />
          <Card variant="elevated" style={styles.card}>
            <Button
              title={t.settings.replayOnboarding}
              variant="outline"
              leftIcon="refresh-outline"
              onPress={resetOnboarding}
            />
          </Card>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingVertical: spacing.md,
    gap: layout.sectionGap,
  },
  description: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  section: {
    gap: layout.itemGap,
  },
  card: {
    gap: spacing.md,
  },
  hint: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
});
