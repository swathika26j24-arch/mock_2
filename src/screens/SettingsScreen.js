import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  Button,
  Card,
  LanguageSelector,
  ScreenContainer,
  ScreenHeader,
  SectionHeader,
} from '../components';
import { useApp } from '../context';
import { useTranslation } from '../hooks';
import {
  getNotificationPermissionStatusAsync,
  openAppNotificationSettings,
  requestNotificationPermissionsAsync,
} from '../services';
import { colors, fontSize, fontWeight, layout, radius, spacing } from '../theme';

function getPermissionLabel(status, tr) {
  if (status === 'granted') return { text: tr.statusGranted, color: colors.success, bg: colors.successLight };
  if (status === 'blocked') return { text: tr.statusBlocked, color: colors.error, bg: colors.errorLight };
  if (status === 'denied') return { text: tr.statusDenied, color: colors.warning, bg: colors.warningLight };
  if (status === 'unavailable') return { text: tr.statusUnavailable, color: colors.textMuted, bg: colors.creamDark };
  return { text: tr.statusUndetermined, color: colors.textSecondary, bg: colors.creamDark };
}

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

export function SettingsScreen() {
  const { resetOnboarding, reminders, removeReminder, clearAllReminders } =
    useApp();
  const { language, setLanguage, t } = useTranslation();
  const tr = t.reminders;

  const [permissionStatus, setPermissionStatus] = useState('undetermined');
  const [requesting, setRequesting] = useState(false);

  useEffect(() => {
    let active = true;
    getNotificationPermissionStatusAsync().then((res) => {
      if (active) setPermissionStatus(res.status);
    });
    return () => {
      active = false;
    };
  }, []);

  async function handleEnablePermissions() {
    setRequesting(true);
    const res = await requestNotificationPermissionsAsync();
    setPermissionStatus(res.status);
    setRequesting(false);
  }

  const permMeta = getPermissionLabel(permissionStatus, tr);

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          variant="surface"
          eyebrow={t.settings.eyebrow}
          title={t.settings.title}
          subtitle={t.settings.description}
        />

        <View style={styles.section}>
          <SectionHeader title={t.settings.languageSection} />
          <Card variant="elevated" style={styles.card}>
            <Text style={styles.hint}>{t.settings.languageHint}</Text>
            <LanguageSelector value={language} onChange={setLanguage} />
            <View style={styles.savedRow}>
              <Ionicons
                name="checkmark-circle"
                size={15}
                color={colors.success}
              />
              <Text style={styles.savedText}>{t.settings.savedStatus}</Text>
            </View>
          </Card>
        </View>

        <View style={styles.section}>
          <SectionHeader
            title={tr.settingsSection}
            actionLabel={reminders.length > 0 ? tr.clearAll : undefined}
            onAction={reminders.length > 0 ? clearAllReminders : undefined}
          />
          <Card variant="elevated" style={styles.card}>
            <View style={styles.permissionRow}>
              <Text style={styles.permissionLabel}>{tr.permissionLabel}</Text>
              <View style={[styles.permPill, { backgroundColor: permMeta.bg }]}>
                <Text style={[styles.permText, { color: permMeta.color }]}>
                  {permMeta.text}
                </Text>
              </View>
            </View>

            <Text style={styles.hint}>{tr.subtitle}</Text>

            {permissionStatus === 'blocked' ? (
              <Button
                title={tr.openSettings}
                variant="outline"
                size="sm"
                leftIcon="settings-outline"
                onPress={openAppNotificationSettings}
              />
            ) : permissionStatus !== 'granted' &&
              permissionStatus !== 'unavailable' ? (
              <Button
                title={tr.enableButton}
                size="sm"
                leftIcon="notifications-outline"
                loading={requesting}
                onPress={handleEnablePermissions}
              />
            ) : null}

            {reminders.length > 0 ? (
              <View style={styles.remindersList}>
                {reminders.map((item) => (
                  <View key={item.id} style={styles.reminderItem}>
                    <Ionicons
                      name="alarm-outline"
                      size={18}
                      color={colors.primary}
                    />
                    <View style={styles.reminderCopy}>
                      <Text style={styles.reminderTitle} numberOfLines={1}>
                        {item.title}
                      </Text>
                      <Text style={styles.reminderMeta} numberOfLines={1}>
                        {formatReminderTime(item.scheduledFor)}
                      </Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => removeReminder(item.id)}
                      hitSlop={8}
                      accessibilityRole="button"
                      accessibilityLabel={tr.cancelButton}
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
            ) : (
              <Text style={styles.emptyReminders}>{tr.noReminders}</Text>
            )}
          </Card>
        </View>

        <View style={styles.section}>
          <SectionHeader title={t.settings.onboardingSection} />
          <Card variant="elevated" style={styles.card}>
            <Button
              title={t.settings.replayOnboarding}
              variant="outline"
              leftIcon="refresh-outline"
              onPress={resetOnboarding}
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
  section: {
    gap: layout.itemGap,
  },
  card: {
    gap: spacing.md,
  },
  hint: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  savedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    backgroundColor: colors.successLight,
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs + 2,
    alignSelf: 'flex-start',
  },
  savedText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    color: colors.primaryDark,
  },
  permissionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  permissionLabel: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
  },
  permPill: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  permText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
  },
  remindersList: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm + 2,
    gap: spacing.xs + 2,
  },
  reminderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.cream,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.sm,
  },
  reminderCopy: {
    flex: 1,
    gap: 1,
  },
  reminderTitle: {
    fontSize: fontSize.xs + 1,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
  },
  reminderMeta: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  emptyReminders: {
    fontSize: fontSize.xs + 1,
    color: colors.textMuted,
    fontStyle: 'italic',
  },
});
