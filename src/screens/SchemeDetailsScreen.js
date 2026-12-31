import { useEffect } from 'react';
import {
  Alert,
  Linking,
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
  OfflineDataBanner,
  ScreenContainer,
  SectionHeader,
} from '../components';
import { useApp } from '../context';
import { getCategoryById, getSchemeById } from '../data';
import { useTranslation } from '../hooks';
import { ROUTES } from '../navigation/routes';
import { HISTORY_TYPES } from '../services';
import { colors, fontSize, fontWeight, layout, radius, spacing } from '../theme';

function getModeLabel(mode, tDetails) {
  if (mode === 'online') return tDetails.modeOnline;
  if (mode === 'offline') return tDetails.modeOffline;
  if (mode === 'both') return tDetails.modeBoth;
  return null;
}

export function SchemeDetailsScreen({ navigation, route }) {
  const { language, t } = useTranslation();
  const {
    isSchemeSaved,
    toggleSavedScheme,
    recordHistoryEvent,
    offlineCacheMeta,
    isOnline,
  } = useApp();
  const td = t.details;

  const schemeId = route?.params?.schemeId;
  const scheme = schemeId ? getSchemeById(schemeId) : null;
  const category = scheme ? getCategoryById(scheme.categoryId) : null;
  const saved = scheme ? isSchemeSaved(scheme.id) : false;

  useEffect(() => {
    if (scheme?.id) {
      recordHistoryEvent({ type: HISTORY_TYPES.VIEWED, schemeId: scheme.id });
    }
  }, [scheme?.id, recordHistoryEvent]);

  async function handleOpenUrl(url) {
    if (!url) return;
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert(td.linkErrorTitle, td.linkErrorMessage);
      }
    } catch {
      Alert.alert(td.linkErrorTitle, td.linkErrorMessage);
    }
  }

  if (!scheme) {
    return (
      <ScreenContainer style={styles.emptyContainer}>
        <Card variant="cream" style={styles.emptyCard}>
          <Ionicons name="alert-circle-outline" size={34} color={colors.textMuted} />
          <Text style={styles.emptyTitle}>{td.notFoundTitle}</Text>
          <Text style={styles.emptySubtitle}>{td.notFoundSubtitle}</Text>
          <Button
            title={td.backToSchemes}
            leftIcon="list-outline"
            size="sm"
            onPress={() => navigation.navigate(ROUTES.MAIN_TABS, { screen: ROUTES.SCHEMES })}
          />
        </Card>
      </ScreenContainer>
    );
  }

  const title = scheme.title[language] || scheme.title.en;
  const summary = scheme.summary[language] || scheme.summary.en;
  const levelLabel = scheme.level?.[language] || scheme.level?.en;
  const categoryLabel = category?.label?.[language] || category?.label?.en;
  const benefitHeadline = scheme.benefit?.[language] || scheme.benefit?.en;
  const deadlineLabel = scheme.deadline?.[language] || scheme.deadline?.en;
  const authorityLabel = scheme.authority?.[language] || scheme.authority?.en;
  const verificationNote =
    scheme.verificationNote?.[language] ||
    scheme.verificationNote?.en ||
    td.defaultVerificationNote;
  const modeLabel = getModeLabel(scheme.applicationMode, td);

  const hasBenefits = Array.isArray(scheme.benefits) && scheme.benefits.length > 0;
  const hasEligibility =
    Array.isArray(scheme.eligibility?.criteria) &&
    scheme.eligibility.criteria.length > 0;
  const hasDocuments = Array.isArray(scheme.documents) && scheme.documents.length > 0;
  const hasSteps = Array.isArray(scheme.steps) && scheme.steps.length > 0;

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Overview */}
        <Card variant="elevated" style={styles.heroCard}>
          <View style={styles.heroTopRow}>
            <View style={styles.badgeRow}>
              {categoryLabel ? (
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryBadgeText}>{categoryLabel}</Text>
                </View>
              ) : null}
              {levelLabel ? (
                <View style={styles.neutralBadge}>
                  <Text style={styles.neutralBadgeText}>{levelLabel}</Text>
                </View>
              ) : null}
            </View>

            <TouchableOpacity
              onPress={() => toggleSavedScheme(scheme.id)}
              activeOpacity={0.75}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel={saved ? td.savedScheme : td.saveScheme}
            >
              <Ionicons
                name={saved ? 'bookmark' : 'bookmark-outline'}
                size={24}
                color={saved ? colors.primary : colors.textMuted}
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.title}>{title}</Text>
          <Text style={styles.summary}>{summary}</Text>

          <View style={styles.keyFactsRow}>
            {benefitHeadline ? (
              <View style={styles.factPill}>
                <Ionicons name="wallet-outline" size={16} color={colors.primary} />
                <Text style={styles.factTextStrong}>{benefitHeadline}</Text>
              </View>
            ) : null}
            {deadlineLabel ? (
              <View style={styles.factPillCream}>
                <Ionicons name="calendar-outline" size={15} color={colors.textSecondary} />
                <Text style={styles.factText}>{deadlineLabel}</Text>
              </View>
            ) : null}
          </View>

          {authorityLabel ? (
            <View style={styles.authorityRow}>
              <Ionicons name="business-outline" size={15} color={colors.textMuted} />
              <Text style={styles.authorityText}>
                {td.authorityLabel}: {authorityLabel}
              </Text>
            </View>
          ) : null}

          <View style={styles.heroActions}>
            <Button
              title={td.openGuide}
              leftIcon="clipboard-outline"
              style={styles.actionBtn}
              onPress={() =>
                navigation.navigate(ROUTES.APPLICATION_GUIDE, {
                  schemeId: scheme.id,
                })
              }
            />
            <Button
              title={td.compareScheme}
              variant="secondary"
              leftIcon="git-compare-outline"
              style={styles.actionBtn}
              onPress={() =>
                navigation.navigate(ROUTES.COMPARE, {
                  schemeIds: [scheme.id],
                })
              }
            />
          </View>
        </Card>

        {/* Verification Status */}
        <View style={styles.section}>
          <SectionHeader title={td.verificationTitle} />
          <OfflineDataBanner
            cacheMeta={{
              ...offlineCacheMeta,
              verificationDate:
                scheme.verificationDate || offlineCacheMeta?.verificationDate,
            }}
            isOnline={isOnline}
            labels={t.offline}
          />
          <Card variant="cream" style={styles.verificationCard}>
            <View style={styles.verificationHeader}>
              <View style={styles.warningPill}>
                <Ionicons name="shield-outline" size={14} color={colors.warning} />
                <Text style={styles.warningPillText}>
                  {scheme.dataLabel || 'SAMPLE DATA'}
                </Text>
              </View>
              <Text style={styles.statusText}>{td.statusSampleUnverified}</Text>
            </View>
            {scheme.verificationDate ? (
              <View style={styles.verificationMetaRow}>
                <Ionicons
                  name="calendar-clear-outline"
                  size={15}
                  color={colors.textSecondary}
                />
                <Text style={styles.verificationDate}>
                  {td.verificationDateLabel}: {scheme.verificationDate}
                </Text>
              </View>
            ) : null}
            <Text style={styles.verificationNote}>{verificationNote}</Text>
          </Card>
        </View>

        {/* Benefits */}
        <View style={styles.section}>
          <SectionHeader title={td.benefitsTitle} />
          <Card variant="elevated" style={styles.sectionCard}>
            {hasBenefits ? (
              scheme.benefits.map((item, idx) => (
                <View
                  key={`${item.label.en}-${idx}`}
                  style={[styles.benefitItem, idx > 0 && styles.dividerTop]}
                >
                  <View style={styles.greenIconBox}>
                    <Ionicons name="gift-outline" size={18} color={colors.primary} />
                  </View>
                  <View style={styles.itemContent}>
                    <Text style={styles.itemTitle}>
                      {item.label[language] || item.label.en}
                    </Text>
                    <Text style={styles.itemDetail}>
                      {item.detail[language] || item.detail.en}
                    </Text>
                  </View>
                </View>
              ))
            ) : (
              <View style={styles.fallbackBlock}>
                <Text style={styles.itemTitle}>{benefitHeadline}</Text>
                <Text style={styles.itemDetail}>{td.sectionUnavailable}</Text>
              </View>
            )}
          </Card>
        </View>

        {/* Eligibility */}
        <View style={styles.section}>
          <SectionHeader title={td.eligibilityTitle} />
          <Card variant="elevated" style={styles.sectionCard}>
            {hasEligibility ? (
              <>
                <View style={styles.chipWrap}>
                  {scheme.eligibility.minAge != null ? (
                    <View style={styles.infoChip}>
                      <Text style={styles.infoChipText}>
                        {td.minAgePrefix}: {scheme.eligibility.minAge}+
                      </Text>
                    </View>
                  ) : null}
                  {scheme.eligibility.maxAge != null ? (
                    <View style={styles.infoChip}>
                      <Text style={styles.infoChipText}>
                        {td.maxAgePrefix}: {scheme.eligibility.maxAge}
                      </Text>
                    </View>
                  ) : null}
                  {typeof scheme.eligibility.landholdingRequired === 'boolean' ? (
                    <View style={styles.infoChip}>
                      <Text style={styles.infoChipText}>
                        {scheme.eligibility.landholdingRequired
                          ? td.landRequired
                          : td.noLandRequired}
                      </Text>
                    </View>
                  ) : null}
                </View>

                <View style={styles.criteriaList}>
                  {scheme.eligibility.criteria.map((criterion, idx) => (
                    <View key={idx} style={styles.bulletRow}>
                      <Ionicons
                        name="checkmark-circle"
                        size={18}
                        color={colors.primary}
                        style={styles.bulletIcon}
                      />
                      <Text style={styles.bulletText}>
                        {criterion[language] || criterion.en}
                      </Text>
                    </View>
                  ))}
                </View>
              </>
            ) : (
              <Text style={styles.itemDetail}>{td.sectionUnavailable}</Text>
            )}
          </Card>
        </View>

        {/* Required Documents */}
        <View style={styles.section}>
          <SectionHeader
            title={`${td.documentsTitle} (${
              hasDocuments ? scheme.documents.length : scheme.documentsCount || 0
            })`}
          />
          <Card variant="elevated" style={styles.sectionCard}>
            {hasDocuments ? (
              scheme.documents.map((doc, idx) => (
                <View
                  key={doc.id || idx}
                  style={[styles.docItem, idx > 0 && styles.dividerTop]}
                >
                  <View style={styles.docHeader}>
                    <View style={styles.docTitleRow}>
                      <Ionicons
                        name="document-text-outline"
                        size={18}
                        color={colors.primary}
                      />
                      <Text style={styles.itemTitle}>
                        {doc.name[language] || doc.name.en}
                      </Text>
                    </View>
                    <View
                      style={
                        doc.mandatory ? styles.mandatoryBadge : styles.optionalBadge
                      }
                    >
                      <Text
                        style={
                          doc.mandatory
                            ? styles.mandatoryText
                            : styles.optionalText
                        }
                      >
                        {doc.mandatory ? td.mandatory : td.optional}
                      </Text>
                    </View>
                  </View>
                  {doc.note ? (
                    <Text style={styles.docNote}>
                      {doc.note[language] || doc.note.en}
                    </Text>
                  ) : null}
                </View>
              ))
            ) : (
              <Text style={styles.itemDetail}>{td.sectionUnavailable}</Text>
            )}
          </Card>
        </View>

        {/* Application Steps */}
        <View style={styles.section}>
          <SectionHeader title={td.stepsTitle} />
          <Card variant="elevated" style={styles.sectionCard}>
            {hasSteps ? (
              scheme.steps.map((stepObj, idx) => (
                <View
                  key={stepObj.step || idx}
                  style={[styles.stepRow, idx > 0 && styles.dividerTop]}
                >
                  <View style={styles.stepCircle}>
                    <Text style={styles.stepNumber}>
                      {stepObj.step || idx + 1}
                    </Text>
                  </View>
                  <View style={styles.itemContent}>
                    <Text style={styles.itemTitle}>
                      {stepObj.title[language] || stepObj.title.en}
                    </Text>
                    <Text style={styles.itemDetail}>
                      {stepObj.description[language] || stepObj.description.en}
                    </Text>
                  </View>
                </View>
              ))
            ) : (
              <Text style={styles.itemDetail}>{td.sectionUnavailable}</Text>
            )}
          </Card>
        </View>

        {/* Official References */}
        <View style={styles.section}>
          <SectionHeader title={td.referencesTitle} />
          <Card variant="elevated" style={styles.sectionCard}>
            {scheme.officialUrl ? (
              <TouchableOpacity
                activeOpacity={0.75}
                onPress={() => handleOpenUrl(scheme.officialUrl)}
                style={styles.refRow}
              >
                <View style={styles.greenIconBox}>
                  <Ionicons name="globe-outline" size={18} color={colors.primary} />
                </View>
                <View style={styles.itemContent}>
                  <Text style={styles.refLabel}>{td.officialPortalLabel}</Text>
                  <Text style={styles.refLink} numberOfLines={1}>
                    {scheme.officialUrl}
                  </Text>
                </View>
                <Ionicons name="open-outline" size={18} color={colors.primary} />
              </TouchableOpacity>
            ) : (
              <Text style={styles.itemDetail}>{td.sectionUnavailable}</Text>
            )}

            {scheme.helpline ? (
              <View style={[styles.refRow, styles.dividerTop]}>
                <View style={styles.greenIconBox}>
                  <Ionicons name="call-outline" size={18} color={colors.primary} />
                </View>
                <View style={styles.itemContent}>
                  <Text style={styles.refLabel}>{td.helplineLabel}</Text>
                  <Text style={styles.itemDetail}>{scheme.helpline}</Text>
                </View>
              </View>
            ) : null}

            {modeLabel ? (
              <View style={[styles.refRow, styles.dividerTop]}>
                <View style={styles.greenIconBox}>
                  <Ionicons name="layers-outline" size={18} color={colors.primary} />
                </View>
                <View style={styles.itemContent}>
                  <Text style={styles.refLabel}>{td.applicationModeLabel}</Text>
                  <Text style={styles.itemDetail}>{modeLabel}</Text>
                </View>
              </View>
            ) : null}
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
  emptyContainer: {
    justifyContent: 'center',
  },
  emptyCard: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xl,
  },
  emptyTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
  },
  emptySubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  heroCard: {
    gap: spacing.sm + 2,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs + 2,
    flex: 1,
  },
  categoryBadge: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  categoryBadgeText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    color: colors.primaryDark,
  },
  neutralBadge: {
    backgroundColor: colors.creamDark,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  neutralBadgeText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    color: colors.textSecondary,
  },
  title: {
    fontSize: fontSize.xl + 1,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
    lineHeight: 30,
  },
  summary: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  keyFactsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    paddingTop: spacing.xs,
  },
  factPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.md - 4,
    paddingVertical: spacing.xs + 3,
    borderRadius: radius.md,
  },
  factPillCream: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    backgroundColor: colors.creamDark,
    paddingHorizontal: spacing.md - 4,
    paddingVertical: spacing.xs + 3,
    borderRadius: radius.md,
  },
  factTextStrong: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: colors.primaryDark,
  },
  factText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    color: colors.textSecondary,
  },
  authorityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  authorityText: {
    flex: 1,
    fontSize: fontSize.xs,
    color: colors.textMuted,
    fontWeight: fontWeight.medium,
  },
  heroActions: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingTop: spacing.xs,
  },
  actionBtn: {
    flex: 1,
  },
  section: {
    gap: layout.itemGap,
  },
  sectionCard: {
    gap: spacing.md,
  },
  verificationCard: {
    gap: spacing.xs + 2,
    backgroundColor: colors.warningLight,
  },
  verificationHeader: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.sm,
  },
  warningPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  warningPillText: {
    fontSize: 11,
    fontWeight: fontWeight.bold,
    color: colors.warning,
    letterSpacing: 0.4,
  },
  statusText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
  },
  verificationMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    marginTop: spacing.xs,
  },
  verificationDate: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    color: colors.textSecondary,
  },
  verificationNote: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm + 4,
  },
  dividerTop: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
  },
  greenIconBox: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemContent: {
    flex: 1,
    gap: 2,
  },
  itemTitle: {
    flexShrink: 1,
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
    lineHeight: 21,
  },
  itemDetail: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  fallbackBlock: {
    gap: spacing.xs,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs + 2,
  },
  infoChip: {
    backgroundColor: colors.creamDark,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.xs + 1,
  },
  infoChipText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
  },
  criteriaList: {
    gap: spacing.sm,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  bulletIcon: {
    marginTop: 1,
  },
  bulletText: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  docItem: {
    gap: spacing.xs,
  },
  docHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  docTitleRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  docNote: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
    paddingLeft: 26,
  },
  mandatoryBadge: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  mandatoryText: {
    fontSize: 11,
    fontWeight: fontWeight.bold,
    color: colors.primaryDark,
  },
  optionalBadge: {
    backgroundColor: colors.creamDark,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  optionalText: {
    fontSize: 11,
    fontWeight: fontWeight.semibold,
    color: colors.textMuted,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm + 4,
  },
  stepCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  stepNumber: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: colors.white,
  },
  refRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm + 4,
  },
  refLabel: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  refLink: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.primary,
  },
});
