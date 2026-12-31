import { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  Button,
  Card,
  FilterChip,
  Input,
  ScreenContainer,
  ScreenHeader,
  SectionHeader,
} from '../components';
import { useApp } from '../context';
import { SCHEMES, STATE_FILTERS, getCategoryById } from '../data';
import { useTranslation } from '../hooks';
import { ROUTES } from '../navigation/routes';
import { HISTORY_TYPES } from '../services';
import { colors, fontSize, fontWeight, layout, radius, spacing } from '../theme';
import { ELIGIBILITY_STATUS, evaluateAllSchemes } from '../utils';

const AVAILABLE_STATES = STATE_FILTERS.filter((s) => s.id !== 'all');

function getStatusMeta(status, te) {
  if (status === ELIGIBILITY_STATUS.POTENTIALLY_ELIGIBLE) {
    return {
      label: te.statusEligible,
      icon: 'checkmark-circle',
      color: colors.success,
      bg: colors.successLight,
    };
  }
  if (status === ELIGIBILITY_STATUS.NEEDS_REVIEW) {
    return {
      label: te.statusReview,
      icon: 'help-circle',
      color: colors.warning,
      bg: colors.warningLight,
    };
  }
  return {
    label: te.statusUnlikely,
    icon: 'close-circle',
    color: colors.error,
    bg: colors.errorLight,
  };
}

function getCheckIcon(result) {
  if (result === 'pass') return { name: 'checkmark-circle', color: colors.success };
  if (result === 'unknown') return { name: 'alert-circle', color: colors.warning };
  return { name: 'close-circle', color: colors.error };
}

