import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontSize, fontWeight, radius, spacing, typography } from '../../theme';

export function ScreenHeader({
  eyebrow,
  title,
  subtitle,
  showBack = false,
  onBack,
  rightAction,
  variant = 'plain',
  style,
}) {
  const isSurface = variant === 'surface';
  const isGreen = variant === 'green';

  return (
    <View
      style={[
        styles.container,
        isSurface && styles.surface,
        isGreen && styles.green,
        style,
      ]}
    >
      <View style={styles.topRow}>
        <View style={styles.leftGroup}>
          {showBack && onBack ? (
            <TouchableOpacity
              onPress={onBack}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityLabel="Go back"
              style={[styles.backBtn, isGreen && styles.backBtnGreen]}
            >
              <Ionicons
                name="arrow-back"
                size={20}
                color={isGreen ? colors.white : colors.textPrimary}
              />
            </TouchableOpacity>
          ) : null}
          <View style={styles.titleBlock}>
            {eyebrow ? (
              <Text style={[typography.caption, isGreen && styles.eyebrowGreen]}>
                {eyebrow}
              </Text>
            ) : null}
            <Text
              accessibilityRole="header"
              style={[styles.title, isGreen && styles.titleGreen]}
            >
              {title}
            </Text>
          </View>
        </View>
        {rightAction ? <View style={styles.rightAction}>{rightAction}</View> : null}
      </View>

      {subtitle ? (
        <Text style={[styles.subtitle, isGreen && styles.subtitleGreen]}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs + 2,
  },
  surface: {
    backgroundColor: colors.white,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  green: {
    backgroundColor: colors.primary,
    padding: spacing.lg,
    borderRadius: radius.xl,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  leftGroup: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  titleBlock: {
    flex: 1,
    gap: 2,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: radius.full,
    backgroundColor: colors.creamDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnGreen: {
    backgroundColor: colors.primaryDark,
  },
  rightAction: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
    letterSpacing: -0.3,
  },
  titleGreen: {
    color: colors.white,
  },
  eyebrowGreen: {
    color: colors.primaryLight,
  },
  subtitle: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  subtitleGreen: {
    color: colors.primaryLight,
  },
});
