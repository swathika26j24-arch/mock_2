import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontSize, fontWeight, radius, spacing } from '../../theme';
import { Card } from './Card';

export function SchemeCard({
  title,
  summary,
  categoryLabel,
  levelLabel,
  benefitLabel,
  deadlineLabel,
  saved = false,
  onPress,
  onToggleSave,
  onOpenGuide,
  guideLabel,
  style,
}) {
  return (
    <Card variant="elevated" onPress={onPress} style={[styles.card, style]}>
      <View style={styles.topRow}>
        <View style={styles.badges}>
          {categoryLabel ? (
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{categoryLabel}</Text>
            </View>
          ) : null}
          {levelLabel ? (
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>{levelLabel}</Text>
            </View>
          ) : null}
        </View>

        {onToggleSave ? (
          <TouchableOpacity
            onPress={onToggleSave}
            hitSlop={10}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel={saved ? 'Remove bookmark' : 'Save scheme'}
          >
            <Ionicons
              name={saved ? 'bookmark' : 'bookmark-outline'}
              size={22}
              color={saved ? colors.primary : colors.textMuted}
            />
          </TouchableOpacity>
        ) : null}
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>{title}</Text>
        {summary ? (
          <Text style={styles.summary} numberOfLines={2}>
            {summary}
          </Text>
        ) : null}
      </View>

      <View style={styles.metaRow}>
        {benefitLabel ? (
          <View style={styles.metaItem}>
            <Ionicons name="wallet-outline" size={15} color={colors.primary} />
            <Text style={styles.benefitText}>{benefitLabel}</Text>
          </View>
        ) : null}
        {deadlineLabel ? (
          <View style={styles.metaItem}>
            <Ionicons name="calendar-outline" size={15} color={colors.textMuted} />
            <Text style={styles.deadlineText}>{deadlineLabel}</Text>
          </View>
        ) : null}
      </View>

      {onOpenGuide && guideLabel ? (
        <View style={styles.footer}>
          <TouchableOpacity
            onPress={onOpenGuide}
            activeOpacity={0.75}
            style={styles.guideLink}
          >
            <Ionicons name="clipboard-outline" size={16} color={colors.primary} />
            <Text style={styles.guideLinkText}>{guideLabel}</Text>
            <Ionicons name="chevron-forward" size={15} color={colors.primary} />
          </TouchableOpacity>
        </View>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.sm + 2,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs + 2,
    flex: 1,
  },
  categoryBadge: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  categoryText: {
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
  body: {
    gap: spacing.xs,
  },
  title: {
    fontSize: fontSize.md + 1,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
    lineHeight: 22,
  },
  summary: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.md,
    paddingTop: spacing.xs,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 1,
  },
  benefitText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.primaryDark,
  },
  deadlineText: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
    fontWeight: fontWeight.medium,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
  guideLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  guideLinkText: {
    flex: 1,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.primary,
  },
});
