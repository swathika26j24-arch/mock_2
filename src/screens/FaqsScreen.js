import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  Card,
  FilterChip,
  ScreenContainer,
  ScreenHeader,
} from '../components';
import { useTranslation } from '../hooks';
import { colors, fontSize, fontWeight, layout, spacing } from '../theme';

export function FaqsScreen() {
  const { t } = useTranslation();
  const tf = t.faqs;

  const [category, setCategory] = useState('all');
  const [expandedId, setExpandedId] = useState(tf.items[0]?.id || null);

  const categories = useMemo(
    () => [
      { id: 'all', label: tf.catAll },
      { id: 'general', label: tf.catGeneral },
      { id: 'eligibility', label: tf.catEligibility },
      { id: 'privacy', label: tf.catPrivacy },
      { id: 'reminders', label: tf.catReminders },
    ],
    [tf]
  );

  const visibleItems = useMemo(() => {
    if (category === 'all') return tf.items;
    return tf.items.filter((item) => item.category === category);
  }, [tf.items, category]);

  function handleToggle(id) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          variant="surface"
          eyebrow={tf.eyebrow}
          title={tf.title}
          subtitle={tf.subtitle}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {categories.map((cat) => (
            <FilterChip
              key={cat.id}
              label={cat.label}
              active={category === cat.id}
              onPress={() => setCategory(cat.id)}
            />
          ))}
        </ScrollView>

        <View style={styles.list}>
          {visibleItems.map((item) => {
            const isOpen = expandedId === item.id;
            return (
              <Card key={item.id} variant="elevated" style={styles.faqCard}>
                <TouchableOpacity
                  activeOpacity={0.75}
                  onPress={() => handleToggle(item.id)}
                  style={styles.questionRow}
                  accessibilityRole="button"
                  accessibilityState={{ expanded: isOpen }}
                >
                  <Text style={styles.question}>{item.q}</Text>
                  <Ionicons
                    name={isOpen ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color={colors.primary}
                  />
                </TouchableOpacity>
                {isOpen ? (
                  <Text style={styles.answer}>{item.a}</Text>
                ) : null}
              </Card>
            );
          })}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingVertical: spacing.md,
    paddingBottom: spacing.xl,
    gap: layout.sectionGap - 4,
  },
  chipsRow: {
    gap: spacing.xs + 2,
    paddingRight: spacing.xs,
  },
  list: {
    gap: layout.itemGap,
  },
  faqCard: {
    gap: spacing.sm,
  },
  questionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  question: {
    flex: 1,
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
    lineHeight: 22,
  },
  answer: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 21,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
});
