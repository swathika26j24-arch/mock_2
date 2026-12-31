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
  ScreenLinkCard,
  SectionHeader,
} from '../components';
import { OFFICIAL_RESOURCES } from '../data';
import { useTranslation } from '../hooks';
import { ROUTES } from '../navigation/routes';
import { colors, fontSize, fontWeight, layout, radius, spacing } from '../theme';

export function HelpScreen({ navigation }) {
  const { language, t } = useTranslation();
  const th = t.help;

  async function handleOpenPortal(url) {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert(th.linkErrorTitle, th.linkErrorMessage);
      }
    } catch {
      Alert.alert(th.linkErrorTitle, th.linkErrorMessage);
    }
  }

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          variant="surface"
          eyebrow={th.eyebrow}
          title={th.title}
          subtitle={th.subtitle}
        />

        {/* Non-Government-Affiliation Disclaimer */}
        <Card variant="cream" style={styles.disclaimerCard}>
          <View style={styles.iconTitleRow}>
            <Ionicons
              name="alert-circle-outline"
              size={19}
              color={colors.warning}
            />
            <Text style={styles.disclaimerTitle}>{th.nonGovTitle}</Text>
          </View>
          <Text style={styles.disclaimerBody}>{th.nonGovBody}</Text>
        </Card>

        {/* Navigation Links to FAQs & About */}
        <View style={styles.section}>
          <SectionHeader title={th.exploreTitle} />
          <View style={styles.list}>
            <ScreenLinkCard
              icon="chatbubbles-outline"
              title={th.faqsLinkTitle}
              subtitle={th.faqsLinkSubtitle}
              onPress={() => navigation.navigate(ROUTES.FAQS)}
            />
            <ScreenLinkCard
              icon="information-circle-outline"
              title={th.aboutLinkTitle}
              subtitle={th.aboutLinkSubtitle}
              onPress={() => navigation.navigate(ROUTES.ABOUT)}
            />
          </View>
        </View>

        {/* Privacy Snapshot */}
        <Card variant="accent" style={styles.privacyCard}>
          <View style={styles.iconTitleRow}>
            <Ionicons
              name="shield-checkmark-outline"
              size={19}
              color={colors.primary}
            />
            <Text style={styles.privacyTitle}>{th.privacySummaryTitle}</Text>
          </View>
          <Text style={styles.privacyBody}>{th.privacySummaryBody}</Text>
        </Card>

        {/* Official Government Portals */}
        <View style={styles.section}>
          <SectionHeader title={th.officialTitle} />
          <Text style={styles.sectionHint}>{th.officialHint}</Text>
          <Card variant="elevated" style={styles.portalListCard}>
            {OFFICIAL_RESOURCES.slice(0, 4).map((resource, idx) => (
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

        {/* Quick Questions */}
        <View style={styles.section}>
          <SectionHeader
            title={th.faqSection}
            actionLabel={t.nav.faqsHeader}
            onAction={() => navigation.navigate(ROUTES.FAQS)}
          />
          <View style={styles.list}>
            {th.faqs.map((item, idx) => (
              <Card key={idx} variant="elevated" style={styles.faqCard}>
                <Text style={styles.question}>{item.q}</Text>
                <Text style={styles.answer}>{item.a}</Text>
              </Card>
            ))}
          </View>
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
  disclaimerCard: {
    backgroundColor: colors.warningLight,
    gap: spacing.xs + 2,
  },
  privacyCard: {
    gap: spacing.xs + 2,
  },
  iconTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  disclaimerTitle: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
  },
  disclaimerBody: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  privacyTitle: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: colors.primaryDark,
  },
  privacyBody: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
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
  list: {
    gap: layout.itemGap,
  },
  portalListCard: {
    gap: spacing.sm + 2,
  },
  portalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm + 2,
  },
  dividerTop: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm + 2,
  },
  portalIconWrap: {
    width: 38,
    height: 38,
    borderRadius: radius.md,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  portalCopy: {
    flex: 1,
    gap: 1,
  },
  portalTitle: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
  },
  portalUrl: {
    fontSize: fontSize.xs,
    color: colors.primary,
    fontWeight: fontWeight.medium,
  },
  faqCard: {
    gap: spacing.xs + 2,
  },
  question: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
    lineHeight: 22,
  },
  answer: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});
