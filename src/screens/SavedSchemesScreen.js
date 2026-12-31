import { useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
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
  SchemeCard,
  ScreenContainer,
  ScreenHeader,
} from '../components';
import { useApp } from '../context';
import { getCategoryById, getSchemeById } from '../data';
import { useTranslation } from '../hooks';
import { ROUTES } from '../navigation/routes';
import { colors, fontSize, fontWeight, layout, radius, spacing } from '../theme';

export function SavedSchemesScreen({ navigation }) {
  const {
    savedSchemeIds,
    saveScheme,
    removeSavedScheme,
    clearSavedSchemes,
    offlineCacheMeta,
    isOnline,
  } = useApp();
  const { language, t } = useTranslation();
  const ts = t.saved;

  const [lastRemoved, setLastRemoved] = useState(null);

  const savedSchemes = useMemo(
    () => savedSchemeIds.map((id) => getSchemeById(id)).filter(Boolean),
    [savedSchemeIds]
  );

  function handleRemove(scheme) {
    removeSavedScheme(scheme.id);
    setLastRemoved(scheme);
  }

  function handleUndoRemove() {
    if (!lastRemoved) return;
    saveScheme(lastRemoved.id);
    setLastRemoved(null);
  }

  function handleConfirmClearAll() {
    Alert.alert(ts.clearConfirmTitle, ts.clearConfirmBody, [
      { text: ts.cancel, style: 'cancel' },
      {
        text: ts.remove,
        style: 'destructive',
        onPress: () => {
          setLastRemoved(null);
          clearSavedSchemes();
        },
      },
    ]);
  }

  const countText =
    savedSchemes.length === 1 ? ts.countSingle : ts.countPlural;

  function renderItem({ item }) {
    const category = getCategoryById(item.categoryId);
    return (
      <SchemeCard
        title={item.title[language] || item.title.en}
        summary={item.summary[language] || item.summary.en}
        categoryLabel={category?.label[language] || category?.label.en}
        levelLabel={item.level[language] || item.level.en}
        benefitLabel={item.benefit[language] || item.benefit.en}
        deadlineLabel={item.deadline[language] || item.deadline.en}
        saved={true}
        onToggleSave={() => handleRemove(item)}
        onPress={() =>
          navigation.navigate(ROUTES.SCHEME_DETAILS, { schemeId: item.id })
        }
        onOpenGuide={() =>
          navigation.navigate(ROUTES.APPLICATION_GUIDE, { schemeId: item.id })
        }
        guideLabel={ts.openGuide}
      />
    );
  }

  return (
    <ScreenContainer style={styles.container}>
      <FlatList
        data={savedSchemes}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <ScreenHeader
              variant="surface"
              eyebrow={ts.eyebrow}
              title={ts.title}
              subtitle={ts.subtitle}
            />

            <View style={styles.storageBadge}>
              <Ionicons
                name="save-outline"
                size={15}
                color={colors.primary}
              />
              <Text style={styles.storageText}>{ts.localStorageNote}</Text>
            </View>

            <OfflineDataBanner
              cacheMeta={{
                ...offlineCacheMeta,
                source: 'cached',
              }}
              isOnline={isOnline}
              labels={t.offline}
            />

            {lastRemoved ? (
              <Card variant="accent" style={styles.undoBanner}>
                <Text style={styles.undoText} numberOfLines={1}>
                  {ts.removedPrefix}{' '}
                  {lastRemoved.shortTitle?.[language] ||
                    lastRemoved.shortTitle?.en ||
                    lastRemoved.title[language] ||
                    lastRemoved.title.en}
                </Text>
                <TouchableOpacity
                  onPress={handleUndoRemove}
                  activeOpacity={0.75}
                  hitSlop={8}
                >
                  <Text style={styles.undoAction}>{ts.undo}</Text>
                </TouchableOpacity>
              </Card>
            ) : null}

            {savedSchemes.length > 0 ? (
              <View style={styles.metaRow}>
                <Text style={styles.countText}>
                  {savedSchemes.length} {countText}
                </Text>
                <View style={styles.metaActions}>
                  {savedSchemes.length >= 2 ? (
                    <TouchableOpacity
                      onPress={() =>
                        navigation.navigate(ROUTES.COMPARE, {
                          schemeIds: savedSchemes.slice(0, 4).map((s) => s.id),
                        })
                      }
                      activeOpacity={0.75}
                      style={styles.comparePill}
                    >
                      <Ionicons
                        name="git-compare-outline"
                        size={14}
                        color={colors.primary}
                      />
                      <Text style={styles.compareText}>
                        {ts.compareSaved}
                      </Text>
                    </TouchableOpacity>
                  ) : null}
                  <TouchableOpacity
                    onPress={handleConfirmClearAll}
                    activeOpacity={0.75}
                    hitSlop={8}
                  >
                    <Text style={styles.clearText}>{ts.clearAll}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : null}
          </View>
        }
        ListEmptyComponent={
          <Card variant="cream" style={styles.emptyCard}>
            <View style={styles.emptyIconWrap}>
              <Ionicons
                name="bookmark-outline"
                size={28}
                color={colors.primary}
              />
            </View>
            <Text style={styles.emptyTitle}>{ts.emptyTitle}</Text>
            <Text style={styles.emptySubtitle}>{ts.emptySubtitle}</Text>
            <Button
              title={ts.browseSchemes}
              leftIcon="list-outline"
              size="sm"
              onPress={() => navigation.navigate(ROUTES.SCHEMES)}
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
  storageBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    backgroundColor: colors.primaryLight,
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.xs + 3,
  },
  storageText: {
    flex: 1,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    color: colors.primaryDark,
  },
  undoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    paddingVertical: spacing.sm + 2,
  },
  undoText: {
    flex: 1,
    fontSize: fontSize.xs + 1,
    fontWeight: fontWeight.medium,
    color: colors.textPrimary,
  },
  undoAction: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: colors.primary,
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
  metaActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  comparePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs + 1,
    borderRadius: radius.full,
  },
  compareText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    color: colors.primaryDark,
  },
  clearText: {
    fontSize: fontSize.xs + 1,
    fontWeight: fontWeight.semibold,
    color: colors.error,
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
