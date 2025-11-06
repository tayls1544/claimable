import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  Pressable,
  FlatList,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SettlementListScreenProps } from '@types/navigation.types';
import { mockSettlements } from '@data/mockSettlements';
import { Card } from '@components/common/Card';
import { Badge } from '@components/common/Badge';
import { COLORS } from '@constants/colors';
import { SPACING } from '@constants/spacing';
import { formatCurrency } from '@utils/formatCurrency';

const SettlementListScreen: React.FC<SettlementListScreenProps> = ({
  navigation,
}) => {
  const insets = useSafeAreaInsets();

  const handleSettlementPress = (settlementId: string) => {
    navigation.navigate('SettlementDetail', { settlementId });
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.neutral[50],
    },
    contentContainer: {
      paddingHorizontal: SPACING.lg,
      paddingVertical: SPACING.lg,
      paddingTop: insets.top + SPACING.lg,
    },
    header: {
      marginBottom: SPACING.xl,
    },
    title: {
      fontSize: 28,
      fontWeight: '700',
      color: COLORS.neutral[900],
      marginBottom: SPACING.sm,
    },
    subtitle: {
      fontSize: 14,
      color: COLORS.neutral[500],
    },
    settlementCard: {
      marginBottom: SPACING.lg,
    },
    cardContent: {
      marginBottom: SPACING.md,
    },
    settlementIcon: {
      fontSize: 32,
      marginBottom: SPACING.sm,
    },
    settlementName: {
      fontSize: 18,
      fontWeight: '700',
      color: COLORS.neutral[900],
      marginBottom: SPACING.xs,
    },
    settlementDescription: {
      fontSize: 13,
      color: COLORS.neutral[600],
      lineHeight: 18,
      marginBottom: SPACING.md,
    },
    badgeRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: SPACING.md,
      gap: SPACING.sm,
    },
    payoutSection: {
      borderTopColor: COLORS.neutral[200],
      borderTopWidth: 1,
      paddingTop: SPACING.md,
      marginTop: SPACING.md,
    },
    payoutLabel: {
      fontSize: 12,
      color: COLORS.neutral[500],
      marginBottom: SPACING.xs,
    },
    payoutRange: {
      fontSize: 18,
      fontWeight: '700',
      color: COLORS.success,
    },
    pressableWrapper: {
      flex: 1,
    },
  });

  const renderSettlement = ({ item }: { item: typeof mockSettlements[0] }) => (
    <Pressable
      style={styles.settlementCard}
      onPress={() => handleSettlementPress(item.id)}
    >
      <Card elevation={2}>
        <View style={styles.cardContent}>
          <Text style={styles.settlementIcon}>{item.icon}</Text>
          <Text style={styles.settlementName}>{item.name}</Text>
          <Text style={styles.settlementDescription}>
            {item.shortDescription}
          </Text>

          <View style={styles.badgeRow}>
            <Badge
              text={item.difficulty === 'easy' ? '⚡ Easy' : item.difficulty === 'medium' ? '⚙️ Medium' : '🔧 Complex'}
              variant={
                item.difficulty === 'easy'
                  ? 'success'
                  : item.difficulty === 'medium'
                    ? 'warning'
                    : 'error'
              }
              size="sm"
            />
            <Badge
              text={`${item.successRate}% success rate`}
              variant="info"
              size="sm"
            />
          </View>

          <View style={styles.payoutSection}>
            <Text style={styles.payoutLabel}>Estimated Payout</Text>
            <Text style={styles.payoutRange}>
              {formatCurrency(item.estimatedPayoutRange.min)} - {formatCurrency(item.estimatedPayoutRange.max)}
            </Text>
          </View>
        </View>
      </Card>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Claimable</Text>
          <Text style={styles.subtitle}>
            Discover unclaimed money you're eligible for
          </Text>
        </View>

        <FlatList
          data={mockSettlements}
          renderItem={renderSettlement}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
};

export default SettlementListScreen;
