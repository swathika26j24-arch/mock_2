import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import {
  Button,
  Card,
  Input,
  ScreenContainer,
  ScreenHeader,
  ScreenLinkCard,
  SectionHeader,
} from '../components';
import { useTranslation } from '../hooks';
import { ROUTES } from '../navigation/routes';
import { layout, spacing } from '../theme';

export function HomeScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const { t } = useTranslation();

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          variant="green"
          eyebrow={t.home.eyebrow}
          title={t.appName}
          subtitle={t.home.subtitle}
        />

        <Card variant="elevated" style={styles.searchCard}>
          <Input
            placeholder={t.home.searchPlaceholder}
            value={searchQuery}
            onChangeText={setSearchQuery}
            leftIcon="search-outline"
            rightIcon={searchQuery ? 'close-circle' : undefined}
            onRightIconPress={() => setSearchQuery('')}
            returnKeyType="search"
            onSubmitEditing={() =>
              navigation.navigate(ROUTES.SCHEMES, { query: searchQuery })
            }
          />
          <View style={styles.ctaRow}>
            <Button
              title={t.home.checkEligibility}
              leftIcon="checkmark-circle-outline"
              style={styles.ctaBtn}
              onPress={() => navigation.navigate(ROUTES.ELIGIBILITY)}
            />
            <Button
              title={t.home.compare}
              variant="secondary"
              leftIcon="git-compare-outline"
              style={styles.ctaBtn}
              onPress={() => navigation.navigate(ROUTES.COMPARE)}
            />
          </View>
        </Card>

        <View style={styles.section}>
          <SectionHeader
            title={t.home.quickActions}
            actionLabel={t.home.allSchemes}
            onAction={() => navigation.navigate(ROUTES.SCHEMES)}
          />
          <View style={styles.list}>
            <ScreenLinkCard
              icon="list-outline"
              title={t.home.browseTitle}
              subtitle={t.home.browseSubtitle}
              onPress={() => navigation.navigate(ROUTES.SCHEMES)}
            />
            <ScreenLinkCard
              icon="bookmark-outline"
              title={t.home.savedTitle}
              subtitle={t.home.savedSubtitle}
              onPress={() => navigation.navigate(ROUTES.SAVED_SCHEMES)}
            />
            <ScreenLinkCard
              icon="time-outline"
              title={t.home.historyTitle}
              subtitle={t.home.historySubtitle}
              onPress={() => navigation.navigate(ROUTES.HISTORY)}
            />
            <ScreenLinkCard
              icon="help-circle-outline"
              title={t.home.helpTitle}
              subtitle={t.home.helpSubtitle}
              onPress={() => navigation.navigate(ROUTES.HELP)}
            />
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingVertical: spacing.md,
    gap: layout.sectionGap,
  },
  searchCard: {
    gap: spacing.md,
  },
  ctaRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  ctaBtn: {
    flex: 1,
  },
  section: {
    gap: layout.itemGap,
  },
  list: {
    gap: layout.itemGap,
  },
});
