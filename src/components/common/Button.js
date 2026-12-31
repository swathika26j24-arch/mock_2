import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontSize, fontWeight, layout, radius, shadows, spacing } from '../../theme';

const SIZE_STYLES = {
  sm: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    minHeight: 38,
    textSize: fontSize.sm,
    iconSize: 16,
  },
  md: {
    paddingVertical: spacing.sm + 4,
    paddingHorizontal: spacing.lg,
    minHeight: layout.buttonHeight,
    textSize: fontSize.md,
    iconSize: 18,
  },
  lg: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    minHeight: 54,
    textSize: fontSize.md,
    iconSize: 20,
  },
};

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  loading = false,
  disabled = false,
  fullWidth = false,
  style,
  textStyle,
  accessibilityLabel,
  accessibilityHint,
}) {
  const sizeConfig = SIZE_STYLES[size] || SIZE_STYLES.md;
  const isDisabled = disabled || loading;

  const variantContainer = styles[variant] || styles.primary;
  const variantText = textStyles[variant] || textStyles.primary;
  const iconColor =
    variant === 'primary'
      ? colors.textOnPrimary
      : variant === 'secondary'
      ? colors.primaryDark
      : colors.primary;

  return (
    <TouchableOpacity
      activeOpacity={0.82}
      disabled={isDisabled}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={[
        styles.base,
        {
          minHeight: sizeConfig.minHeight,
          paddingVertical: sizeConfig.paddingVertical,
          paddingHorizontal: sizeConfig.paddingHorizontal,
        },
        variantContainer,
        fullWidth && styles.fullWidth,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={iconColor} />
      ) : (
        <View style={styles.content}>
          {leftIcon ? (
            <Ionicons name={leftIcon} size={sizeConfig.iconSize} color={iconColor} />
          ) : null}
          <Text
            style={[
              textStyles.base,
              { fontSize: sizeConfig.textSize },
              variantText,
              textStyle,
            ]}
          >
            {title}
          </Text>
          {rightIcon ? (
            <Ionicons name={rightIcon} size={sizeConfig.iconSize} color={iconColor} />
          ) : null}
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  fullWidth: {
    width: '100%',
  },
  primary: {
    backgroundColor: colors.primary,
    ...shadows.sm,
  },
  secondary: {
    backgroundColor: colors.primaryLight,
    borderWidth: 1,
    borderColor: colors.primaryLight,
  },
  outline: {
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  disabled: {
    opacity: 0.5,
  },
});

const textStyles = StyleSheet.create({
  base: {
    fontWeight: fontWeight.semibold,
    letterSpacing: 0.2,
  },
  primary: {
    color: colors.textOnPrimary,
  },
  secondary: {
    color: colors.primaryDark,
  },
  outline: {
    color: colors.primary,
  },
  ghost: {
    color: colors.primary,
  },
});
