import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DATA_SOURCE } from '../../services';
import { colors, fontSize, fontWeight, radius, spacing } from '../../theme';

function formatCacheDate(isoString) {
  if (!isoString) return '';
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

export function OfflineDataBanner({
  cacheMeta,
  isOnline = null,
  labels,
  style,
}) {
  const source = cacheMeta?.source || DATA_SOURCE.BUNDLED;
  const isCached = source === DATA_SOURCE.CACHED;
  const verificationDate = cacheMeta?.verificationDate || '—';
  const cachedTime = formatCacheDate(cacheMeta?.cachedAt);

  const combinedLabel = `${isCached ? labels.sourceCached : labels.sourceBundled}. ${
    isOnline === false ? labels.offlineMode : labels.offlineReady
  }. ${labels.sampleDatePrefix}: ${verificationDate}`;

  return (
    <View
      style={[styles.container, style]}
      accessible={true}
      accessibilityRole="text"
      accessibilityLabel={combinedLabel}
    >
      <View style={styles.pillRow}>
        <View style={[styles.pill, isCached ? styles.cachedPill : styles.bundledPill]}>
          <Ionicons
            name={isCached ? 'save-outline' : 'cube-outline'}
            size={12}
            color={isCached ? colors.warning : colors.primaryDark}
          />
          <Text
            style={[
              styles.pillText,
              { color: isCached ? colors.warning : colors.primaryDark },
            ]}
          >
            {isCached ? labels.sourceCached : labels.sourceBundled}
          </Text>
        </View>

        <View style={styles.offlinePill}>
          <Ionicons
            name={isOnline === false ? 'cloud-offline-outline' : 'shield-checkmark-outline'}
            size={12}
            color={isOnline === false ? colors.warning : colors.success}
          />
          <Text style={styles.offlinePillText}>
            {isOnline === false ? labels.offlineMode : labels.offlineReady}
          </Text>
        </View>
      </View>

      <Text style={styles.metaText}>
        {labels.sampleDatePrefix}: {verificationDate}
        {cachedTime ? ` · ${labels.cachedAtPrefix}: ${cachedTime}` : ''}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.warningLight,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.sm,
    gap: spacing.xs + 1,
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  bundledPill: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primaryLight,
  },
  cachedPill: {
    backgroundColor: colors.white,
    borderColor: colors.borderStrong,
  },
  pillText: {
    fontSize: 10,
    fontWeight: fontWeight.bold,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  offlinePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.white,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: colors.border,
  },
  offlinePillText: {
    fontSize: 10,
    fontWeight: fontWeight.semibold,
    color: colors.textSecondary,
  },
  metaText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    color: colors.textPrimary,
    lineHeight: 17,
  },
});
