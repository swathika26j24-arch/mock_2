import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  Button,
  Card,
  LanguageSelector,
  ScreenContainer,
  ScreenHeader,
  SectionHeader,
} from '../components';
import { useApp } from '../context';
import { useTranslation } from '../hooks';
import { colors, fontSize, fontWeight, layout, radius, spacing } from '../theme';

export function SettingsScreen() {
  const { resetOnboarding } = useApp();
  const { language, setLanguage, t } = useTranslation();

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          variant="surface"
          eyebrow={t.settings.eyebrow}
          title={t.settings.title}
          subtitle={t.settings.description}
        />

        <View style={styles.section}>
          <SectionHeader title={t.settings.languageSection} />
          <Card variant="elevated" style={styles.card}>
            <Text style={styles.hint}>{t.settings.languageHint}</Text>
            <LanguageSelector value={language} onChange={setLanguage} />
            <View style={styles.savedRow}>
              <Ionicons
                name="checkmark-circle"
                size={15}
                color={colors.success}
              />
              <Text style={styles.savedText}>{t.settings.savedStatus}</Text>
            </View>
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
    paddingBottom: spacing.xl,
    gap: layout.sectionGap,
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
    lineHeight: 20,
  },
  savedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    backgroundColor: colors.successLight,
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs + 2,
    alignSelf: 'flex-start',
  },
  savedText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    color: colors.primaryDark,
  },
});
