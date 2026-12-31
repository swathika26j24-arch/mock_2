import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LANGUAGE_OPTIONS } from '../../constants';
import { colors, fontSize, fontWeight, radius, spacing } from '../../theme';

export function LanguageSelector({ value, onChange, style }) {
  return (
    <View style={[styles.container, style]}>
      {LANGUAGE_OPTIONS.map((option) => {
        const isActive = option.code === value;
        return (
          <TouchableOpacity
            key={option.code}
            activeOpacity={0.8}
            onPress={() => onChange(option.code)}
            style={[styles.option, isActive && styles.optionActive]}
            accessibilityRole="button"
            accessibilityState={{ selected: isActive }}
          >
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {option.nativeLabel}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.creamDark,
    borderRadius: radius.full,
    padding: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  option: {
    flex: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionActive: {
    backgroundColor: colors.primary,
  },
  label: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.textSecondary,
  },
  labelActive: {
    color: colors.white,
  },
});
