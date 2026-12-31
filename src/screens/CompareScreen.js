import { useEffect, useMemo, useRef, useState } from 'react';
import {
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
  ScreenContainer,
  ScreenHeader,
  SectionHeader,
} from '../components';
import { useApp } from '../context';
import { SCHEMES, getCategoryById, getSchemeById } from '../data';
import { useTranslation } from '../hooks';
import { ROUTES } from '../navigation/routes';
import { HISTORY_TYPES } from '../services';
import { colors, fontSize, fontWeight, layout, radius, spacing } from '../theme';

const MAX_COMPARE = 4;
const DEFAULT_COMPARE_IDS = ['pm-kisan', 'pmfby'];
const COL_WIDTH = 220;

function sanitizeIds(ids) {
  if (!Array.isArray(ids)) return [];
  const seen = new Set();
  const result = [];
  for (const id of ids) {
    if (result.length >= MAX_COMPARE) break;
    if (!seen.has(id) && getSchemeById(id)) {
      seen.add(id);
      result.push(id);
    }
  }
  return result;
}

function getModeText(mode, tc) {
  if (mode === 'online') return tc.modeOnline;
  if (mode === 'offline') return tc.modeOffline;
  if (mode === 'both') return tc.modeBoth;
  return null;
}

function formatInr(value) {
  return `₹${Number(value).toLocaleString('en-IN')}`;
}

