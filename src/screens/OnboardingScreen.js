import { useRef, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Button, Card, LanguageSelector } from '../components';
import { useApp } from '../context';
import { useTranslation } from '../hooks';
import {
  colors,
  fontSize,
  fontWeight,
  layout,
  radius,
  shadows,
  spacing,
  typography,
} from '../theme';

const SLIDE_META = {
  discovery: {
    icon: 'compass-outline',
    accentIcon: 'sparkles-outline',
  },
  eligibility: {
    icon: 'checkmark-done-circle-outline',
    accentIcon: 'shield-checkmark-outline',
  },
  compare: {
    icon: 'git-compare-outline',
    accentIcon: 'layers-outline',
  },
};

export function OnboardingScreen() {
  const { width } = useWindowDimensions();
  const { completeOnboarding } = useApp();
  const { language, setLanguage, t } = useTranslation();

  const flatListRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = t.onboarding.slides;
  const isLastSlide = activeIndex === slides.length - 1;

  const viewabilityConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;
  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0 && viewableItems[0].index != null) {
      setActiveIndex(viewableItems[0].index);
    }
  }).current;

  function goToSlide(index) {
    flatListRef.current?.scrollToIndex({ index, animated: true });
    setActiveIndex(index);
  }

  function handleNext() {
    if (isLastSlide) {
      completeOnboarding();
    } else {
      goToSlide(activeIndex + 1);
    }
  }

  function handleBack() {
    if (activeIndex > 0) {
      goToSlide(activeIndex - 1);
    }
  }

  function renderSlide({ item }) {
    const meta = SLIDE_META[item.id] || SLIDE_META.discovery;

    return (
      <View style={[styles.slide, { width }]}>
        <Card variant="elevated" style={styles.heroCard}>
          <View style={styles.illustration}>
            <View style={styles.iconCircleOuter}>
              <View style={styles.iconCircleInner}>
                <Ionicons name={meta.icon} size={52} color={colors.primary} />
              </View>
            </View>
            <View style={styles.floatingBadge}>
              <Ionicons name={meta.accentIcon} size={18} color={colors.white} />
            </View>
          </View>

          <View style={styles.textGroup}>
            <View style={styles.eyebrowPill}>
              <Text style={styles.eyebrowText}>{item.eyebrow}</Text>
            </View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>

          <View style={styles.highlights}>
            {item.highlights.map((point) => (
              <View key={point} style={styles.highlightRow}>
                <Ionicons
                  name="checkmark-circle"
                  size={18}
                  color={colors.primary}
                />
                <Text style={styles.highlightText}>{point}</Text>
              </View>
            ))}
          </View>
        </Card>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      <StatusBar style="dark" />

      <View style={styles.topBar}>
        <View style={styles.brandMini}>
          <View style={styles.miniLogo}>
            <Ionicons name="leaf" size={16} color={colors.white} />
          </View>
          <Text style={styles.miniBrandText}>{t.appName}</Text>
        </View>

        <TouchableOpacity
          onPress={completeOnboarding}
          activeOpacity={0.7}
          hitSlop={10}
        >
          <Text style={styles.skipText}>{t.onboarding.skip}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.languageWrap}>
        <Text style={typography.caption}>{t.onboarding.languageLabel}</Text>
        <LanguageSelector value={language} onChange={setLanguage} />
      </View>

      <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderSlide}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
        style={styles.carousel}
      />

      <View style={styles.footer}>
        <View style={styles.dots}>
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <TouchableOpacity
                key={slide.id}
                onPress={() => goToSlide(index)}
                hitSlop={8}
              >
                <View style={[styles.dot, isActive && styles.dotActive]} />
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.buttonRow}>
          {activeIndex > 0 ? (
            <Button
              title={t.onboarding.back}
              variant="outline"
              onPress={handleBack}
              style={styles.backButton}
            />
          ) : null}
          <Button
            title={isLastSlide ? t.onboarding.getStarted : t.onboarding.next}
            rightIcon={isLastSlide ? 'arrow-forward' : 'chevron-forward'}
            onPress={handleNext}
            style={styles.nextButton}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
  },
  brandMini: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  miniLogo: {
    width: 30,
    height: 30,
    borderRadius: radius.sm,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniBrandText: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
  },
  skipText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.primary,
  },
  languageWrap: {
    paddingHorizontal: layout.screenPadding,
    gap: spacing.xs + 2,
    marginBottom: spacing.md,
  },
  carousel: {
    flex: 1,
  },
  slide: {
    paddingHorizontal: layout.screenPadding,
    justifyContent: 'center',
  },
  heroCard: {
    padding: spacing.lg,
    gap: spacing.lg,
    ...shadows.md,
  },
  illustration: {
    height: 156,
    backgroundColor: colors.cream,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  iconCircleOuter: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircleInner: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  floatingBadge: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textGroup: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  eyebrowPill: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 1,
    borderRadius: radius.full,
  },
  eyebrowText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    color: colors.primaryDark,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: fontSize.xl + 1,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
    textAlign: 'center',
    lineHeight: 30,
  },
  description: {
    fontSize: fontSize.sm + 1,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  highlights: {
    backgroundColor: colors.cream,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  highlightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  highlightText: {
    flex: 1,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    color: colors.textPrimary,
    lineHeight: 20,
  },
  footer: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    gap: spacing.md,
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.borderStrong,
  },
  dotActive: {
    width: 24,
    backgroundColor: colors.primary,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  backButton: {
    minWidth: 100,
  },
  nextButton: {
    flex: 1,
  },
});
