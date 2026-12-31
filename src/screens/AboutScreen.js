import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  Card,
  ScreenContainer,
  ScreenHeader,
  SectionHeader,
} from '../components';
import { APP_CONFIG } from '../constants';
import { OFFICIAL_RESOURCES } from '../data';
import { useTranslation } from '../hooks';
import { colors, fontSize, fontWeight, layout, radius, spacing } from '../theme';

export function AboutScreen() {
  const { language, t } = useTranslation();
  const ta = t.about;

  async function handleOpenPortal(url) {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert(ta.linkErrorTitle, ta.linkErrorMessage);
      }
    } catch {
      Alert.alert(ta.linkErrorTitle, ta.linkErrorMessage);
    }
  }

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          variant="green"
          eyebrow={ta.eyebrow}
          title={ta.title}
          subtitle={ta.subtitle}
        />

        {/* App Metadata */}
        <Card variant="elevated" style={styles.metaCard}>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>{ta.versionLabel}</Text>
            <Text style={styles.metaValue}>{APP_CONFIG.version}</Text>
          </View>
          <View style={[styles.metaRow, styles.dividerTop]}>
            <Text style={styles.metaLabel}>{ta.stackLabel}</Text>
            <Text style={styles.metaValue}>{ta.stackValue}</Text>
          </View>
        </Card>

        {/* Non-Government-Affiliation Disclaimer */}
        <View style={styles.section}>
          <SectionHeader title={ta.nonGovTitle} />
          <Card variant="cream" style={styles.warningCard}>
            <View style={styles.iconTitleRow}>
              <Ionicons
                name="shield-outline"
                size={19}
                color={colors.warning}
              />
              <Text style={styles.warningTitle}>{ta.nonGovTitle}</Text>
            </View>
            <Text style={styles.bodyText}>{ta.nonGovBody}</Text>
          </Card>
        </View>

        {/* Sample Data Notice */}
        <View style={styles.section}>
          <SectionHeader title={ta.sampleTitle} />
          <Card variant="elevated" style={styles.card}>
            <Text style={styles.bodyText}>{ta.sampleBody}</Text>
          </Card>
        </View>

        {/* Privacy & Local Storage Info */}
        <View style={styles.section}>
          <SectionHeader title={ta.privacyTitle} />
          <Card variant="accent" style={styles.card}>
            {ta.privacyPoints.map((point, idx) => (
              <View key={idx} style={styles.pointRow}>
                <Ionicons
                  name="checkmark-circle"
                  size={18}
                  color={colors.primary}
                  style={styles.pointIcon}
                />
                <Text style={styles.pointText}>{point}</Text>
              </View>
            ))}
          </Card>
        </View>

        {/* Official Government Sources */}
        <View style={styles.section}>
          <SectionHeader title={ta.officialTitle} />
          <Text style={styles.sectionHint}>{ta.officialHint}</Text>
          <Card variant="elevated" style={styles.portalList}>
            {OFFICIAL_RESOURCES.map((resource, idx) => (
              <TouchableOpacity
                key={resource.id}
                activeOpacity={0.75}
                onPress={() => handleOpenPortal(resource.url)}
                style={[styles.portalRow, idx > 0 && styles.dividerTop]}
              >
                <View style={styles.portalIconWrap}>
                  <Ionicons
                    name={resource.icon}
                    size={19}
                    color={colors.primary}
                  />
                </View>
                <View style={styles.portalCopy}>
                  <Text style={styles.portalTitle}>
                    {resource.title[language] || resource.title.en}
                  </Text>
                  <Text style={styles.portalSubtitle} numberOfLines={2}>
                    {resource.subtitle[language] || resource.subtitle.en}
                  </Text>
                  <Text style={styles.portalUrl} numberOfLines={1}>
                    {resource.url}
                  </Text>
                </View>
                <Ionicons
                  name="open-outline"
                  size={17}
                  color={colors.primary}
                />
              </TouchableOpacity>
            ))}
          </Card>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingVertical: spacing.md,
    paddingBottom: spacing.xl,
    gap: layout.sectionGap,
  },
  metaCard: {
    gap: spacing.sm + 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  dividerTop: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm + 2,
  },
  metaLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: fontWeight.medium,
  },
  metaValue: {
    fontSize: fontSize.sm,
    color: colors.textPrimary,
    fontWeight: fontWeight.bold,
  },
  section: {
    gap: layout.itemGap,
  },
  sectionHint: {
    fontSize: fontSize.xs + 1,
    color: colors.textSecondary,
    marginTop: -spacing.xs,
    lineHeight: 19,
  },
  warningCard: {
    backgroundColor: colors.warningLight,
    gap: spacing.xs + 2,
  },
  iconTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  warningTitle: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
    flex: 1,
  },
  card: {
    gap: spacing.sm,
  },
  bodyText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 21,
  },
  pointRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  pointIcon: {
    marginTop: 1,
  },
  pointText: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.textPrimary,
    lineHeight: 20,
  },
  portalList: {
    gap: spacing.sm + 4,
  },
  portalRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm + 2,
  },
  portalIconWrap: {
    width: 38,
    height: 38,
    borderRadius: radius.md,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  portalCopy: {
    flex: 1,
    gap: 2,
  },
  portalTitle: {
    fontSize: fontSize.sm + 1,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
  },
  portalSubtitle: {
    fontSize: fontSize.xs + 1,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  portalUrl: {
    fontSize: fontSize.xs,
    color: colors.primary,
    fontWeight: fontWeight.semibold,
    marginTop: 1,
  },
});
