import { ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  Card,
  FilterChip,
  LanguageSelector,
  ScreenContainer,
  ScreenHeader,
  ScreenLinkCard,
  SectionHeader,
} from '../components';
import { useApp } from '../context';
import { STATE_FILTERS } from '../data';
import { useTranslation } from '../hooks';
import { ROUTES } from '../navigation/routes';
import { colors, fontSize, fontWeight, layout, radius, spacing } from '../theme';

const AVAILABLE_STATES = STATE_FILTERS.filter((s) => s.id !== 'all');

export function ProfileScreen({ navigation }) {
  const {
    savedSchemeIds,
    history,
    reminders,
    selectedState,
    setSelectedState,
  } = useApp();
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

        {/* Snapshot Stats */}
        <View style={styles.statsRow}>
          <Card
            variant="accent"
            style={styles.statCard}
            onPress={() => navigation.navigate(ROUTES.SAVED_SCHEMES)}
          >
            <Text style={styles.statValue}>{savedSchemeIds.length}</Text>
            <Text style={styles.statLabel} numberOfLines={1}>
              {tp.savedStat}
            </Text>
          </Card>
          <Card
            variant="cream"
            style={styles.statCard}
            onPress={() => navigation.navigate(ROUTES.HISTORY)}
          >
            <Text style={styles.statValue}>{history.length}</Text>
            <Text style={styles.statLabel} numberOfLines={1}>
              {tp.historyStat}
            </Text>
          </Card>
          <Card
            variant="elevated"
            style={styles.statCard}
            onPress={() => navigation.navigate(ROUTES.SETTINGS)}
          >
            <Text style={styles.statValue}>{reminders.length}</Text>
            <Text style={styles.statLabel} numberOfLines={1}>
              {tp.remindersStat}
            </Text>
          </Card>
        </View>

        {/* Language Preference */}
        <View style={styles.section}>
          <SectionHeader title={tp.languageStat} />
          <Card variant="elevated">
            <LanguageSelector value={language} onChange={setLanguage} />
          </Card>
        </View>

        {/* Default State Preference */}
        <View style={styles.section}>
          <SectionHeader title={tp.stateLabel} />
          <Card variant="elevated" style={styles.stateCard}>
            <Text style={styles.stateHint}>{tp.stateHint}</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.stateRow}
            >
              {AVAILABLE_STATES.map((item) => (
                <FilterChip
                  key={item.id}
                  label={item.label[language] || item.label.en}
                  active={selectedState === item.id}
                  onPress={() => setSelectedState(item.id)}
                />
              ))}
            </ScrollView>
          </Card>
        </View>

        {/* Navigation Links */}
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
            <ScreenLinkCard
              icon="information-circle-outline"
              title={t.nav.aboutHeader}
              subtitle={t.help.aboutLinkSubtitle}
              onPress={() => navigation.navigate(ROUTES.ABOUT)}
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
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    gap: 2,
  },
  statValue: {
    fontSize: fontSize.xl + 2,
    fontWeight: fontWeight.bold,
    color: colors.primaryDark,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: fontWeight.semibold,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  section: {
    gap: layout.itemGap,
  },
  stateCard: {
    gap: spacing.sm + 2,
  },
  stateHint: {
    fontSize: fontSize.xs + 1,
    color: colors.textSecondary,
    lineHeight: 19,
  },
  stateRow: {
    gap: spacing.xs + 2,
    paddingRight: spacing.xs,
  },
  list: {
    gap: layout.itemGap,
  },
});
