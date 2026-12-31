import { StyleSheet, Text, View } from 'react-native';
import { ScreenContainer } from '../components';
import { APP_CONFIG } from '../constants';
import { colors, fontSize, fontWeight, spacing } from '../theme';

export function HomeScreen() {
  return (
    <ScreenContainer style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{APP_CONFIG.name}</Text>
        <Text style={styles.subtitle}>
          React Native mobile app built with Expo and JavaScript.
        </Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
