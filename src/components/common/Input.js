import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontSize, fontWeight, layout, radius, spacing } from '../../theme';

export function Input({
  label,
  value,
  onChangeText,
  placeholder,
  leftIcon,
  rightIcon,
  onRightIconPress,
  helperText,
  error,
  multiline = false,
  numberOfLines = 1,
  editable = true,
  containerStyle,
  inputStyle,
  accessibilityLabel,
  rightIconAccessibilityLabel = 'Clear input',
  ...rest
}) {
  const [isFocused, setIsFocused] = useState(false);

  const borderColor = error
    ? colors.error
    : isFocused
    ? colors.primary
    : colors.borderStrong;

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <View
        style={[
          styles.field,
          { borderColor },
          isFocused && styles.fieldFocused,
          error && styles.fieldError,
          multiline && styles.multilineField,
          !editable && styles.disabled,
        ]}
      >
        {leftIcon ? (
          <Ionicons
            name={leftIcon}
            size={20}
            color={isFocused ? colors.primary : colors.textMuted}
          />
        ) : null}

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          editable={editable}
          multiline={multiline}
          numberOfLines={multiline ? Math.max(numberOfLines, 3) : 1}
          textAlignVertical={multiline ? 'top' : 'center'}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          accessibilityLabel={accessibilityLabel || label || placeholder}
          style={[styles.input, multiline && styles.multilineInput, inputStyle]}
          {...rest}
        />

        {rightIcon ? (
          <TouchableOpacity
            onPress={onRightIconPress}
            disabled={!onRightIconPress}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={rightIconAccessibilityLabel}
          >
            <Ionicons name={rightIcon} size={20} color={colors.textMuted} />
          </TouchableOpacity>
        ) : null}
      </View>

      {error ? (
        <Text style={styles.errorText} accessibilityRole="alert" accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : helperText ? (
        <Text style={styles.helperText}>{helperText}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs + 2,
  },
  label: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: layout.inputHeight,
    backgroundColor: colors.white,
    borderWidth: 1.25,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md - 2,
    gap: spacing.sm,
  },
  fieldFocused: {
    backgroundColor: colors.white,
    borderWidth: 1.5,
  },
  fieldError: {
    backgroundColor: colors.errorLight,
  },
  multilineField: {
    alignItems: 'flex-start',
    paddingVertical: spacing.sm + 2,
    minHeight: 100,
  },
  input: {
    flex: 1,
    fontSize: fontSize.md,
    color: colors.textPrimary,
    paddingVertical: spacing.sm,
  },
  multilineInput: {
    paddingVertical: 0,
    minHeight: 76,
  },
  disabled: {
    backgroundColor: colors.creamDark,
    opacity: 0.75,
  },
  helperText: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
  },
  errorText: {
    fontSize: fontSize.xs,
    color: colors.error,
    fontWeight: fontWeight.medium,
  },
});
