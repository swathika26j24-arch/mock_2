import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  DOCUMENT_STATUS,
  summarizeDocumentStatuses,
} from '../../constants';
import { colors, fontSize, fontWeight, radius, spacing } from '../../theme';

function getStatusVisual(status) {
  if (status === DOCUMENT_STATUS.PREPARED) {
    return {
      icon: 'checkmark-circle',
      color: colors.success,
      bg: colors.successLight,
      border: colors.success,
    };
  }
  if (status === DOCUMENT_STATUS.NOT_APPLICABLE) {
    return {
      icon: 'remove-circle-outline',
      color: colors.textMuted,
      bg: colors.creamDark,
      border: colors.borderStrong,
    };
  }
  return {
    icon: 'time-outline',
    color: colors.warning,
    bg: colors.warningLight,
    border: colors.warning,
  };
}

export function DocumentChecklist({
  documents = [],
  statusMap = {},
  language = 'en',
  labels,
  onChangeStatus,
}) {
  const summary = summarizeDocumentStatuses(documents, statusMap);

  const statusOptions = [
    {
      value: DOCUMENT_STATUS.PREPARED,
      label: labels.prepared,
      activeBg: colors.success,
      activeText: colors.white,
    },
    {
      value: DOCUMENT_STATUS.PENDING,
      label: labels.pending,
      activeBg: colors.warning,
      activeText: colors.white,
    },
    {
      value: DOCUMENT_STATUS.NOT_APPLICABLE,
      label: labels.notApplicableShort,
      activeBg: colors.textSecondary,
      activeText: colors.white,
    },
  ];

  if (documents.length === 0) {
    return <Text style={styles.fallbackText}>{labels.emptyNote}</Text>;
  }

  return (
    <View style={styles.wrapper}>
      {/* Compact Status Summary Strip */}
      <View style={styles.summaryRow}>
        <View style={[styles.summaryPill, { backgroundColor: colors.successLight }]}>
          <Text style={[styles.summaryCount, { color: colors.success }]}>
            {summary.prepared}
          </Text>
          <Text style={styles.summaryLabel}>{labels.prepared}</Text>
        </View>
        <View style={[styles.summaryPill, { backgroundColor: colors.warningLight }]}>
          <Text style={[styles.summaryCount, { color: colors.warning }]}>
            {summary.pending}
          </Text>
          <Text style={styles.summaryLabel}>{labels.pending}</Text>
        </View>
        <View style={[styles.summaryPill, { backgroundColor: colors.creamDark }]}>
          <Text style={[styles.summaryCount, { color: colors.textSecondary }]}>
            {summary.notApplicable}
          </Text>
          <Text style={styles.summaryLabel}>{labels.notApplicableShort}</Text>
        </View>
      </View>

      {/* Document Items */}
      {documents.map((doc, idx) => {
        const currentStatus = statusMap[doc.id] || DOCUMENT_STATUS.PENDING;
        const visual = getStatusVisual(currentStatus);
        const isNA = currentStatus === DOCUMENT_STATUS.NOT_APPLICABLE;
        const isPrepared = currentStatus === DOCUMENT_STATUS.PREPARED;

        return (
          <View
            key={doc.id || idx}
            style={[styles.item, idx > 0 && styles.dividerTop]}
          >
            <View style={styles.itemHeader}>
              <Ionicons
                name={visual.icon}
                size={21}
                color={visual.color}
                style={styles.statusIcon}
              />
              <View style={styles.itemCopy}>
                <View style={styles.titleRow}>
                  <Text
                    style={[
                      styles.docTitle,
                      isNA && styles.docTitleMuted,
                      isPrepared && styles.docTitlePrepared,
                    ]}
                  >
                    {doc.name[language] || doc.name.en}
                  </Text>
                  <View
                    style={
                      doc.mandatory
                        ? styles.mandatoryBadge
                        : styles.optionalBadge
                    }
                  >
                    <Text
                      style={
                        doc.mandatory
                          ? styles.mandatoryText
                          : styles.optionalText
                      }
                    >
                      {doc.mandatory ? labels.mandatory : labels.optional}
                    </Text>
                  </View>
                </View>

                {doc.note ? (
                  <Text style={styles.docNote}>
                    {doc.note[language] || doc.note.en}
                  </Text>
                ) : null}
              </View>
            </View>

            {/* 3-State Status Selector */}
            <View style={styles.segmentRow}>
              {statusOptions.map((option) => {
                const active = currentStatus === option.value;
                return (
                  <TouchableOpacity
                    key={option.value}
                    activeOpacity={0.78}
                    onPress={() => onChangeStatus(doc.id, option.value)}
                    style={[
                      styles.segmentBtn,
                      active && {
                        backgroundColor: option.activeBg,
                        borderColor: option.activeBg,
                      },
                    ]}
                    accessibilityRole="button"
                    accessibilityLabel={`${doc.name[language] || doc.name.en}: ${option.label}`}
                    accessibilityState={{ selected: active }}
                  >
                    <Text
                      style={[
                        styles.segmentText,
                        active && { color: option.activeText },
                      ]}
                      numberOfLines={1}
                    >
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  summaryPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs + 1,
    borderRadius: radius.md,
    paddingVertical: spacing.xs + 3,
    paddingHorizontal: spacing.xs + 2,
  },
  summaryCount: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
  },
  summaryLabel: {
    fontSize: 11,
    fontWeight: fontWeight.semibold,
    color: colors.textSecondary,
  },
  item: {
    gap: spacing.sm,
  },
  dividerTop: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm + 2,
  },
  statusIcon: {
    marginTop: 1,
  },
  itemCopy: {
    flex: 1,
    gap: 3,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  docTitle: {
    flex: 1,
    fontSize: fontSize.sm + 1,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
    lineHeight: 20,
  },
  docTitlePrepared: {
    color: colors.primaryDark,
  },
  docTitleMuted: {
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
  docNote: {
    fontSize: fontSize.xs + 1,
    color: colors.textSecondary,
    lineHeight: 19,
  },
  mandatoryBadge: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  mandatoryText: {
    fontSize: 10,
    fontWeight: fontWeight.bold,
    color: colors.primaryDark,
  },
  optionalBadge: {
    backgroundColor: colors.creamDark,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  optionalText: {
    fontSize: 10,
    fontWeight: fontWeight.semibold,
    color: colors.textMuted,
  },
  segmentRow: {
    flexDirection: 'row',
    gap: spacing.xs + 2,
    paddingLeft: 31,
  },
  segmentBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.xs + 2,
    borderRadius: radius.full,
    backgroundColor: colors.cream,
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
  segmentText: {
    fontSize: 11,
    fontWeight: fontWeight.semibold,
    color: colors.textSecondary,
  },
  fallbackText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});
