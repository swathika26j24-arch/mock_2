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
  DocumentChecklist,
  ReminderCard,
  ScreenContainer,
  ScreenHeader,
  SectionHeader,
} from '../components';
import { summarizeDocumentStatuses } from '../constants';
import { useApp } from '../context';
import { getCategoryById, getSchemeById } from '../data';
import { useTranslation } from '../hooks';
import { ROUTES } from '../navigation/routes';
import { HISTORY_TYPES } from '../services';
import { colors, fontSize, fontWeight, layout, radius, spacing } from '../theme';

function getModeLabel(mode, tg) {
  if (mode === 'online') return tg.modeOnline;
  if (mode === 'offline') return tg.modeOffline;
  if (mode === 'both') return tg.modeBoth;
  return null;
}

export function ApplicationGuideScreen({ navigation, route }) {
  const { language, t } = useTranslation();
  const {
    getGuideProgress,
    setDocumentStatus,
    toggleGuideStep,
    resetGuideProgress,
    recordHistoryEvent,
    reminders,
    addReminder,
    removeReminder,
  } = useApp();
  const tg = t.guide;
  const tr = t.reminders;

  const schemeId = route?.params?.schemeId;
  const scheme = schemeId ? getSchemeById(schemeId) : null;
  const category = scheme ? getCategoryById(scheme.categoryId) : null;

  async function handleOpenUrl(url) {
    if (!url) return;
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert(tg.linkErrorTitle, tg.linkErrorMessage);
      }
    } catch {
      Alert.alert(tg.linkErrorTitle, tg.linkErrorMessage);
    }
  }

  function handleConfirmReset() {
    Alert.alert(tg.resetConfirmTitle, tg.resetConfirmBody, [
      { text: tg.cancel, style: 'cancel' },
      {
        text: tg.reset,
        style: 'destructive',
        onPress: () => resetGuideProgress(scheme.id),
      },
    ]);
  }

  if (!scheme) {
    return (
      <ScreenContainer style={styles.emptyContainer}>
        <Card variant="cream" style={styles.emptyCard}>
          <Ionicons name="clipboard-outline" size={34} color={colors.textMuted} />
          <Text style={styles.emptyTitle}>{tg.notFoundTitle}</Text>
          <Text style={styles.emptySubtitle}>{tg.notFoundSubtitle}</Text>
          <Button
            title={tg.backToSchemes}
            leftIcon="list-outline"
            size="sm"
            onPress={() =>
              navigation.navigate(ROUTES.MAIN_TABS, { screen: ROUTES.SCHEMES })
            }
          />
        </Card>
      </ScreenContainer>
    );
  }

  const documents = Array.isArray(scheme.documents) ? scheme.documents : [];
  const steps = Array.isArray(scheme.steps) ? scheme.steps : [];
  const progress = getGuideProgress(scheme.id);
  const statusMap = progress.documentStatuses || {};

  const docSummary = summarizeDocumentStatuses(documents, statusMap);
  const validCheckedSteps = steps.filter((stepObj, idx) =>
    progress.steps.includes(stepObj.step || idx + 1)
  ).length;

  // Exclude "Not Applicable" documents from denominator so completion stays accurate
  const totalItems = docSummary.applicable + steps.length;
  const completedItems = docSummary.prepared + validCheckedSteps;
  const percent =
    totalItems > 0
      ? Math.round((completedItems / totalItems) * 100)
      : documents.length > 0 && docSummary.notApplicable === documents.length
      ? 100
      : 0;
  const isAllComplete = totalItems > 0 && completedItems === totalItems;
  const hasAnySavedChange =
    docSummary.prepared > 0 ||
    docSummary.notApplicable > 0 ||
    validCheckedSteps > 0;

  const modeLabel = getModeLabel(scheme.applicationMode, tg);
  const title = scheme.title[language] || scheme.title.en;
  const deadline = scheme.deadline?.[language] || scheme.deadline?.en;
  const schemeReminders = reminders.filter((item) => item.schemeId === scheme.id);
  const reminderTitle = `${tr.notificationTitlePrefix} ${
    scheme.shortTitle?.[language] || scheme.shortTitle?.en || title
  }`;
  const reminderBody =
    docSummary.pending > 0
      ? `${tr.pendingDocsBodyPrefix} ${docSummary.pending} (${title})`
      : `${title} — ${tr.title}`;

  function recordGuideUpdate(nextStatusMap, nextStepsList) {
    const nextDocSummary = summarizeDocumentStatuses(documents, nextStatusMap);
    const nextCheckedSteps = steps.filter((stepObj, idx) =>
      nextStepsList.includes(stepObj.step || idx + 1)
    ).length;
    const nextTotal = nextDocSummary.applicable + steps.length;
    const nextCompleted = nextDocSummary.prepared + nextCheckedSteps;
    const nextPercent =
      nextTotal > 0
        ? Math.round((nextCompleted / nextTotal) * 100)
        : documents.length > 0 && nextDocSummary.notApplicable === documents.length
        ? 100
        : 0;

    recordHistoryEvent({
      type: HISTORY_TYPES.GUIDE,
      schemeId: scheme.id,
      meta: {
        completedItems: nextCompleted,
        totalItems: nextTotal,
        percent: nextPercent,
        notApplicableDocs: nextDocSummary.notApplicable,
      },
    });
  }

  function handleStatusChange(docId, nextStatus) {
    setDocumentStatus(scheme.id, docId, nextStatus);
    recordGuideUpdate({ ...statusMap, [docId]: nextStatus }, progress.steps);
  }

  function handleToggleStep(stepNum) {
    toggleGuideStep(scheme.id, stepNum);
    const nextSteps = progress.steps.includes(stepNum)
      ? progress.steps.filter((id) => id !== stepNum)
      : [...progress.steps, stepNum];
    recordGuideUpdate(statusMap, nextSteps);
  }

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Scheme Header */}
        <ScreenHeader
          variant="green"
          eyebrow={tg.eyebrow}
          title={title}
          subtitle={[category?.label?.[language] || category?.label?.en, modeLabel, deadline]
            .filter(Boolean)
            .join(' · ')}
        />

        {/* Local Progress Card */}
        <Card variant="elevated" style={styles.progressCard}>
          <View style={styles.progressTopRow}>
            <View style={styles.progressTitleBlock}>
              <Text style={styles.progressTitle}>{tg.progressTitle}</Text>
              <Text style={styles.progressSavedHint}>
                {tg.savedLocallyNote}
              </Text>
            </View>
            <View style={styles.percentPill}>
              <Text style={styles.percentText}>{percent}%</Text>
            </View>
          </View>

          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${percent}%` }]} />
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statChip}>
              <Ionicons
                name="document-text-outline"
                size={15}
                color={colors.primary}
              />
              <Text style={styles.statText}>
                {tg.docsCheckedLabel}: {docSummary.prepared}/{docSummary.applicable}
              </Text>
            </View>
            <View style={styles.statChip}>
              <Ionicons
                name="footsteps-outline"
                size={15}
                color={colors.primary}
              />
              <Text style={styles.statText}>
                {tg.stepsCheckedLabel}: {validCheckedSteps}/{steps.length}
              </Text>
            </View>
          </View>

          {isAllComplete ? (
            <View style={styles.completeBanner}>
              <Ionicons
                name="checkmark-done-circle"
                size={20}
                color={colors.success}
              />
              <View style={styles.completeCopy}>
                <Text style={styles.completeTitle}>{tg.allDoneTitle}</Text>
                <Text style={styles.completeSubtitle}>{tg.allDoneSubtitle}</Text>
              </View>
            </View>
          ) : null}

          {hasAnySavedChange ? (
            <Button
              title={tg.resetProgress}
              variant="ghost"
              size="sm"
              leftIcon="refresh-outline"
              onPress={handleConfirmReset}
              style={styles.resetBtn}
            />
          ) : null}
        </Card>

        {/* Sample Data Notice */}
        <View style={styles.sampleBanner}>
          <Ionicons
            name="information-circle-outline"
            size={16}
            color={colors.warning}
          />
          <Text style={styles.sampleText}>{tg.sampleNotice}</Text>
        </View>

        {/* Documents Checklist with Prepared / Pending / N/A */}
        <View style={styles.section}>
          <SectionHeader
            title={`${tg.documentsTitle} (${docSummary.prepared}/${docSummary.applicable})`}
          />
          <Card variant="elevated" style={styles.checklistCard}>
            <DocumentChecklist
              documents={documents}
              statusMap={statusMap}
              language={language}
              onChangeStatus={handleStatusChange}
              labels={{
                prepared: tg.statusPrepared,
                pending: tg.statusPending,
                notApplicableShort: tg.statusNotApplicableShort,
                mandatory: tg.mandatory,
                optional: tg.optional,
                emptyNote: tg.genericDocsNote,
              }}
            />
          </Card>
        </View>

        {/* Application Steps Checklist */}
        <View style={styles.section}>
          <SectionHeader
            title={`${tg.stepsTitle} (${validCheckedSteps}/${steps.length})`}
          />
          <Card variant="elevated" style={styles.checklistCard}>
            {steps.length > 0 ? (
              steps.map((stepObj, idx) => {
                const stepNum = stepObj.step || idx + 1;
                const checked = progress.steps.includes(stepNum);
                return (
                  <TouchableOpacity
                    key={stepNum}
                    activeOpacity={0.75}
                    onPress={() => handleToggleStep(stepNum)}
                    style={[styles.checkItem, idx > 0 && styles.dividerTop]}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked }}
                  >
                    <View
                      style={[
                        styles.stepCheckbox,
                        checked && styles.stepCheckboxChecked,
                      ]}
                    >
                      {checked ? (
                        <Ionicons
                          name="checkmark"
                          size={16}
                          color={colors.white}
                        />
                      ) : (
                        <Text style={styles.stepNumText}>{stepNum}</Text>
                      )}
                    </View>
                    <View style={styles.checkContent}>
                      <Text
                        style={[
                          styles.checkTitle,
                          checked && styles.checkTitleDone,
                        ]}
                      >
                        {stepObj.title[language] || stepObj.title.en}
                      </Text>
                      <Text style={styles.checkDetail}>
                        {stepObj.description[language] || stepObj.description.en}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })
            ) : (
              <Text style={styles.fallbackText}>{tg.genericStepsNote}</Text>
            )}
          </Card>
        </View>

        {/* Optional Local Task Reminder */}
        <View style={styles.section}>
          <SectionHeader title={tr.sectionTitle} />
          <ReminderCard
            schemeId={scheme.id}
            title={reminderTitle}
            body={reminderBody}
            reminders={schemeReminders}
            labels={tr}
            onAddReminder={addReminder}
            onRemoveReminder={removeReminder}
          />
        </View>

        {/* Official Portal & Actions */}
        <View style={styles.section}>
          <SectionHeader title={tg.officialPortalTitle} />
          <Card variant="cream" style={styles.portalCard}>
            {scheme.officialUrl ? (
              <Button
                title={tg.openOfficialPortal}
                leftIcon="globe-outline"
                rightIcon="open-outline"
                onPress={() => handleOpenUrl(scheme.officialUrl)}
              />
            ) : null}
            {scheme.helpline ? (
              <View style={styles.helplineRow}>
                <Ionicons name="call-outline" size={16} color={colors.primary} />
                <Text style={styles.helplineText}>
                  {tg.helplineLabel}: {scheme.helpline}
                </Text>
              </View>
            ) : null}
            <Button
              title={tg.viewDetails}
              variant="outline"
              leftIcon="document-text-outline"
              onPress={() =>
                navigation.navigate(ROUTES.SCHEME_DETAILS, {
                  schemeId: scheme.id,
                })
              }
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
  progressCard: {
    gap: spacing.sm + 4,
  },
  progressTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  progressTitleBlock: {
    flex: 1,
    gap: 2,
  },
  progressTitle: {
    fontSize: fontSize.md + 1,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
  },
  progressSavedHint: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
  },
  percentPill: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.md - 2,
    paddingVertical: spacing.xs + 1,
    borderRadius: radius.full,
  },
  percentText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: colors.primaryDark,
  },
  progressTrack: {
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.creamDark,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  statChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 1,
    backgroundColor: colors.cream,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs + 1,
    borderRadius: radius.md,
  },
  statText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
  },
  completeBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    backgroundColor: colors.successLight,
    borderRadius: radius.md,
    padding: spacing.sm + 4,
  },
  completeCopy: {
    flex: 1,
    gap: 2,
  },
  completeTitle: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: colors.primaryDark,
  },
  completeSubtitle: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  resetBtn: {
    alignSelf: 'flex-start',
    paddingHorizontal: 0,
    minHeight: 32,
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
  },
  sampleText: {
    flex: 1,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    color: colors.textPrimary,
  },
  section: {
    gap: layout.itemGap,
  },
  checklistCard: {
    gap: spacing.md,
  },
  checkItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm + 4,
  },
  dividerTop: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
  },
  stepCheckbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  stepCheckboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  stepNumText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    color: colors.primaryDark,
  },
  checkContent: {
    flex: 1,
    gap: 3,
  },
  checkTitle: {
    flex: 1,
    fontSize: fontSize.sm + 1,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
    lineHeight: 21,
  },
  checkTitleDone: {
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
  checkDetail: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  fallbackText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  portalCard: {
    gap: spacing.sm + 4,
  },
  helplineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  helplineText: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: fontWeight.medium,
  },
});
