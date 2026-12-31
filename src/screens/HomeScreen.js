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
import { APP_CONFIG } from '../constants';
import { ROUTES } from '../navigation/routes';
import { layout, spacing } from '../theme';

export function HomeScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          variant="green"
          eyebrow="Welcome to"
          title={APP_CONFIG.name}
          subtitle="Discover schemes, verify eligibility, compare benefits, and follow step-by-step application guides."
        />

        <Card variant="elevated" style={styles.searchCard}>
          <Input
            placeholder="Search schemes by name or category..."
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
              title="Check Eligibility"
              leftIcon="checkmark-circle-outline"
              style={styles.ctaBtn}
              onPress={() => navigation.navigate(ROUTES.ELIGIBILITY)}
            />
            <Button
              title="Compare"
              variant="secondary"
              leftIcon="git-compare-outline"
              style={styles.ctaBtn}
              onPress={() => navigation.navigate(ROUTES.COMPARE)}
            />
          </View>
        </Card>

        <View style={styles.section}>
          <SectionHeader
            title="Quick Actions"
            actionLabel="All schemes"
            onAction={() => navigation.navigate(ROUTES.SCHEMES)}
          />
          <View style={styles.list}>
            <ScreenLinkCard
              icon="list-outline"
              title="Browse Schemes"
              subtitle="Explore available welfare & support schemes"
              onPress={() => navigation.navigate(ROUTES.SCHEMES)}
            />
            <ScreenLinkCard
              icon="bookmark-outline"
              title="Saved Schemes"
              subtitle="Quick access to bookmarked schemes"
              onPress={() => navigation.navigate(ROUTES.SAVED_SCHEMES)}
            />
            <ScreenLinkCard
              icon="time-outline"
              title="History"
              subtitle="Review recently viewed schemes and checks"
              onPress={() => navigation.navigate(ROUTES.HISTORY)}
            />
            <ScreenLinkCard
              icon="help-circle-outline"
              title="Help & Support"
              subtitle="FAQs and guidance on using Kisora"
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
