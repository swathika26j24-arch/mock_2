import { useEffect, useState } from 'react';
import {
  Alert,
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
  FilterChip,
  LanguageSelector,
  OfflineDataBanner,
  ScreenContainer,
  ScreenHeader,
  SectionHeader,
} from '../components';
import { useApp } from '../context';
import { STATE_FILTERS } from '../data';
import { useTranslation } from '../hooks';
import {
  getNotificationPermissionStatusAsync,
  openAppNotificationSettings,
  requestNotificationPermissionsAsync,
} from '../services';
import { colors, fontSize, fontWeight, layout, radius, spacing } from '../theme';

const AVAILABLE_STATES = STATE_FILTERS.filter((s) => s.id !== 'all');

function getPermissionLabel(status, tr) {
  if (status === 'granted') {
    return { text: tr.statusGranted, color: colors.success, bg: colors.successLight };
  }
  if (status === 'blocked') {
    return { text: tr.statusBlocked, color: colors.error, bg: colors.errorLight };
  }
  if (status === 'denied') {
    return { text: tr.statusDenied, color: colors.warning, bg: colors.warningLight };
  }
  if (status === 'unavailable') {
    return { text: tr.statusUnavailable, color: colors.textMuted, bg: colors.creamDark };
  }
  return {
    text: tr.statusUndetermined,
    color: colors.textSecondary,
    bg: colors.creamDark,
  };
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
  const {
    resetOnboarding,
    selectedState,
    setSelectedState,
    savedSchemeIds,
    clearSavedSchemes,
    history,
    clearHistory,
    guideProgress,
    clearAllGuideProgress,
    reminders,
    removeReminder,
    clearAllReminders,
    clearAllLocalData,
    offlineCacheMeta,
    isOnline,
    refreshOfflineCache,
  } = useApp();
  const { language, setLanguage, t } = useTranslation();
  const ts = t.settings;
  const tr = t.reminders;
  const to = t.offline;

  const [permissionStatus, setPermissionStatus] = useState('undetermined');
  const [requesting, setRequesting] = useState(false);
  const [refreshingCache, setRefreshingCache] = useState(false);
  const [cacheRefreshed, setCacheRefreshed] = useState(false);

  const guideCount = Object.keys(guideProgress || {}).length;
  const hasAnyLocalData =
    savedSchemeIds.length > 0 ||
    history.length > 0 ||
    guideCount > 0 ||
    reminders.length > 0;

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

  async function handleRefreshCache() {
    setRefreshingCache(true);
    setCacheRefreshed(false);
    await refreshOfflineCache();
    setRefreshingCache(false);
    setCacheRefreshed(true);
  }

  function handleConfirmClearAllData() {
    Alert.alert(ts.clearAllTitle, ts.clearAllBody, [
      { text: ts.clearCancel, style: 'cancel' },
      {
        text: ts.clearConfirm,
        style: 'destructive',
        onPress: clearAllLocalData,
      },
    ]);
  }

  const permMeta = getPermissionLabel(permissionStatus, tr);

  const dataRows = [
    {
      key: 'saved',
      icon: 'bookmark-outline',
      label: ts.dataSavedLabel,
      count: savedSchemeIds.length,
      onClear: clearSavedSchemes,
    },
    {
      key: 'history',
      icon: 'time-outline',
      label: ts.dataHistoryLabel,
      count: history.length,
      onClear: clearHistory,
    },
    {
      key: 'guides',
      icon: 'clipboard-outline',
      label: ts.dataGuidesLabel,
      count: guideCount,
      onClear: clearAllGuideProgress,
    },
    {
      key: 'reminders',
      icon: 'notifications-outline',
      label: ts.dataRemindersLabel,
      count: reminders.length,
      onClear: clearAllReminders,
    },
  ];

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          variant="surface"
          eyebrow={ts.eyebrow}
          title={ts.title}
          subtitle={ts.description}
        />

        {/* Language */}
        <View style={styles.section}>
          <SectionHeader title={ts.languageSection} />
          <Card variant="elevated" style={styles.card}>
            <Text style={styles.hint}>{ts.languageHint}</Text>
            <LanguageSelector value={language} onChange={setLanguage} />
            <View style={styles.savedRow}>
              <Ionicons
                name="checkmark-circle"
                size={15}
                color={colors.success}
              />
              <Text style={styles.savedText}>{ts.savedStatus}</Text>
            </View>
          </Card>
        </View>

        {/* Default State */}
        <View style={styles.section}>
          <SectionHeader title={ts.stateSection} />
          <Card variant="elevated" style={styles.card}>
            <Text style={styles.hint}>{ts.stateHint}</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipRow}
            >
              {AVAILABLE_STATES.map((item) => (
                <FilterChip
                  key={item.id}
                  label={item.label[language] || item.label.en}
                  active={selectedState === item.id}
                  onPress={() => setSelectedState(item.id)}
                />
              ))}
            </ScrollView>
          </Card>
        </View>

        {/* Notifications & Reminders */}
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

        {/* Offline Access & Cache */}
        <View style={styles.section}>
          <SectionHeader title={to.sectionTitle} />
          <Card variant="elevated" style={styles.card}>
            <Text style={styles.hint}>{to.savedRecordsNote}</Text>
            <OfflineDataBanner
              cacheMeta={offlineCacheMeta}
              isOnline={isOnline}
              labels={to}
            />
            <View style={styles.dataList}>
              <View style={styles.dataRow}>
                <Text style={styles.dataLabel}>{to.schemesCachedLabel}</Text>
                <View style={styles.dataCountPill}>
                  <Text style={styles.dataCountText}>
                    {offlineCacheMeta?.schemeCount || 0}
                  </Text>
                </View>
              </View>
              <View style={[styles.dataRow, styles.dividerTop]}>
                <Text style={styles.dataLabel}>{to.versionLabel}</Text>
                <Text style={styles.dataCountText}>
                  {offlineCacheMeta?.version || '1.0.0-sample'}
                </Text>
              </View>
            </View>
            {cacheRefreshed ? (
              <View style={styles.savedRow}>
                <Ionicons
                  name="checkmark-circle"
                  size={15}
                  color={colors.success}
                />
                <Text style={styles.savedText}>{to.cacheRefreshedNote}</Text>
              </View>
            ) : null}
            <Button
              title={to.refreshButton}
              variant="outline"
              size="sm"
              leftIcon="cloud-download-outline"
              loading={refreshingCache}
              onPress={handleRefreshCache}
            />
          </Card>
        </View>

        {/* Local Data Management */}
        <View style={styles.section}>
          <SectionHeader title={ts.dataSection} />
          <Card variant="elevated" style={styles.card}>
            <Text style={styles.hint}>{ts.dataHint}</Text>

            <View style={styles.dataList}>
              {dataRows.map((row, idx) => (
                <View
                  key={row.key}
                  style={[styles.dataRow, idx > 0 && styles.dividerTop]}
                >
                  <View style={styles.dataLeft}>
                    <View style={styles.dataIconWrap}>
                      <Ionicons
                        name={row.icon}
                        size={17}
                        color={colors.primary}
                      />
                    </View>
                    <Text style={styles.dataLabel}>{row.label}</Text>
                  </View>

                  <View style={styles.dataRight}>
                    <View style={styles.dataCountPill}>
                      <Text style={styles.dataCountText}>{row.count}</Text>
                    </View>
                    <TouchableOpacity
                      disabled={row.count === 0}
                      onPress={row.onClear}
                      hitSlop={8}
                      activeOpacity={0.7}
                      style={row.count === 0 ? styles.disabledAction : null}
                    >
                      <Text
                        style={[
                          styles.clearLink,
                          row.count === 0 && styles.clearLinkDisabled,
                        ]}
                      >
                        {ts.clearItem}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>

            <Button
              title={ts.clearAllData}
              variant="outline"
              size="sm"
              leftIcon="trash-outline"
              disabled={!hasAnyLocalData}
              onPress={handleConfirmClearAllData}
              style={styles.clearAllBtn}
              textStyle={styles.clearAllText}
            />
          </Card>
        </View>

        {/* Onboarding */}
        <View style={styles.section}>
          <SectionHeader title={ts.onboardingSection} />
          <Card variant="elevated" style={styles.card}>
            <Button
              title={ts.replayOnboarding}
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
  chipRow: {
    gap: spacing.xs + 2,
    paddingRight: spacing.xs,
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
  dataList: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.cream,
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.xs,
  },
  dataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm + 2,
    gap: spacing.sm,
  },
  dividerTop: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  dataLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  dataIconWrap: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dataLabel: {
    flex: 1,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
  },
  dataRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  dataCountPill: {
    minWidth: 28,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xs + 2,
  },
  dataCountText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
  },
  clearLink: {
    fontSize: fontSize.xs + 1,
    fontWeight: fontWeight.bold,
    color: colors.error,
  },
  clearLinkDisabled: {
    color: colors.textMuted,
  },
  disabledAction: {
    opacity: 0.6,
  },
  clearAllBtn: {
    borderColor: colors.error,
  },
  clearAllText: {
    color: colors.error,
  },
});
