import { ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  Card,
  LanguageSelector,
  ScreenContainer,
  ScreenHeader,
  ScreenLinkCard,
  SectionHeader,
} from '../components';
import { useApp } from '../context';
import { useTranslation } from '../hooks';
import { ROUTES } from '../navigation/routes';
import { colors, fontSize, fontWeight, layout, radius, spacing } from '../theme';

export function ProfileScreen({ navigation }) {
  const { savedSchemeIds, history } = useApp();
  const { language, setLanguage, t } = useTranslation();
  const tp = t.profile;

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          variant="surface"
          eyebrow={tp.eyebrow}
          title={tp.title}
          subtitle={tp.subtitle}
        />

        <View style={styles.statsRow}>
          <Card variant="accent" style={styles.statCard}>
            <Text style={styles.statValue}>{savedSchemeIds.length}</Text>
            <Text style={styles.statLabel}>{tp.savedStat}</Text>
          </Card>
          <Card variant="cream" style={styles.statCard}>
            <Text style={styles.statValue}>{history.length}</Text>
            <Text style={styles.statLabel}>{tp.historyStat}</Text>
          </Card>
        </View>

        <View style={styles.section}>
          <SectionHeader title={tp.languageStat} />
          <Card variant="elevated">
            <LanguageSelector value={language} onChange={setLanguage} />
          </Card>
        </View>

        <View style={styles.section}>
          <SectionHeader title={tp.moreTitle} />
          <View style={styles.list}>
            <ScreenLinkCard
              icon="time-outline"
              title={tp.historyTitle}
              subtitle={tp.historySubtitle}
              onPress={() => navigation.navigate(ROUTES.HISTORY)}
            />
            <ScreenLinkCard
              icon="settings-outline"
              title={tp.settingsTitle}
              subtitle={tp.settingsSubtitle}
              onPress={() => navigation.navigate(ROUTES.SETTINGS)}
            />
            <ScreenLinkCard
              icon="help-circle-outline"
              title={tp.helpTitle}
              subtitle={tp.helpSubtitle}
              onPress={() => navigation.navigate(ROUTES.HELP)}
            />
          </View>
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
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    borderRadius: radius.lg,
    gap: 2,
  },
  statValue: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.bold,
    color: colors.primaryDark,
  },
  statLabel: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  section: {
    gap: layout.itemGap,
  },
  list: {
    gap: layout.itemGap,
  },
});