export function EligibilityScreen({ navigation }) {
  const { recordHistoryEvent, selectedState } = useApp();
  const { language, t } = useTranslation();
  const te = t.eligibility;

  const [age, setAge] = useState('34');
  const [stateId, setStateId] = useState(selectedState || 'tamil-nadu');

  useEffect(() => {
    if (selectedState) {
      setStateId(selectedState);
    }
  }, [selectedState]);
  const [occupation, setOccupation] = useState('farmer');
  const [hasLand, setHasLand] = useState(true);
  const [annualIncome, setAnnualIncome] = useState('');
  const [ageError, setAgeError] = useState('');
  const [incomeError, setIncomeError] = useState('');
  const [results, setResults] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');

  const occupationOptions = useMemo(
    () => [
      { id: 'farmer', label: te.occFarmer },
      { id: 'student', label: te.occStudent },
      { id: 'worker', label: te.occWorker },
      { id: 'other', label: te.occOther },
    ],
    [te]
  );

  function handleCheck() {
    let valid = true;
    const parsedAge = Number(age.trim());
    if (!age.trim() || !Number.isFinite(parsedAge) || parsedAge < 1 || parsedAge > 120) {
      setAgeError(te.ageError);
      valid = false;
    } else {
      setAgeError('');
    }

    const trimmedIncome = annualIncome.trim();
    let parsedIncome = null;
    if (trimmedIncome.length > 0) {
      parsedIncome = Number(trimmedIncome);
      if (!Number.isFinite(parsedIncome) || parsedIncome < 0) {
        setIncomeError(te.incomeError);
        valid = false;
      } else {
        setIncomeError('');
      }
    } else {
      setIncomeError('');
    }

    if (!valid) return;

    const evaluated = evaluateAllSchemes(SCHEMES, {
      age: parsedAge,
      state: stateId,
      occupation,
      hasLand,
      annualIncome: parsedIncome,
    });
    setResults(evaluated);
    setStatusFilter('all');

    const eligibleCount = evaluated.filter(
      (item) => item.status === ELIGIBILITY_STATUS.POTENTIALLY_ELIGIBLE
    ).length;
    const reviewCount = evaluated.filter(
      (item) => item.status === ELIGIBILITY_STATUS.NEEDS_REVIEW
    ).length;
    const unlikelyCount = evaluated.filter(
      (item) => item.status === ELIGIBILITY_STATUS.UNLIKELY
    ).length;

    // Privacy minimization: record only aggregate result counts, never age/income/occupation
    recordHistoryEvent({
      type: HISTORY_TYPES.ELIGIBILITY,
      meta: {
        eligibleCount,
        reviewCount,
        unlikelyCount,
      },
    });
  }

  function handleReset() {
    setAge('');
    setStateId(selectedState || 'tamil-nadu');
    setOccupation('farmer');
    setHasLand(true);
    setAnnualIncome('');
    setAgeError('');
    setIncomeError('');
    setResults(null);
    setStatusFilter('all');
  }

  const counts = useMemo(() => {
    if (!results) return { eligible: 0, review: 0, unlikely: 0 };
    return results.reduce(
      (acc, item) => {
        if (item.status === ELIGIBILITY_STATUS.POTENTIALLY_ELIGIBLE) {
          acc.eligible += 1;
        } else if (item.status === ELIGIBILITY_STATUS.NEEDS_REVIEW) {
          acc.review += 1;
        } else {
          acc.unlikely += 1;
        }
        return acc;
      },
      { eligible: 0, review: 0, unlikely: 0 }
    );
  }, [results]);

  const visibleResults = useMemo(() => {
    if (!results) return [];
    if (statusFilter === 'all') return results;
    return results.filter((item) => item.status === statusFilter);
  }, [results, statusFilter]);

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <ScreenHeader
          variant="surface"
          eyebrow={te.eyebrow}
          title={te.title}
          subtitle={te.subtitle}
        />

        {/* Clear Non-Guarantee Disclaimer */}
        <Card variant="cream" style={styles.disclaimerCard}>
          <View style={styles.disclaimerHeader}>
            <Ionicons name="shield-outline" size={18} color={colors.warning} />
            <Text style={styles.disclaimerTitle}>{te.disclaimerTitle}</Text>
          </View>
          <Text style={styles.disclaimerBody}>{te.disclaimerBody}</Text>
        </Card>

        {/* Profile Form */}
        <View style={styles.section}>
          <SectionHeader title={te.formTitle} />
          <Card variant="elevated" style={styles.formCard}>
            <Input
              label={te.ageLabel}
              placeholder={te.agePlaceholder}
              value={age}
              onChangeText={(text) => {
                setAge(text.replace(/[^0-9]/g, ''));
                if (ageError) setAgeError('');
              }}
              keyboardType="number-pad"
              maxLength={3}
              error={ageError}
              leftIcon="person-outline"
            />

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>{te.stateLabel}</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.chipRow}
              >
                {AVAILABLE_STATES.map((item) => (
                  <FilterChip
                    key={item.id}
                    label={item.label[language] || item.label.en}
                    active={stateId === item.id}
                    onPress={() => setStateId(item.id)}
                  />
                ))}
              </ScrollView>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>{te.occupationLabel}</Text>
              <View style={styles.chipWrap}>
                {occupationOptions.map((item) => (
                  <FilterChip
                    key={item.id}
                    label={item.label}
                    active={occupation === item.id}
                    onPress={() => setOccupation(item.id)}
                  />
                ))}
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>{te.landLabel}</Text>
              <View style={styles.chipWrap}>
                <FilterChip
                  label={te.yesLabel}
                  active={hasLand === true}
                  onPress={() => setHasLand(true)}
                />
                <FilterChip
                  label={te.noLabel}
                  active={hasLand === false}
                  onPress={() => setHasLand(false)}
                />
              </View>
            </View>

            <Input
              label={te.incomeLabel}
              placeholder={te.incomePlaceholder}
              value={annualIncome}
              onChangeText={(text) => {
                setAnnualIncome(text.replace(/[^0-9]/g, ''));
                if (incomeError) setIncomeError('');
              }}
              keyboardType="number-pad"
              helperText={te.incomeHelper}
              error={incomeError}
              leftIcon="cash-outline"
            />

            <View style={styles.formActions}>
              <Button
                title={te.resetButton}
                variant="outline"
                onPress={handleReset}
                style={styles.resetBtn}
              />
              <Button
                title={te.checkButton}
                leftIcon="checkmark-done-outline"
                onPress={handleCheck}
                style={styles.checkBtn}
              />
            </View>
          </Card>
        </View>

        {/* Results */}
        {results ? (
          <View style={styles.section}>
            <SectionHeader title={`${te.resultsTitle} (${results.length})`} />

            <View style={styles.summaryRow}>
              <View style={[styles.summaryTile, { backgroundColor: colors.successLight }]}>
                <Text style={[styles.summaryCount, { color: colors.success }]}>
                  {counts.eligible}
                </Text>
                <Text style={styles.summaryLabel} numberOfLines={2}>
                  {te.statusEligible}
                </Text>
              </View>
              <View style={[styles.summaryTile, { backgroundColor: colors.warningLight }]}>
                <Text style={[styles.summaryCount, { color: colors.warning }]}>
                  {counts.review}
                </Text>
                <Text style={styles.summaryLabel} numberOfLines={2}>
                  {te.statusReview}
                </Text>
              </View>
              <View style={[styles.summaryTile, { backgroundColor: colors.errorLight }]}>
                <Text style={[styles.summaryCount, { color: colors.error }]}>
                  {counts.unlikely}
                </Text>
                <Text style={styles.summaryLabel} numberOfLines={2}>
                  {te.statusUnlikely}
                </Text>
              </View>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipRow}
            >
              <FilterChip
                label={`${te.filterAll} (${results.length})`}
                active={statusFilter === 'all'}
                onPress={() => setStatusFilter('all')}
              />
              <FilterChip
                label={`${te.statusEligible} (${counts.eligible})`}
                active={statusFilter === ELIGIBILITY_STATUS.POTENTIALLY_ELIGIBLE}
                onPress={() =>
                  setStatusFilter(ELIGIBILITY_STATUS.POTENTIALLY_ELIGIBLE)
                }
              />
              <FilterChip
                label={`${te.statusReview} (${counts.review})`}
                active={statusFilter === ELIGIBILITY_STATUS.NEEDS_REVIEW}
                onPress={() => setStatusFilter(ELIGIBILITY_STATUS.NEEDS_REVIEW)}
              />
              <FilterChip
                label={`${te.statusUnlikely} (${counts.unlikely})`}
                active={statusFilter === ELIGIBILITY_STATUS.UNLIKELY}
                onPress={() => setStatusFilter(ELIGIBILITY_STATUS.UNLIKELY)}
              />
            </ScrollView>

            {visibleResults.length > 0 ? (
              <View style={styles.resultsList}>
                {visibleResults.map((item) => {
                  const meta = getStatusMeta(item.status, te);
                  const category = getCategoryById(item.scheme.categoryId);

                  return (
                    <Card
                      key={item.scheme.id}
                      variant="elevated"
                      style={styles.resultCard}
                    >
                      <View style={styles.resultTopRow}>
                        <View
                          style={[
                            styles.statusPill,
                            { backgroundColor: meta.bg },
                          ]}
                        >
                          <Ionicons
                            name={meta.icon}
                            size={15}
                            color={meta.color}
                          />
                          <Text
                            style={[styles.statusText, { color: meta.color }]}
                          >
                            {meta.label}
                          </Text>
                        </View>
                        <Text style={styles.sampleTag}>{te.sampleRuleTag}</Text>
                      </View>

                      <View style={styles.resultHeader}>
                        <Text style={styles.schemeTitle}>
                          {item.scheme.title[language] || item.scheme.title.en}
                        </Text>
                        <Text style={styles.schemeMeta}>
                          {category?.label[language] || category?.label.en} ·{' '}
                          {item.scheme.benefit[language] ||
                            item.scheme.benefit.en}
                        </Text>
                      </View>

                      <View style={styles.checksBox}>
                        <Text style={styles.checksSummary}>
                          {item.passCount}/{item.totalChecks}{' '}
                          {te.checksPassedSuffix}
                        </Text>
                        {item.checks.map((check) => {
                          const icon = getCheckIcon(check.result);
                          return (
                            <View key={check.id} style={styles.checkRow}>
                              <Ionicons
                                name={icon.name}
                                size={16}
                                color={icon.color}
                                style={styles.checkIcon}
                              />
                              <View style={styles.checkCopy}>
                                <Text style={styles.checkLabel}>
                                  {check.label[language] || check.label.en}
                                </Text>
                                <Text style={styles.checkDetail}>
                                  {check.detail[language] || check.detail.en}
                                </Text>
                              </View>
                            </View>
                          );
                        })}
                      </View>

                      <View style={styles.resultActions}>
                        <Button
                          title={te.viewDetails}
                          size="sm"
                          style={styles.resultBtn}
                          onPress={() =>
                            navigation.navigate(ROUTES.SCHEME_DETAILS, {
                              schemeId: item.scheme.id,
                            })
                          }
                        />
                        <Button
                          title={te.applyGuide}
                          variant="secondary"
                          size="sm"
                          style={styles.resultBtn}
                          onPress={() =>
                            navigation.navigate(ROUTES.APPLICATION_GUIDE, {
                              schemeId: item.scheme.id,
                            })
                          }
                        />
                      </View>
                    </Card>
                  );
                })}
              </View>
            ) : (
              <Card variant="cream" style={styles.emptyCard}>
                <Text style={styles.emptyTitle}>{te.emptyFilterTitle}</Text>
                <Text style={styles.emptySubtitle}>{te.emptyFilterSubtitle}</Text>
              </Card>
            )}

            <Text style={styles.footerNote}>{te.footerNote}</Text>
          </View>
        ) : null}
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
  disclaimerCard: {
    backgroundColor: colors.warningLight,
    gap: spacing.xs + 2,
  },
  disclaimerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  disclaimerTitle: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
  },
  disclaimerBody: {
    fontSize: fontSize.xs + 1,
    color: colors.textSecondary,
    lineHeight: 19,
  },
  section: {
    gap: layout.itemGap,
  },
  formCard: {
    gap: spacing.md,
  },
  fieldGroup: {
    gap: spacing.xs + 2,
  },
  fieldLabel: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
  },
  chipRow: {
    gap: spacing.xs + 2,
    paddingRight: spacing.xs,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs + 2,
  },
  formActions: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingTop: spacing.xs,
  },
  resetBtn: {
    minWidth: 92,
  },
  checkBtn: {
    flex: 1,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  summaryTile: {
    flex: 1,
    borderRadius: radius.md,
    padding: spacing.sm + 2,
    alignItems: 'center',
    gap: 2,
  },
  summaryCount: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
  },
  summaryLabel: {
    fontSize: 11,
    fontWeight: fontWeight.semibold,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  resultsList: {
    gap: layout.itemGap,
  },
  resultCard: {
    gap: spacing.sm + 2,
  },
  resultTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 1,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  statusText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
  },
  sampleTag: {
    fontSize: 10,
    fontWeight: fontWeight.bold,
    color: colors.textMuted,
    letterSpacing: 0.4,
  },
  resultHeader: {
    gap: 2,
  },
  schemeTitle: {
    fontSize: fontSize.md + 1,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
    lineHeight: 22,
  },
  schemeMeta: {
    fontSize: fontSize.xs + 1,
    fontWeight: fontWeight.medium,
    color: colors.primaryDark,
  },
  checksBox: {
    backgroundColor: colors.cream,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm + 4,
    gap: spacing.sm,
  },
  checksSummary: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.xs + 2,
  },
  checkIcon: {
    marginTop: 1,
  },
  checkCopy: {
    flex: 1,
    gap: 1,
  },
  checkLabel: {
    fontSize: fontSize.xs + 1,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
  },
  checkDetail: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    lineHeight: 17,
  },
  resultActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  resultBtn: {
    flex: 1,
  },
  emptyCard: {
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.lg,
  },
  emptyTitle: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
  },
  emptySubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  footerNote: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 18,
  },
});
