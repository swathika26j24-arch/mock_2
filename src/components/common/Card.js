import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { colors, layout, radius, shadows } from '../../theme';

export function Card({
  children,
  variant = 'elevated',
  onPress,
  style,
  padded = true,
  activeOpacity = 0.78,
  accessibilityLabel,
  accessibilityHint,
  accessibilityRole,
}) {
  const variantStyle = styles[variant] || styles.elevated;
  const combinedStyle = [styles.base, padded && styles.padded, variantStyle, style];

  if (onPress) {
    return (
      <TouchableOpacity
        activeOpacity={activeOpacity}
        onPress={onPress}
        accessibilityRole={accessibilityRole || 'button'}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        style={combinedStyle}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={combinedStyle}>{children}</View>;
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.lg,
  },
  padded: {
    padding: layout.cardPadding,
  },
  elevated: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
  },
  cream: {
    backgroundColor: colors.creamDark,
    borderWidth: 1,
    borderColor: colors.border,
  },
  outlined: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
  accent: {
    backgroundColor: colors.primaryLight,
    borderWidth: 1,
    borderColor: colors.primaryLight,
  },
});
