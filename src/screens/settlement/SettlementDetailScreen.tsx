import React from 'react';
import { View, ScrollView, StyleSheet, Text } from 'react-native';
import { SettlementDetailScreenProps } from '@types/navigation.types';
import { Header } from '@components/common/Header';
import { Button } from '@components/common/Button';
import { mockSettlements } from '@data/mockSettlements';
import { COLORS } from '@constants/colors';
import { SPACING } from '@constants/spacing';
import { formatCurrency } from '@utils/formatCurrency';

const SettlementDetailScreen: React.FC<SettlementDetailScreenProps> = ({
  route,
  navigation,
}) => {
  const { settlementId } = route.params;
  const settlement = mockSettlements.find(s => s.id === settlementId);

  if (!settlement) {
    return (
      <View style={styles.container}>
        <Header title="Settlement not found" showBack={true} />
      </View>
    );
  }

  const handleStartClaim = () => {
    navigation.navigate('EligibilityChecker', { settlementId });
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.neutral[50],
    },
    content: {
      padding: SPACING.lg,
      paddingTop: SPACING.xl,
    },
    icon: {
      fontSize: 64,
      marginBottom: SPACING.lg,
      textAlign: 'center',
    },
    name: {
      fontSize: 24,
      fontWeight: '700',
      color: COLORS.neutral[900],
      marginBottom: SPACING.sm,
    },
    description: {
      fontSize: 14,
      color: COLORS.neutral[700],
      lineHeight: 20,
      marginBottom: SPACING.xl,
    },
    section: {
      marginBottom: SPACING.xl,
    },
    sectionLabel: {
      fontSize: 12,
      fontWeight: '600',
      color: COLORS.neutral[500],
      marginBottom: SPACING.sm,
      textTransform: 'uppercase',
    },
    sectionValue: {
      fontSize: 16,
      fontWeight: '600',
      color: COLORS.neutral[900],
    },
    payoutValue: {
      fontSize: 20,
      fontWeight: '700',
      color: COLORS.success,
    },
    button: {
      marginTop: SPACING.xl,
    },
  });

  return (
    <View style={styles.container}>
      <Header title={settlement.name} showBack={true} />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.icon}>{settlement.icon}</Text>
        <Text style={styles.name}>{settlement.name}</Text>
        <Text style={styles.description}>{settlement.description}</Text>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Estimated Payout</Text>
          <Text style={styles.payoutValue}>
            {formatCurrency(settlement.estimatedPayoutRange.min)} - {formatCurrency(settlement.estimatedPayoutRange.max)}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Difficulty Level</Text>
          <Text style={styles.sectionValue}>
            {settlement.difficulty.charAt(0).toUpperCase() + settlement.difficulty.slice(1)}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Processing Time</Text>
          <Text style={styles.sectionValue}>{settlement.averageProcessingTime}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Success Rate</Text>
          <Text style={styles.sectionValue}>{settlement.successRate}% of claims approved</Text>
        </View>

        {settlement.deadline && (
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Deadline</Text>
            <Text style={styles.sectionValue}>{settlement.deadline}</Text>
          </View>
        )}

        <Button
          variant="primary"
          size="lg"
          onPress={handleStartClaim}
          style={styles.button}
        >
          Check Eligibility
        </Button>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({});

export default SettlementDetailScreen;
