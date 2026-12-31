import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  Card,
  ScreenContainer,
  ScreenHeader,
  SectionHeader,
} from '../components';
import { useTranslation } from '../hooks';
import { colors, fontSize, fontWeight, layout, spacing } from '../theme';

export function HelpScreen() {
  const { t } = useTranslation();
  const th = t.help;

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

        <Card variant="cream" style={styles.noticeCard}>
          <View style={styles.noticeHeader}>
            <Ionicons
              name="information-circle-outline"
              size={18}
              color={colors.warning}
            />
            <Text style={styles.noticeTitle}>{th.disclaimerTitle}</Text>
          </View>
          <Text style={styles.noticeBody}>{th.disclaimerBody}</Text>
        </Card>

        <View style={styles.section}>
          <SectionHeader title={th.faqSection} />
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
  noticeCard: {
    backgroundColor: colors.warningLight,
    gap: spacing.xs + 2,
  },
  noticeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  noticeTitle: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
  },
  noticeBody: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  section: {
    gap: layout.itemGap,
  },
  list: {
    gap: layout.itemGap,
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
