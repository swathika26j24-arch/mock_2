import { useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  ScrollView,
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
  FilterChip,
  Input,
  SchemeCard,
  ScreenContainer,
} from '../components';
import { useApp } from '../context';
import { useTranslation } from '../hooks';
import { ROUTES } from '../navigation/routes';
import {
  applySchemeFilters,
  getAllCategories,
  getAllSchemes,
  getCategoryById,
  getDatasetMeta,
  getFilterOptions,
} from '../services';
import { colors, fontSize, fontWeight, layout, radius, spacing } from '../theme';

const ALL_VALUE = 'all';
const {
  states: STATE_FILTERS,
  benefitTypes: BENEFIT_TYPE_FILTERS,
  coverages: COVERAGE_FILTERS,
} = getFilterOptions();
const SCHEME_CATEGORIES = getAllCategories();
const SCHEMES = getAllSchemes();
const FARMER_SCHEMES_DATASET_META = getDatasetMeta();

function findFilterLabel(list, id, language) {
  const match = list.find((item) => item.id === id);
  return match ? match.label[language] || match.label.en : '';
}

export function SchemesScreen({ navigation, route }) {
  const { toggleSavedScheme, isSchemeSaved } = useApp();
  const { language, t } = useTranslation();

  const [selectedCategory, setSelectedCategory] = useState(
    route?.params?.category || ALL_VALUE
  );
  const [selectedState, setSelectedState] = useState(ALL_VALUE);
  const [selectedBenefitType, setSelectedBenefitType] = useState(ALL_VALUE);
  const [selectedCoverage, setSelectedCoverage] = useState(ALL_VALUE);
  const [searchQuery, setSearchQuery] = useState(route?.params?.query || '');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    if (route?.params?.category !== undefined) {
      setSelectedCategory(route.params.category || ALL_VALUE);
    }
    if (route?.params?.query !== undefined) {
      setSearchQuery(route.params.query || '');
    }
  }, [route?.params?.category, route?.params?.query]);

  const categoryChips = useMemo(
    () => [
      {
        id: ALL_VALUE,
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

  const filteredSchemes = useMemo(
    () =>
      applySchemeFilters(
        {
          category: selectedCategory,
          state: selectedState,
          benefitType: selectedBenefitType,
          coverage: selectedCoverage,
          query: searchQuery,
        },
        SCHEMES,
        getCategoryById
      ),
    [
      selectedCategory,
      selectedState,
      selectedBenefitType,
      selectedCoverage,
      searchQuery,
    ]
  );

  const advancedFilterCount = useMemo(() => {
    let count = 0;
    if (selectedState !== ALL_VALUE) count += 1;
    if (selectedBenefitType !== ALL_VALUE) count += 1;
    if (selectedCoverage !== ALL_VALUE) count += 1;
    return count;
  }, [selectedState, selectedBenefitType, selectedCoverage]);

  const hasActiveFilters =
    selectedCategory !== ALL_VALUE ||
    advancedFilterCount > 0 ||
    searchQuery.trim().length > 0;

  const activeTags = useMemo(() => {
    const tags = [];
    if (selectedState !== ALL_VALUE) {
      tags.push({
        key: 'state',
        label: findFilterLabel(STATE_FILTERS, selectedState, language),
        onRemove: () => setSelectedState(ALL_VALUE),
      });
    }
    if (selectedBenefitType !== ALL_VALUE) {
      tags.push({
        key: 'benefitType',
        label: findFilterLabel(
          BENEFIT_TYPE_FILTERS,
          selectedBenefitType,
          language
        ),
        onRemove: () => setSelectedBenefitType(ALL_VALUE),
      });
    }
    if (selectedCoverage !== ALL_VALUE) {
      tags.push({
        key: 'coverage',
        label: findFilterLabel(COVERAGE_FILTERS, selectedCoverage, language),
        onRemove: () => setSelectedCoverage(ALL_VALUE),
      });
    }
    return tags;
  }, [selectedState, selectedBenefitType, selectedCoverage, language]);

  function clearAllFilters() {
    setSelectedCategory(ALL_VALUE);
    setSelectedState(ALL_VALUE);
    setSelectedBenefitType(ALL_VALUE);
    setSelectedCoverage(ALL_VALUE);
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
      {/* Fixed search & filters header so keyboard never loses focus on input */}
      <View style={styles.controls}>
        <View style={styles.searchRow}>
          <Input
            containerStyle={styles.searchInput}
            placeholder={t.schemes.searchPlaceholder}
            value={searchQuery}
            onChangeText={setSearchQuery}
            leftIcon="search-outline"
            rightIcon={searchQuery ? 'close-circle' : undefined}
            onRightIconPress={() => setSearchQuery('')}
            returnKeyType="search"
          />
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setShowFilters((prev) => !prev)}
            style={[
              styles.filterToggle,
              (showFilters || advancedFilterCount > 0) &&
                styles.filterToggleActive,
            ]}
            accessibilityRole="button"
            accessibilityLabel={t.schemes.filtersButton}
          >
            <Ionicons
              name="options-outline"
              size={20}
              color={
                showFilters || advancedFilterCount > 0
                  ? colors.white
                  : colors.primary
              }
            />
            {advancedFilterCount > 0 ? (
              <View style={styles.filterBadge}>
                <Text style={styles.filterBadgeText}>
                  {advancedFilterCount}
                </Text>
              </View>
            ) : null}
          </TouchableOpacity>
        </View>

        {showFilters ? (
          <Card variant="elevated" style={styles.filterPanel}>
            <View style={styles.filterGroup}>
              <Text style={styles.filterLabel}>{t.schemes.stateLabel}</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filterChipsRow}
              >
                {STATE_FILTERS.map((item) => (
                  <FilterChip
                    key={item.id}
                    label={item.label[language] || item.label.en}
                    active={selectedState === item.id}
                    onPress={() => setSelectedState(item.id)}
                  />
                ))}
              </ScrollView>
            </View>

            <View style={styles.filterGroup}>
              <Text style={styles.filterLabel}>
                {t.schemes.benefitTypeLabel}
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filterChipsRow}
              >
                {BENEFIT_TYPE_FILTERS.map((item) => (
                  <FilterChip
                    key={item.id}
                    label={item.label[language] || item.label.en}
                    active={selectedBenefitType === item.id}
                    onPress={() => setSelectedBenefitType(item.id)}
                  />
                ))}
              </ScrollView>
            </View>

            <View style={styles.filterGroup}>
              <Text style={styles.filterLabel}>{t.schemes.coverageLabel}</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filterChipsRow}
              >
                {COVERAGE_FILTERS.map((item) => (
                  <FilterChip
                    key={item.id}
                    label={item.label[language] || item.label.en}
                    active={selectedCoverage === item.id}
                    onPress={() => setSelectedCoverage(item.id)}
                  />
                ))}
              </ScrollView>
            </View>

            <View style={styles.filterFooter}>
              <Button
                title={t.schemes.clearFilters}
                variant="outline"
                size="sm"
                onPress={clearAllFilters}
                style={styles.filterFooterBtn}
              />
              <Button
                title={`${t.schemes.doneAction} (${filteredSchemes.length})`}
                size="sm"
                onPress={() => setShowFilters(false)}
                style={styles.filterFooterBtn}
              />
            </View>
          </Card>
        ) : null}

        <FlatList
          data={categoryChips}
          renderItem={renderCategoryItem}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContent}
        />

        {activeTags.length > 0 ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.activeTagsRow}
          >
            {activeTags.map((tag) => (
              <TouchableOpacity
                key={tag.key}
                activeOpacity={0.75}
                onPress={tag.onRemove}
                style={styles.activeTag}
              >
                <Text style={styles.activeTagText}>{tag.label}</Text>
                <Ionicons name="close" size={14} color={colors.primaryDark} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        ) : null}

        <View style={styles.metaRow}>
          <Text style={styles.countText}>
            {filteredSchemes.length} {resultsLabel}
          </Text>

          <View style={styles.metaActions}>
            {hasActiveFilters ? (
              <TouchableOpacity
                onPress={clearAllFilters}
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
            <View style={styles.emptyIconWrap}>
              <Ionicons
                name="filter-outline"
                size={28}
                color={colors.primary}
              />
            </View>
            <Text style={styles.emptyTitle}>{t.schemes.emptyTitle}</Text>
            <Text style={styles.emptySubtitle}>{t.schemes.emptySubtitle}</Text>
            <Button
              title={t.schemes.clearFilters}
              leftIcon="refresh-outline"
              size="sm"
              onPress={clearAllFilters}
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
    gap: spacing.sm + 2,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  searchInput: {
    flex: 1,
  },
  filterToggle: {
    width: layout.inputHeight,
    height: layout.inputHeight,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    borderWidth: 1.25,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterToggleActive: {
    backgroundColor: colors.primary,
  },
  filterBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.primaryDark,
    borderWidth: 1.5,
    borderColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  filterBadgeText: {
    fontSize: 10,
    fontWeight: fontWeight.bold,
    color: colors.white,
  },
  filterPanel: {
    gap: spacing.sm + 4,
    padding: spacing.md,
  },
  filterGroup: {
    gap: spacing.xs + 2,
  },
  filterLabel: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  filterChipsRow: {
    gap: spacing.xs + 2,
    paddingRight: spacing.xs,
  },
  filterFooter: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingTop: spacing.xs,
  },
  filterFooterBtn: {
    flex: 1,
  },
  categoriesContent: {
    gap: spacing.sm,
    paddingRight: spacing.xs,
  },
  activeTagsRow: {
    gap: spacing.xs + 2,
    paddingRight: spacing.xs,
  },
  activeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  activeTagText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    color: colors.primaryDark,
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
    color: colors.primary,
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
  emptyIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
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
    marginBottom: spacing.sm,
  },
});
