import { useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  Button,
  Card,
  CategoryChip,
  Input,
  SchemeCard,
  ScreenContainer,
} from '../components';
import { useApp } from '../context';
import {
  FARMER_SCHEMES_DATASET_META,
  SCHEME_CATEGORIES,
  SCHEMES,
  getCategoryById,
} from '../data';
import { useTranslation } from '../hooks';
import { ROUTES } from '../navigation/routes';
import { colors, fontSize, fontWeight, layout, radius, spacing } from '../theme';

const ALL_CATEGORY_ID = 'all';

export function SchemesScreen({ navigation, route }) {
  const { toggleSavedScheme, isSchemeSaved } = useApp();
  const { language, t } = useTranslation();

  const [selectedCategory, setSelectedCategory] = useState(
    route?.params?.category || ALL_CATEGORY_ID
  );
  const [searchQuery, setSearchQuery] = useState(route?.params?.query || '');

  useEffect(() => {
    if (route?.params?.category !== undefined) {
      setSelectedCategory(route.params.category || ALL_CATEGORY_ID);
    }
    if (route?.params?.query !== undefined) {
      setSearchQuery(route.params.query || '');
    }
  }, [route?.params?.category, route?.params?.query]);

  const categoryChips = useMemo(
    () => [
      {
        id: ALL_CATEGORY_ID,
        icon: 'apps-outline',
        label: t.schemes.allCategory,
      },
      ...SCHEME_CATEGORIES.map((category) => ({
        id: category.id,
        icon: category.icon,
        label: category.label[language] || category.label.en,
      })),
    ],
    [language, t.schemes.allCategory]
  );

  const filteredSchemes = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();

    return SCHEMES.filter((scheme) => {
      if (
        selectedCategory !== ALL_CATEGORY_ID &&
        scheme.categoryId !== selectedCategory
      ) {
        return false;
      }

      if (!normalized) return true;

      const category = getCategoryById(scheme.categoryId);
      const haystack = [
        scheme.title.en,
        scheme.title.ta,
        scheme.summary.en,
        scheme.summary.ta,
        scheme.benefit.en,
        scheme.benefit.ta,
        scheme.level.en,
        scheme.level.ta,
        category?.label.en || '',
        category?.label.ta || '',
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalized);
    });
  }, [selectedCategory, searchQuery]);

  const hasActiveFilters =
    selectedCategory !== ALL_CATEGORY_ID || searchQuery.trim().length > 0;

  function resetFilters() {
    setSelectedCategory(ALL_CATEGORY_ID);
    setSearchQuery('');
  }

  function renderCategoryItem({ item }) {
    return (
      <CategoryChip
        icon={item.icon}
        label={item.label}
        active={selectedCategory === item.id}
        onPress={() => setSelectedCategory(item.id)}
      />
    );
  }

  function renderSchemeItem({ item }) {
    const category = getCategoryById(item.categoryId);
    return (
      <SchemeCard
        title={item.title[language] || item.title.en}
        summary={item.summary[language] || item.summary.en}
        categoryLabel={category?.label[language] || category?.label.en}
        levelLabel={item.level[language] || item.level.en}
        benefitLabel={item.benefit[language] || item.benefit.en}
        deadlineLabel={item.deadline[language] || item.deadline.en}
        saved={isSchemeSaved(item.id)}
        onToggleSave={() => toggleSavedScheme(item.id)}
        onPress={() =>
          navigation.navigate(ROUTES.SCHEME_DETAILS, { schemeId: item.id })
        }
        onOpenGuide={() =>
          navigation.navigate(ROUTES.APPLICATION_GUIDE, { schemeId: item.id })
        }
        guideLabel={t.schemes.openGuide}
      />
    );
  }

  const resultsLabel =
    filteredSchemes.length === 1
      ? t.schemes.resultsSingle
      : t.schemes.resultsPlural;

  return (
    <ScreenContainer style={styles.container}>
      {/* Fixed search & category filters so FlatList updates never dismiss the keyboard */}
      <View style={styles.controls}>
        <Input
          placeholder={t.schemes.searchPlaceholder}
          value={searchQuery}
          onChangeText={setSearchQuery}
          leftIcon="search-outline"
          rightIcon={searchQuery ? 'close-circle' : undefined}
          onRightIconPress={() => setSearchQuery('')}
          returnKeyType="search"
        />

        <FlatList
          data={categoryChips}
          renderItem={renderCategoryItem}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContent}
        />

        <View style={styles.metaRow}>
          <Text style={styles.countText}>
            {filteredSchemes.length} {resultsLabel}
          </Text>

          <View style={styles.metaActions}>
            {hasActiveFilters ? (
              <TouchableOpacity
                onPress={resetFilters}
                activeOpacity={0.75}
                hitSlop={8}
              >
                <Text style={styles.resetText}>{t.schemes.resetFilters}</Text>
              </TouchableOpacity>
            ) : null}
            <TouchableOpacity
              onPress={() =>
                navigation.navigate(ROUTES.COMPARE, {
                  schemeIds: filteredSchemes.slice(0, 2).map((s) => s.id),
                })
              }
              activeOpacity={0.75}
              style={styles.comparePill}
            >
              <Ionicons
                name="git-compare-outline"
                size={14}
                color={colors.primary}
              />
              <Text style={styles.compareText}>{t.schemes.compareAction}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <FlatList
        data={filteredSchemes}
        renderItem={renderSchemeItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <View style={styles.sampleBanner}>
            <Ionicons
              name="information-circle-outline"
              size={16}
              color={colors.warning}
            />
            <Text style={styles.sampleText}>
              {t.schemes.sampleNoticePrefix}{' '}
              {FARMER_SCHEMES_DATASET_META.sampleVerificationDate}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <Card variant="cream" style={styles.emptyCard}>
            <Ionicons
              name="search-outline"
              size={30}
              color={colors.textMuted}
            />
            <Text style={styles.emptyTitle}>{t.schemes.emptyTitle}</Text>
            <Text style={styles.emptySubtitle}>{t.schemes.emptySubtitle}</Text>
            <Button
              title={t.schemes.clearFilters}
              variant="outline"
              size="sm"
              onPress={resetFilters}
            />
          </Card>
        }
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 0,
  },
  controls: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    gap: spacing.sm + 4,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  categoriesContent: {
    gap: spacing.sm,
    paddingRight: spacing.xs,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  countText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.textSecondary,
  },
  metaActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  resetText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.textMuted,
  },
  comparePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs + 1,
    borderRadius: radius.full,
  },
  compareText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    color: colors.primaryDark,
  },
  listContent: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
  },
  sampleBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    backgroundColor: colors.warningLight,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.sm,
    marginBottom: layout.itemGap,
  },
  sampleText: {
    flex: 1,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    color: colors.textPrimary,
  },
  separator: {
    height: layout.itemGap,
  },
  emptyCard: {
    alignItems: 'center',
    gap: spacing.xs + 2,
    paddingVertical: spacing.xl,
    marginTop: spacing.md,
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
