import { useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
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
  ScreenContainer,
  ScreenHeader,
} from '../components';
import { useApp } from '../context';
import { getSchemeById } from '../data';
import { useTranslation } from '../hooks';
import { ROUTES } from '../navigation/routes';
import { HISTORY_TYPES } from '../services';
import { colors, fontSize, fontWeight, layout, radius, spacing } from '../theme';

function formatTimestamp(isoString) {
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

function getTypeMeta(type, th) {
  switch (type) {
    case HISTORY_TYPES.ELIGIBILITY:
      return {
        label: th.typeEligibility,
        icon: 'checkmark-circle-outline',
        bg: colors.successLight,
        color: colors.success,
      };
    case HISTORY_TYPES.COMPARISON:
      return {
        label: th.typeComparison,
        icon: 'git-compare-outline',
        bg: colors.creamDark,
        color: colors.textPrimary,
      };
    case HISTORY_TYPES.GUIDE:
      return {
        label: th.typeGuide,
        icon: 'clipboard-outline',
        bg: colors.warningLight,
        color: colors.warning,
      };
    case HISTORY_TYPES.VIEWED:
    default:
      return {
        label: th.typeViewed,
        icon: 'eye-outline',
        bg: colors.primaryLight,
        color: colors.primaryDark,
      };
  }
}

export function HistoryScreen({ navigation }) {
  const { history, deleteHistoryItem, clearHistory } = useApp();
  const { language, t } = useTranslation();
  const th = t.history;

  const [filterType, setFilterType] = useState('all');

  const filterChips = useMemo(
    () => [
      { id: 'all', label: th.filterAll },
      { id: HISTORY_TYPES.VIEWED, label: th.filterViewed },
      { id: HISTORY_TYPES.ELIGIBILITY, label: th.filterEligibility },
      { id: HISTORY_TYPES.COMPARISON, label: th.filterComparison },
      { id: HISTORY_TYPES.GUIDE, label: th.filterGuide },
    ],
    [th]
  );

  const visibleHistory = useMemo(() => {
    if (filterType === 'all') return history;
    return history.filter((item) => item.type === filterType);
  }, [history, filterType]);

  function handleConfirmClearAll() {
    Alert.alert(th.clearConfirmTitle, th.clearConfirmBody, [
      { text: th.cancel, style: 'cancel' },
      {
        text: th.deleteLabel,
        style: 'destructive',
        onPress: clearHistory,
      },
    ]);
  }

  function handleOpenItem(item) {
    if (item.type === HISTORY_TYPES.VIEWED && item.schemeId) {
      navigation.navigate(ROUTES.SCHEME_DETAILS, { schemeId: item.schemeId });
    } else if (item.type === HISTORY_TYPES.GUIDE && item.schemeId) {
      navigation.navigate(ROUTES.APPLICATION_GUIDE, { schemeId: item.schemeId });
    } else if (item.type === HISTORY_TYPES.COMPARISON) {
      navigation.navigate(ROUTES.COMPARE, { schemeIds: item.schemeIds || [] });
    } else if (item.type === HISTORY_TYPES.ELIGIBILITY) {
      navigation.navigate(ROUTES.MAIN_TABS, { screen: ROUTES.ELIGIBILITY });
    }
  }

  function buildCopy(item) {
    if (item.type === HISTORY_TYPES.VIEWED || item.type === HISTORY_TYPES.GUIDE) {
      const scheme = getSchemeById(item.schemeId);
      const title = scheme
        ? scheme.title[language] || scheme.title.en
        : item.schemeId || '';

      if (item.type === HISTORY_TYPES.GUIDE && item.meta) {
        const { percent = 0, completedItems = 0, totalItems = 0 } = item.meta;
        return {
          title,
          subtitle: `${th.guideProgressPrefix}: ${percent}% (${completedItems}/${totalItems})`,
        };
      }
      return {
        title,
        subtitle: scheme?.benefit?.[language] || scheme?.benefit?.en || '',
      };
    }

    if (item.type === HISTORY_TYPES.COMPARISON) {
      const ids = Array.isArray(item.schemeIds) ? item.schemeIds : [];
      const names = ids
        .map((id) => {
          const scheme = getSchemeById(id);
          if (!scheme) return null;
          return (
            scheme.shortTitle?.[language] ||
            scheme.shortTitle?.en ||
            scheme.title[language] ||
            scheme.title.en
          );
        })
        .filter(Boolean);
      return {
        title: names.join(' vs '),
        subtitle: `${ids.length} ${th.schemesComparedSuffix}`,
      };
    }

    if (item.type === HISTORY_TYPES.ELIGIBILITY) {
      const meta = item.meta || {};
      const parts = [];
      if (meta.eligibleCount != null) {
        parts.push(`${meta.eligibleCount} ${th.eligibleSuffix}`);
      }
      if (meta.reviewCount != null && meta.reviewCount > 0) {
        parts.push(`${meta.reviewCount} ${th.reviewSuffix}`);
      }
      if (meta.age != null) {
        parts.push(`${th.ageLabel}: ${meta.age}`);
      }
      return {
        title: th.eligibilityTitle,
        subtitle: parts.join(' · '),
      };
    }

    return { title: '', subtitle: '' };
  }

  function renderItem({ item }) {
    const meta = getTypeMeta(item.type, th);
    const copy = buildCopy(item);
    const timeText = formatTimestamp(item.timestamp);

    return (
      <Card
        variant="elevated"
        onPress={() => handleOpenItem(item)}
        style={styles.card}
      >
        <View style={[styles.iconBox, { backgroundColor: meta.bg }]}>
          <Ionicons name={meta.icon} size={20} color={meta.color} />
        </View>

        <View style={styles.cardCopy}>
          <View style={styles.topMetaRow}>
            <Text style={[styles.typeLabel, { color: meta.color }]}>
              {meta.label}
            </Text>
            {timeText ? (
              <Text style={styles.timestamp}>{timeText}</Text>
            ) : null}
          </View>
          <Text style={styles.itemTitle} numberOfLines={2}>
            {copy.title}
          </Text>
          {copy.subtitle ? (
            <Text style={styles.itemSubtitle} numberOfLines={2}>
              {copy.subtitle}
            </Text>
          ) : null}
        </View>

        <TouchableOpacity
          onPress={() => deleteHistoryItem(item.id)}
          hitSlop={10}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel={th.deleteLabel}
          style={styles.deleteBtn}
        >
          <Ionicons name="trash-outline" size={18} color={colors.textMuted} />
        </TouchableOpacity>
      </Card>
    );
  }

  const countLabel =
    visibleHistory.length === 1 ? th.entrySingle : th.entryPlural;

  return (
    <ScreenContainer style={styles.container}>
      <FlatList
        data={visibleHistory}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <ScreenHeader
              variant="surface"
              eyebrow={th.eyebrow}
              title={th.title}
              subtitle={th.subtitle}
            />

            <View style={styles.storageNote}>
              <Ionicons
                name="shield-checkmark-outline"
                size={15}
                color={colors.primary}
              />
              <Text style={styles.storageNoteText}>{th.localNote}</Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsRow}
            >
              {filterChips.map((chip) => (
                <FilterChip
                  key={chip.id}
                  label={chip.label}
                  active={filterType === chip.id}
                  onPress={() => setFilterType(chip.id)}
                />
              ))}
            </ScrollView>

            {history.length > 0 ? (
              <View style={styles.metaRow}>
                <Text style={styles.countText}>
                  {visibleHistory.length} {countLabel}
                </Text>
                <TouchableOpacity
                  onPress={handleConfirmClearAll}
                  activeOpacity={0.75}
                  hitSlop={8}
                >
                  <Text style={styles.clearText}>{th.clearAll}</Text>
                </TouchableOpacity>
              </View>
            ) : null}
          </View>
        }
        ListEmptyComponent={
          <Card variant="cream" style={styles.emptyCard}>
            <View style={styles.emptyIconWrap}>
              <Ionicons name="time-outline" size={28} color={colors.primary} />
            </View>
            <Text style={styles.emptyTitle}>{th.emptyTitle}</Text>
            <Text style={styles.emptySubtitle}>
              {history.length > 0 ? th.emptyFilterSubtitle : th.emptySubtitle}
            </Text>
            <Button
              title={th.browseSchemes}
              leftIcon="list-outline"
              size="sm"
              onPress={() =>
                navigation.navigate(ROUTES.MAIN_TABS, {
                  screen: ROUTES.SCHEMES,
                })
              }
            />
          </Card>
        }
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 0,
  },
  listContent: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
  },
  headerBlock: {
    gap: layout.itemGap,
    marginBottom: layout.itemGap,
  },
  storageNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    backgroundColor: colors.primaryLight,
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.xs + 3,
  },
  storageNoteText: {
    flex: 1,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    color: colors.primaryDark,
  },
  chipsRow: {
    gap: spacing.xs + 2,
    paddingRight: spacing.xs,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  countText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.textSecondary,
  },
  clearText: {
    fontSize: fontSize.xs + 1,
    fontWeight: fontWeight.semibold,
    color: colors.error,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm + 4,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  cardCopy: {
    flex: 1,
    gap: 2,
  },
  topMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.xs,
  },
  typeLabel: {
    fontSize: 11,
    fontWeight: fontWeight.bold,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  timestamp: {
    fontSize: 11,
    color: colors.textMuted,
  },
  itemTitle: {
    fontSize: fontSize.sm + 1,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
    lineHeight: 20,
  },
  itemSubtitle: {
    fontSize: fontSize.xs + 1,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  deleteBtn: {
    padding: spacing.xs,
  },
  separator: {
    height: layout.itemGap,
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
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
});
