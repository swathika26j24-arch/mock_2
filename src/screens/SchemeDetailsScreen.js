import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, ScreenContainer, ScreenLinkCard } from '../components';
import { getCategoryById, getSchemeById } from '../data';
import { useTranslation } from '../hooks';
import { ROUTES } from '../navigation/routes';
import { colors, fontSize, fontWeight, layout, radius, spacing } from '../theme';

export function SchemeDetailsScreen({ navigation, route }) {
  const { language } = useTranslation();
  const schemeId = route?.params?.schemeId || 'unselected';
  const scheme = getSchemeById(schemeId);
  const category = scheme ? getCategoryById(scheme.categoryId) : null;

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {scheme ? (
          <Card variant="elevated" style={styles.summaryCard}>
            <View style={styles.badgeRow}>
              {category ? (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>
                    {category.label[language] || category.label.en}
                  </Text>
                </View>
              ) : null}
              <View style={styles.levelBadge}>
                <Text style={styles.levelText}>
                  {scheme.level[language] || scheme.level.en}
                </Text>
              </View>
            </View>
            <Text style={styles.title}>
              {scheme.title[language] || scheme.title.en}
            </Text>
            <Text style={styles.description}>
              {scheme.summary[language] || scheme.summary.en}
            </Text>
            {scheme.benefit ? (
              <Text style={styles.benefit}>
                {scheme.benefit[language] || scheme.benefit.en}
              </Text>
            ) : null}
          </Card>
        ) : (
          <Text style={styles.meta}>Scheme ID: {schemeId}</Text>
        )}

        <View style={styles.list}>
          <ScreenLinkCard
            icon="clipboard-outline"
            title="Application Guide"
            subtitle="Step-by-step checklist and portal instructions"
            onPress={() =>
              navigation.navigate(ROUTES.APPLICATION_GUIDE, { schemeId })
            }
          />
          <ScreenLinkCard
            icon="git-compare-outline"
            title="Compare This Scheme"
            subtitle="Compare against other schemes side by side"
            onPress={() =>
              navigation.navigate(ROUTES.COMPARE, { schemeIds: [schemeId] })
            }
          />
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingVertical: spacing.md,
    gap: layout.sectionGap,
  },
  summaryCard: {
    gap: spacing.sm,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs + 2,
  },
  badge: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  badgeText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    color: colors.primaryDark,
  },
  levelBadge: {
    backgroundColor: colors.creamDark,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  levelText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    color: colors.textSecondary,
  },
  title: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
  },
  meta: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.primary,
  },
  description: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  benefit: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.primaryDark,
    paddingTop: spacing.xs,
  },
  list: {
    gap: layout.itemGap,
  },
});
