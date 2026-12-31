import { useEffect, useRef } from 'react';
import { ActivityIndicator, Animated, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context';
import { useTranslation } from '../hooks';
import { colors, fontSize, fontWeight, radius, spacing } from '../theme';

const SPLASH_DURATION_MS = 1800;

export function SplashScreen() {
  const { isReady, finishSplash } = useApp();
  const { t } = useTranslation();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.88)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 7,
        tension: 60,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, scaleAnim]);

  useEffect(() => {
    if (!isReady) return;
    const timer = setTimeout(() => {
      finishSplash();
    }, SPLASH_DURATION_MS);

    return () => clearTimeout(timer);
  }, [isReady, finishSplash]);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.bgCircleTop} />
      <View style={styles.bgCircleBottom} />

      <Animated.View
        style={[
          styles.brandBlock,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <View style={styles.logoOuter}>
          <View style={styles.logoInner}>
            <Ionicons name="leaf" size={44} color={colors.primary} />
          </View>
        </View>
        <Text style={styles.appName}>{t.appName}</Text>
        <Text style={styles.tagline}>{t.splash.tagline}</Text>
      </Animated.View>

      <View style={styles.footer}>
        <ActivityIndicator size="small" color={colors.cream} />
        <Text style={styles.loadingText}>{t.splash.loading}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  bgCircleTop: {
    position: 'absolute',
    top: -90,
    right: -70,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: colors.primaryDark,
    opacity: 0.45,
  },
  bgCircleBottom: {
    position: 'absolute',
    bottom: -110,
    left: -80,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: colors.primaryMuted,
    opacity: 0.25,
  },
  brandBlock: {
    alignItems: 'center',
    gap: spacing.md,
  },
  logoOuter: {
    width: 108,
    height: 108,
    borderRadius: radius.xl + 10,
    backgroundColor: 'rgba(248, 244, 236, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  logoInner: {
    width: 84,
    height: 84,
    borderRadius: radius.xl + 2,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appName: {
    fontSize: 38,
    fontWeight: fontWeight.bold,
    color: colors.white,
    letterSpacing: 0.5,
  },
  tagline: {
    fontSize: fontSize.md,
    color: colors.primaryLight,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 280,
  },
  footer: {
    position: 'absolute',
    bottom: spacing.xxl,
    alignItems: 'center',
    gap: spacing.sm,
  },
  loadingText: {
    fontSize: fontSize.xs,
    color: colors.primaryLight,
    letterSpacing: 0.3,
  },
});
