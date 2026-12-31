import { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  REMINDER_PRESETS,
  computePresetDate,
  getNotificationPermissionStatusAsync,
  openAppNotificationSettings,
  scheduleTaskReminderAsync,
} from '../../services';
import { colors, fontSize, fontWeight, radius, spacing } from '../../theme';
import { Button } from './Button';
import { Card } from './Card';
import { FilterChip } from './FilterChip';

function formatReminderTime(isoString) {
  try {
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

export function ReminderCard({
  schemeId,
  title,
  body,
  reminders = [],
  labels,
  onAddReminder,
  onRemoveReminder,
}) {
  const [selectedPreset, setSelectedPreset] = useState('tomorrow');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [permissionStatus, setPermissionStatus] = useState('undetermined');

  useEffect(() => {
    let active = true;
    getNotificationPermissionStatusAsync().then((res) => {
      if (active) setPermissionStatus(res.status);
    });
    return () => {
      active = false;
    };
  }, []);

  const presetLabelMap = {
    '1h': labels.preset1h,
    tomorrow: labels.presetTomorrow,
    '3d': labels.preset3d,
    '1w': labels.preset1w,
  };

  async function handleSchedule() {
    setBusy(true);
    setFeedback(null);

    const scheduledFor = computePresetDate(selectedPreset);
    const result = await scheduleTaskReminderAsync({
      title,
      body,
      scheduledFor,
      data: { schemeId },
    });

    setPermissionStatus(result.permission?.status || 'unavailable');

    if (result.ok) {
      onAddReminder({
        notificationId: result.notificationId,
        schemeId,
        title,
        body,
        scheduledFor: result.scheduledFor,
        presetKey: selectedPreset,
      });
      setFeedback({
        tone: 'success',
        message: `${labels.scheduledPrefix} ${formatReminderTime(result.scheduledFor)}`,
      });
    } else if (result.error === 'permission-blocked') {
      setFeedback({ tone: 'blocked', message: labels.permissionBlocked });
    } else if (result.error === 'permission-denied') {
      setFeedback({ tone: 'warning', message: labels.permissionDenied });
    } else if (result.error === 'unavailable') {
      setFeedback({ tone: 'warning', message: labels.unavailableError });
    } else {
      setFeedback({ tone: 'warning', message: labels.scheduleError });
    }

    setBusy(false);
  }

  return (
    <Card variant="cream" style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.iconWrap}>
          <Ionicons
            name="notifications-outline"
            size={20}
            color={colors.primary}
          />
        </View>
        <View style={styles.headerCopy}>
          <Text style={styles.title}>{labels.title}</Text>
          <Text style={styles.subtitle}>{labels.subtitle}</Text>
        </View>
      </View>

      <View style={styles.presetWrap}>
        {REMINDER_PRESETS.map((preset) => (
          <FilterChip
            key={preset.id}
            label={presetLabelMap[preset.id]}
            active={selectedPreset === preset.id}
            onPress={() => setSelectedPreset(preset.id)}
          />
        ))}
      </View>

      <Button
        title={labels.scheduleButton}
        leftIcon="alarm-outline"
        size="sm"
        loading={busy}
        onPress={handleSchedule}
      />

      {feedback ? (
        <View
          style={[
            styles.feedbackBox,
            feedback.tone === 'success'
              ? styles.feedbackSuccess
              : styles.feedbackWarning,
          ]}
        >
          <Ionicons
            name={
              feedback.tone === 'success'
                ? 'checkmark-circle'
                : 'alert-circle-outline'
            }
            size={16}
            color={
              feedback.tone === 'success' ? colors.success : colors.warning
            }
          />
          <Text style={styles.feedbackText}>{feedback.message}</Text>
        </View>
      ) : null}

      {permissionStatus === 'blocked' ? (
        <Button
          title={labels.openSettings}
          variant="outline"
          size="sm"
          leftIcon="settings-outline"
          onPress={openAppNotificationSettings}
        />
      ) : null}

      {reminders.length > 0 ? (
        <View style={styles.activeList}>
          <Text style={styles.activeHeading}>{labels.activeTitle}</Text>
          {reminders.map((item) => (
            <View key={item.id} style={styles.activeRow}>
              <Ionicons name="time-outline" size={16} color={colors.primary} />
              <View style={styles.activeCopy}>
                <Text style={styles.activeTime}>
                  {formatReminderTime(item.scheduledFor)}
                </Text>
                <Text style={styles.activeBody} numberOfLines={1}>
                  {item.body}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => onRemoveReminder(item.id)}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel={labels.cancelButton}
              >
                <Ionicons
                  name="trash-outline"
                  size={17}
                  color={colors.textMuted}
                />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.sm + 4,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm + 2,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: radius.md,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCopy: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: fontSize.xs + 1,
    color: colors.textSecondary,
    lineHeight: 19,
  },
  presetWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs + 2,
  },
  feedbackBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs + 3,
  },
  feedbackSuccess: {
    backgroundColor: colors.successLight,
  },
  feedbackWarning: {
    backgroundColor: colors.warningLight,
  },
  feedbackText: {
    flex: 1,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
    lineHeight: 17,
  },
  activeList: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm + 2,
    gap: spacing.xs + 2,
  },
  activeHeading: {
    fontSize: 11,
    fontWeight: fontWeight.bold,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  activeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.white,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.sm,
  },
  activeCopy: {
    flex: 1,
    gap: 1,
  },
  activeTime: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    color: colors.primaryDark,
  },
  activeBody: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
});
