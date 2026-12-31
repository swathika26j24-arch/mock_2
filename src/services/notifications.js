import { Linking, Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

export const REMINDER_CHANNEL_ID = 'kisora-reminders';

export const REMINDER_PRESETS = [
  { id: '1h', offsetMs: 60 * 60 * 1000 },
  { id: 'tomorrow', offsetMs: 24 * 60 * 60 * 1000 },
  { id: '3d', offsetMs: 3 * 24 * 60 * 60 * 1000 },
  { id: '1w', offsetMs: 7 * 24 * 60 * 60 * 1000 },
];

export function computePresetDate(presetId) {
  const preset = REMINDER_PRESETS.find((item) => item.id === presetId);
  const offsetMs = preset ? preset.offsetMs : REMINDER_PRESETS[1].offsetMs;
  return new Date(Date.now() + offsetMs);
}

let isHandlerConfigured = false;

export function configureNotificationHandler() {
  if (isHandlerConfigured) return;
  try {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });
    isHandlerConfigured = true;
  } catch {
    // Gracefully skip if native module is unavailable
  }
}

export async function ensureReminderChannelAsync() {
  if (Platform.OS !== 'android') return;
  try {
    await Notifications.setNotificationChannelAsync(REMINDER_CHANNEL_ID, {
      name: 'Kisora Task Reminders',
      importance: Notifications.AndroidImportance.DEFAULT,
      lightColor: '#1B6B4A',
      sound: 'default',
    });
  } catch {
    // Ignore channel setup failures on unsupported environments
  }
}

export async function getNotificationPermissionStatusAsync() {
  try {
    const permissions = await Notifications.getPermissionsAsync();
    const granted = Boolean(permissions?.granted);
    const canAskAgain =
      permissions?.canAskAgain !== undefined ? permissions.canAskAgain : true;

    return {
      status: granted ? 'granted' : canAskAgain ? permissions?.status || 'undetermined' : 'blocked',
      granted,
      canAskAgain,
    };
  } catch {
    return { status: 'unavailable', granted: false, canAskAgain: false };
  }
}

export async function requestNotificationPermissionsAsync() {
  try {
    const current = await Notifications.getPermissionsAsync();
    if (current?.granted) {
      await ensureReminderChannelAsync();
      return { status: 'granted', granted: true, canAskAgain: true };
    }

    if (current?.canAskAgain === false) {
      return { status: 'blocked', granted: false, canAskAgain: false };
    }

    const requested = await Notifications.requestPermissionsAsync();
    const granted = Boolean(requested?.granted);
    const canAskAgain =
      requested?.canAskAgain !== undefined ? requested.canAskAgain : true;

    if (granted) {
      await ensureReminderChannelAsync();
      return { status: 'granted', granted: true, canAskAgain: true };
    }

    return {
      status: canAskAgain ? 'denied' : 'blocked',
      granted: false,
      canAskAgain,
    };
  } catch {
    return { status: 'unavailable', granted: false, canAskAgain: false };
  }
}

export async function scheduleTaskReminderAsync({
  title,
  body,
  scheduledFor,
  data = {},
}) {
  const permission = await requestNotificationPermissionsAsync();
  if (!permission.granted) {
    return {
      ok: false,
      error:
        permission.status === 'blocked'
          ? 'permission-blocked'
          : permission.status === 'unavailable'
          ? 'unavailable'
          : 'permission-denied',
      permission,
    };
  }

  const triggerDate =
    scheduledFor instanceof Date ? scheduledFor : new Date(scheduledFor);
  if (Number.isNaN(triggerDate.getTime()) || triggerDate.getTime() <= Date.now()) {
    return { ok: false, error: 'past-time', permission };
  }

  try {
    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        sound: true,
        data,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: triggerDate,
        ...(Platform.OS === 'android' ? { channelId: REMINDER_CHANNEL_ID } : {}),
      },
    });

    return {
      ok: true,
      notificationId,
      scheduledFor: triggerDate.toISOString(),
      permission,
    };
  } catch {
    return { ok: false, error: 'schedule-failed', permission };
  }
}

export async function cancelTaskReminderAsync(notificationId) {
  if (!notificationId) return true;
  try {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
    return true;
  } catch {
    return false;
  }
}

export async function openAppNotificationSettings() {
  try {
    await Linking.openSettings();
    return true;
  } catch {
    return false;
  }
}
