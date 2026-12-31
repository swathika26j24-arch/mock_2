import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  Button,
  Card,
  CategoryChip,
  Input,
  SchemeCard,
  ScreenContainer,
  ScreenHeader,
  ScreenLinkCard,
  SectionHeader,
} from '../components';
import { useApp } from '../context';
import {
  SCHEME_CATEGORIES,
  SCHEMES,
  getCategoryById,
} from '../data';
import { useTranslation } from '../hooks';
import { ROUTES } from '../navigation/routes';
import { colors, fontSize, fontWeight, layout, spacing } from '../theme';

export function HomeScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const { savedSchemeIds, toggleSavedScheme, isSchemeSaved } = useApp();
  const { language, t } = useTranslation();

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const featuredSchemes = useMemo(() => {
    const pool = normalizedQuery
      ? SCHEMES
      : SCHEMES.filter((scheme) => scheme.featured);

    if (!normalizedQuery) return pool;

    return pool.filter((scheme) => {
      const category = getCategoryById(scheme.categoryId);
      const haystack = [
        scheme.title.en,
        scheme.title.ta,
        scheme.summary.en,
        scheme.summary.ta,
        category?.label.en || '',
        category?.label.ta || '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [normalizedQuery]);

  const savedSchemes = useMemo(
    () =>
      savedSchemeIds
        .map((id) => SCHEMES.find((scheme) => scheme.id === id))
        .filter(Boolean)
        .slice(0, 2),
    [savedSchemeIds]
  );

  const guideShortcuts = useMemo(() => SCHEMES.slice(0, 3), []);

  function openSchemeDetails(schemeId) {
    navigation.navigate(ROUTES.SCHEME_DETAILS, { schemeId });
  }

  function openApplicationGuide(schemeId) {
    navigation.navigate(ROUTES.APPLICATION_GUIDE, { schemeId });
  }

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <ScreenHeader
          variant="green"
          eyebrow={t.home.eyebrow}
          title={t.appName}
          subtitle={t.home.subtitle}
        />

        {/* Search & Primary Actions */}
        <Card variant="elevated" style={styles.searchCard}>
          <Input
            placeholder={t.home.searchPlaceholder}
            value={searchQuery}
            onChangeText={setSearchQuery}
            leftIcon="search-outline"
            rightIcon={searchQuery ? 'close-circle' : undefined}
            onRightIconPress={() => setSearchQuery('')}
            returnKeyType="search"
            onSubmitEditing={() =>
              navigation.navigate(ROUTES.SCHEMES, { query: searchQuery.trim() })
            }
          />
          <View style={styles.ctaRow}>
            <Button
              title={t.home.checkEligibility}
              leftIcon="checkmark-circle-outline"
              style={styles.ctaBtn}
              onPress={() => navigation.navigate(ROUTES.ELIGIBILITY)}
            />
            <Button
              title={t.home.compare}
              variant="secondary"
              leftIcon="git-compare-outline"
              style={styles.ctaBtn}
              onPress={() => navigation.navigate(ROUTES.COMPARE)}
            />
          </View>
        </Card>

        {/* Scheme Categories */}
        <View style={styles.section}>
          <SectionHeader
            title={t.home.categoriesTitle}
            actionLabel={t.home.seeAll}
            onAction={() => navigation.navigate(ROUTES.SCHEMES)}
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesRow}
          >
            {SCHEME_CATEGORIES.map((category) => (
              <CategoryChip
                key={category.id}
                icon={category.icon}
                label={category.label[language] || category.label.en}
                onPress={() =>
                  navigation.navigate(ROUTES.SCHEMES, {
                    category: category.id,
                  })
                }
              />
            ))}
          </ScrollView>
        </View>

        {/* Featured Schemes */}
        <View style={styles.section}>
          <SectionHeader
            title={t.home.featuredTitle}
            actionLabel={t.home.allSchemes}
            onAction={() => navigation.navigate(ROUTES.SCHEMES)}
          />

          {featuredSchemes.length > 0 ? (
            <View style={styles.list}>
              {featuredSchemes.map((scheme) => {
                const category = getCategoryById(scheme.categoryId);
                return (
                  <SchemeCard
                    key={scheme.id}
                    title={scheme.title[language] || scheme.title.en}
                    summary={scheme.summary[language] || scheme.summary.en}
                    categoryLabel={
                      category?.label[language] || category?.label.en
                    }
                    levelLabel={scheme.level[language] || scheme.level.en}
                    benefitLabel={scheme.benefit[language] || scheme.benefit.en}
                    deadlineLabel={
                      scheme.deadline[language] || scheme.deadline.en
                    }
                    saved={isSchemeSaved(scheme.id)}
                    onToggleSave={() => toggleSavedScheme(scheme.id)}
                    onPress={() => openSchemeDetails(scheme.id)}
                    onOpenGuide={() => openApplicationGuide(scheme.id)}
                    guideLabel={t.home.openGuide}
                  />
                );
              })}
            </View>
          ) : (
            <Card variant="cream" style={styles.emptyCard}>
              <Ionicons name="search-outline" size={28} color={colors.textMuted} />
              <Text style={styles.emptyTitle}>{t.home.emptySearchTitle}</Text>
              <Text style={styles.emptySubtitle}>
                {t.home.emptySearchSubtitle}
              </Text>
              <Button
                title={t.home.clearSearch}
                variant="outline"
                size="sm"
                onPress={() => setSearchQuery('')}
              />
            </Card>
          )}
        </View>

        {/* Saved Schemes */}
        <View style={styles.section}>
          <SectionHeader
            title={`${t.home.savedTitle} (${savedSchemeIds.length})`}
            actionLabel={t.home.viewSaved}
            onAction={() => navigation.navigate(ROUTES.SAVED_SCHEMES)}
          />

          {savedSchemes.length > 0 ? (
            <View style={styles.list}>
              {savedSchemes.map((scheme) => (
                <ScreenLinkCard
                  key={scheme.id}
                  icon="bookmark"
                  variant="accent"
                  title={scheme.title[language] || scheme.title.en}
                  subtitle={scheme.benefit[language] || scheme.benefit.en}
                  onPress={() => openSchemeDetails(scheme.id)}
                />
              ))}
            </View>
          ) : (
            <Card variant="cream" style={styles.emptyCard}>
              <Ionicons
                name="bookmark-outline"
                size={26}
                color={colors.textMuted}
              />
              <Text style={styles.emptyTitle}>{t.home.emptySavedTitle}</Text>
              <Text style={styles.emptySubtitle}>
                {t.home.emptySavedSubtitle}
              </Text>
            </Card>
          )}
        </View>

        {/* Application Guide Shortcuts */}
        <View style={styles.section}>
          <SectionHeader title={t.home.guidesTitle} />
          <Text style={styles.sectionHint}>{t.home.guidesHint}</Text>
          <View style={styles.list}>
            {guideShortcuts.map((scheme) => (
              <ScreenLinkCard
                key={scheme.id}
                icon="clipboard-outline"
                title={scheme.title[language] || scheme.title.en}
                subtitle={`${scheme.documentsCount} ${t.home.documentsSuffix}`}
                onPress={() => openApplicationGuide(scheme.id)}
              />
            ))}
          </View>
        </View>

        {/* More Resources */}
        <View style={styles.section}>
          <SectionHeader title={t.home.moreTitle} />
          <View style={styles.list}>
            <ScreenLinkCard
              icon="time-outline"
              title={t.home.historyTitle}
              subtitle={t.home.historySubtitle}
              onPress={() => navigation.navigate(ROUTES.HISTORY)}
            />
            <ScreenLinkCard
              icon="help-circle-outline"
              title={t.home.helpTitle}
              subtitle={t.home.helpSubtitle}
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
  searchCard: {
    gap: spacing.md,
  },
  ctaRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  ctaBtn: {
    flex: 1,
  },
  section: {
    gap: layout.itemGap,
  },
  sectionHint: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: -spacing.xs,
    lineHeight: 20,
  },
  categoriesRow: {
    gap: spacing.sm,
    paddingRight: spacing.xs,
  },
  list: {
    gap: layout.itemGap,
  },
  emptyCard: {
    alignItems: 'center',
    gap: spacing.xs + 2,
    paddingVertical: spacing.lg,
  },
  emptyTitle: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: spacing.xs,
  },
});