export function CompareScreen({ navigation, route }) {
  const { recordHistoryEvent } = useApp();
  const { language, t } = useTranslation();
  const tc = t.compare;
  const lastRecordedRef = useRef('');

  const initialIds = sanitizeIds(route?.params?.schemeIds);
  const [selectedIds, setSelectedIds] = useState(
    initialIds.length > 0 ? initialIds : DEFAULT_COMPARE_IDS
  );
  const [showPicker, setShowPicker] = useState(false);

  useEffect(() => {
    const incoming = sanitizeIds(route?.params?.schemeIds);
    if (incoming.length > 0) {
      setSelectedIds(incoming);
    }
  }, [route?.params?.schemeIds]);

  const comparisonKey = useMemo(
    () => [...selectedIds].sort().join('|'),
    [selectedIds]
  );

  useEffect(() => {
    if (selectedIds.length >= 2 && comparisonKey !== lastRecordedRef.current) {
      lastRecordedRef.current = comparisonKey;
      recordHistoryEvent({
        type: HISTORY_TYPES.COMPARISON,
        schemeIds: selectedIds,
      });
    }
  }, [comparisonKey, selectedIds, recordHistoryEvent]);

  const selectedSchemes = useMemo(
    () => selectedIds.map((id) => getSchemeById(id)).filter(Boolean),
    [selectedIds]
  );

  const availableSchemes = useMemo(
    () => SCHEMES.filter((scheme) => !selectedIds.includes(scheme.id)),
    [selectedIds]
  );

  const isFull = selectedIds.length >= MAX_COMPARE;

  function addScheme(schemeId) {
    if (isFull || selectedIds.includes(schemeId)) return;
    setSelectedIds((prev) => [...prev, schemeId]);
  }

  function removeScheme(schemeId) {
    setSelectedIds((prev) => prev.filter((id) => id !== schemeId));
  }

  function renderMatrixRow(label, iconName, renderCell) {
    return (
      <View style={styles.matrixRow}>
        <View style={styles.rowHeader}>
          <Ionicons name={iconName} size={15} color={colors.primary} />
          <Text style={styles.rowLabel}>{label}</Text>
        </View>
        <View style={styles.rowCells}>
          {selectedSchemes.map((scheme) => (
            <View key={scheme.id} style={styles.cell}>
              {renderCell(scheme)}
            </View>
          ))}
        </View>
      </View>
    );
  }

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          variant="surface"
          eyebrow={tc.eyebrow}
          title={tc.title}
          subtitle={tc.subtitle}
        />

        {/* Selection Bar */}
        <Card variant="elevated" style={styles.selectorCard}>
          <View style={styles.selectorTopRow}>
            <View style={styles.countBadge}>
              <Text style={styles.countBadgeText}>
                {selectedIds.length} / {MAX_COMPARE} {tc.selectedLabel}
              </Text>
            </View>

            <View style={styles.selectorActions}>
              {selectedIds.length > 0 ? (
                <TouchableOpacity
                  onPress={() => setSelectedIds([])}
                  activeOpacity={0.75}
                  hitSlop={8}
                >
                  <Text style={styles.clearText}>{tc.clearAll}</Text>
                </TouchableOpacity>
              ) : null}
              <Button
                title={showPicker ? tc.hidePicker : tc.addScheme}
                leftIcon={showPicker ? 'checkmark-outline' : 'add-outline'}
                size="sm"
                variant={showPicker ? 'secondary' : 'primary'}
                disabled={!showPicker && isFull}
                onPress={() => setShowPicker((prev) => !prev)}
              />
            </View>
          </View>

          {isFull ? (
            <Text style={styles.maxHint}>{tc.maxReached}</Text>
          ) : null}

          {selectedSchemes.length > 0 ? (
            <View style={styles.selectedChips}>
              {selectedSchemes.map((scheme) => (
                <View key={scheme.id} style={styles.selectedChip}>
                  <Text style={styles.selectedChipText} numberOfLines={1}>
                    {scheme.shortTitle?.[language] ||
                      scheme.shortTitle?.en ||
                      scheme.title[language] ||
                      scheme.title.en}
                  </Text>
                  <TouchableOpacity
                    onPress={() => removeScheme(scheme.id)}
                    hitSlop={6}
                    accessibilityRole="button"
                    accessibilityLabel={`Remove ${scheme.title.en}`}
                  >
                    <Ionicons
                      name="close-circle"
                      size={16}
                      color={colors.primaryDark}
                    />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          ) : null}

          {showPicker ? (
            <View style={styles.pickerBox}>
              <SectionHeader title={tc.pickerTitle} />
              {availableSchemes.length > 0 ? (
                <View style={styles.pickerList}>
                  {availableSchemes.map((scheme) => {
                    const cat = getCategoryById(scheme.categoryId);
                    return (
                      <TouchableOpacity
                        key={scheme.id}
                        activeOpacity={0.75}
                        disabled={isFull}
                        onPress={() => addScheme(scheme.id)}
                        style={[
                          styles.pickerItem,
                          isFull && styles.pickerItemDisabled,
                        ]}
                      >
                        <View style={styles.pickerCopy}>
                          <Text style={styles.pickerTitle} numberOfLines={1}>
                            {scheme.title[language] || scheme.title.en}
                          </Text>
                          <Text style={styles.pickerMeta}>
                            {cat?.label[language] || cat?.label.en} ·{' '}
                            {scheme.level[language] || scheme.level.en}
                          </Text>
                        </View>
                        <Ionicons
                          name="add-circle"
                          size={22}
                          color={isFull ? colors.textMuted : colors.primary}
                        />
                      </TouchableOpacity>
                    );
                  })}
                </View>
              ) : (
                <Text style={styles.pickerMeta}>{tc.allSelected}</Text>
              )}
            </View>
          ) : null}
        </Card>

        {/* Sample Data Notice */}
        <View style={styles.sampleBanner}>
          <Ionicons
            name="information-circle-outline"
            size={16}
            color={colors.warning}
          />
          <Text style={styles.sampleText}>{tc.sampleNotice}</Text>
        </View>

        {selectedSchemes.length === 1 ? (
          <View style={styles.hintBanner}>
            <Ionicons
              name="git-compare-outline"
              size={16}
              color={colors.primary}
            />
            <Text style={styles.hintText}>{tc.addOneMoreHint}</Text>
          </View>
        ) : null}

        {/* Side-by-Side Comparison Matrix */}
        {selectedSchemes.length > 0 ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={true}
            contentContainerStyle={styles.matrixScroll}
          >
            <View style={styles.matrix}>
              {/* Sticky-style Column Headers */}
              <View style={styles.headerRow}>
                {selectedSchemes.map((scheme) => (
                  <View key={scheme.id} style={styles.headerCell}>
                    <View style={styles.headerCellTop}>
                      <Text style={styles.headerSampleTag}>
                        {scheme.dataLabel || 'SAMPLE DATA'}
                      </Text>
                      <TouchableOpacity
                        onPress={() => removeScheme(scheme.id)}
                        hitSlop={8}
                      >
                        <Ionicons
                          name="close"
                          size={16}
                          color={colors.primaryLight}
                        />
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.headerSchemeTitle} numberOfLines={2}>
                      {scheme.title[language] || scheme.title.en}
                    </Text>
                  </View>
                ))}
              </View>

              {/* Overview & Coverage */}
              {renderMatrixRow(tc.rowOverview, 'layers-outline', (scheme) => {
                const cat = getCategoryById(scheme.categoryId);
                return (
                  <View style={styles.cellStack}>
                    <View style={styles.catBadge}>
                      <Text style={styles.catBadgeText}>
                        {cat?.label[language] || cat?.label.en}
                      </Text>
                    </View>
                    <Text style={styles.cellValue}>
                      {scheme.level[language] || scheme.level.en}
                    </Text>
                  </View>
                );
              })}

              {/* Benefits */}
              {renderMatrixRow(tc.rowBenefits, 'gift-outline', (scheme) => (
                <View style={styles.cellStack}>
                  <Text style={styles.benefitHighlight}>
                    {scheme.benefit[language] || scheme.benefit.en}
                  </Text>
                  {Array.isArray(scheme.benefits) && scheme.benefits.length > 0
                    ? scheme.benefits.map((b, i) => (
                        <Text key={i} style={styles.bulletLine}>
                          • {b.label[language] || b.label.en}
                        </Text>
                      ))
                    : null}
                </View>
              ))}

              {/* Eligibility */}
              {renderMatrixRow(
                tc.rowEligibility,
                'checkmark-circle-outline',
                (scheme) => {
                  const elig = scheme.eligibility || {};
                  const lines = [];
                  if (elig.minAge != null) {
                    lines.push(`${tc.minAge}: ${elig.minAge}+`);
                  }
                  if (elig.maxAge != null) {
                    lines.push(`${tc.maxAge}: ${elig.maxAge}`);
                  }
                  if (typeof elig.landholdingRequired === 'boolean') {
                    lines.push(
                      elig.landholdingRequired ? tc.landYes : tc.landNo
                    );
                  }
                  if (elig.incomeLimitInr != null) {
                    lines.push(`${tc.incomeCap}: ${formatInr(elig.incomeLimitInr)}`);
                  }

                  return (
                    <View style={styles.cellStack}>
                      {lines.length > 0 ? (
                        lines.map((line, i) => (
                          <Text key={i} style={styles.bulletLine}>
                            • {line}
                          </Text>
                        ))
                      ) : (
                        <Text style={styles.cellMuted}>{tc.summaryOnly}</Text>
                      )}
                    </View>
                  );
                }
              )}

              {/* Required Documents */}
              {renderMatrixRow(
                tc.rowDocuments,
                'document-text-outline',
                (scheme) => (
                  <View style={styles.cellStack}>
                    <Text style={styles.cellStrong}>
                      {Array.isArray(scheme.documents)
                        ? scheme.documents.length
                        : scheme.documentsCount || 0}{' '}
                      {tc.docsSuffix}
                    </Text>
                    {Array.isArray(scheme.documents) &&
                    scheme.documents.length > 0 ? (
                      scheme.documents.map((doc, i) => (
                        <Text key={doc.id || i} style={styles.bulletLine}>
                          • {doc.name[language] || doc.name.en}
                        </Text>
                      ))
                    ) : (
                      <Text style={styles.cellMuted}>{tc.summaryOnly}</Text>
                    )}
                  </View>
                )
              )}

              {/* Application Procedure */}
              {renderMatrixRow(
                tc.rowProcedure,
                'clipboard-outline',
                (scheme) => {
                  const mode = getModeText(scheme.applicationMode, tc);
                  const steps = Array.isArray(scheme.steps) ? scheme.steps : [];
                  return (
                    <View style={styles.cellStack}>
                      {mode ? <Text style={styles.cellStrong}>{mode}</Text> : null}
                      <Text style={styles.cellValue}>
                        {scheme.deadline?.[language] || scheme.deadline?.en}
                      </Text>
                      {steps.length > 0 ? (
                        <>
                          <Text style={styles.stepsCountText}>
                            {steps.length} {tc.stepsSuffix}
                          </Text>
                          {steps.map((stepObj, i) => (
                            <Text key={stepObj.step || i} style={styles.bulletLine}>
                              {stepObj.step || i + 1}.{' '}
                              {stepObj.title[language] || stepObj.title.en}
                            </Text>
                          ))}
                        </>
                      ) : (
                        <Text style={styles.cellMuted}>{tc.summaryOnly}</Text>
                      )}
                    </View>
                  );
                }
              )}

              {/* Verification & Actions */}
              {renderMatrixRow(
                tc.rowVerification,
                'shield-outline',
                (scheme) => (
                  <View style={styles.cellStack}>
                    <Text style={styles.cellValue}>
                      {scheme.verificationDate || 'Sample'}
                    </Text>
                    <View style={styles.cellActions}>
                      <Button
                        title={tc.viewDetails}
                        size="sm"
                        style={styles.cellBtn}
                        onPress={() =>
                          navigation.navigate(ROUTES.SCHEME_DETAILS, {
                            schemeId: scheme.id,
                          })
                        }
                      />
                      <Button
                        title={tc.openGuide}
                        variant="secondary"
                        size="sm"
                        style={styles.cellBtn}
                        onPress={() =>
                          navigation.navigate(ROUTES.APPLICATION_GUIDE, {
                            schemeId: scheme.id,
                          })
                        }
                      />
                    </View>
                  </View>
                )
              )}
            </View>
          </ScrollView>
        ) : (
          <Card variant="cream" style={styles.emptyCard}>
            <View style={styles.emptyIconWrap}>
              <Ionicons
                name="git-compare-outline"
                size={28}
                color={colors.primary}
              />
            </View>
            <Text style={styles.emptyTitle}>{tc.emptyTitle}</Text>
            <Text style={styles.emptySubtitle}>{tc.emptySubtitle}</Text>
            <Button
              title={tc.addScheme}
              leftIcon="add-outline"
              size="sm"
              onPress={() => setShowPicker(true)}
            />
          </Card>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingVertical: spacing.md,
    paddingBottom: spacing.xl,
    gap: layout.sectionGap - 4,
  },
  selectorCard: {
    gap: spacing.sm + 2,
  },
  selectorTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  countBadge: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs + 1,
    borderRadius: radius.full,
  },
  countBadgeText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    color: colors.primaryDark,
  },
  selectorActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  clearText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.textMuted,
  },
  maxHint: {
    fontSize: fontSize.xs,
    color: colors.warning,
    fontWeight: fontWeight.medium,
  },
  selectedChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs + 2,
  },
  selectedChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.creamDark,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderRadius: radius.full,
    paddingLeft: spacing.sm + 4,
    paddingRight: spacing.xs + 2,
    paddingVertical: spacing.xs + 1,
    maxWidth: '100%',
  },
  selectedChipText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
    maxWidth: 150,
  },
  pickerBox: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm + 2,
    gap: spacing.sm,
  },
  pickerList: {
    gap: spacing.xs + 2,
  },
  pickerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    backgroundColor: colors.cream,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.sm,
  },
  pickerItemDisabled: {
    opacity: 0.5,
  },
  pickerCopy: {
    flex: 1,
    gap: 1,
  },
  pickerTitle: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
  },
  pickerMeta: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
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
  hintBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    backgroundColor: colors.primaryLight,
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.sm,
  },
  hintText: {
    flex: 1,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    color: colors.primaryDark,
  },
  matrixScroll: {
    paddingBottom: spacing.xs,
  },
  matrix: {
    borderRadius: radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
  },
  headerCell: {
    width: COL_WIDTH,
    padding: spacing.md,
    borderRightWidth: 1,
    borderRightColor: colors.primaryDark,
    gap: spacing.xs,
  },
  headerCellTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerSampleTag: {
    fontSize: 10,
    fontWeight: fontWeight.bold,
    color: colors.primaryLight,
    letterSpacing: 0.4,
  },
  headerSchemeTitle: {
    fontSize: fontSize.sm + 1,
    fontWeight: fontWeight.bold,
    color: colors.white,
    lineHeight: 20,
  },
  matrixRow: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  rowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    backgroundColor: colors.cream,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 3,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowLabel: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  rowCells: {
    flexDirection: 'row',
  },
  cell: {
    width: COL_WIDTH,
    padding: spacing.md,
    borderRightWidth: 1,
    borderRightColor: colors.border,
    backgroundColor: colors.white,
  },
  cellStack: {
    gap: spacing.xs + 2,
  },
  catBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  catBadgeText: {
    fontSize: 11,
    fontWeight: fontWeight.semibold,
    color: colors.primaryDark,
  },
  benefitHighlight: {
    fontSize: fontSize.sm + 1,
    fontWeight: fontWeight.bold,
    color: colors.primaryDark,
  },
  cellStrong: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
  },
  cellValue: {
    fontSize: fontSize.xs + 1,
    fontWeight: fontWeight.medium,
    color: colors.textSecondary,
  },
  stepsCountText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    color: colors.primary,
  },
  bulletLine: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    lineHeight: 17,
  },
  cellMuted: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
    fontStyle: 'italic',
    lineHeight: 17,
  },
  cellActions: {
    flexDirection: 'row',
    gap: spacing.xs + 2,
    marginTop: spacing.xs,
  },
  cellBtn: {
    flex: 1,
    paddingHorizontal: spacing.sm,
  },
  emptyCard: {
    alignItems: 'center',
    gap: spacing.xs + 2,
    paddingVertical: spacing.xl,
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
    marginBottom: spacing.xs,
  },
});
