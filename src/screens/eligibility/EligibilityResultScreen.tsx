import React from 'react';
import { View, StyleSheet, Text, ScrollView } from 'react-native';
import { EligibilityResultScreenProps } from '@types/navigation.types';
import { Header } from '@components/common/Header';
import { Button } from '@components/common/Button';
import { Card } from '@components/common/Card';
import { COLORS } from '@constants/colors';
import { SPACING } from '@constants/spacing';
import { formatCurrency } from '@utils/formatCurrency';

const EligibilityResultScreen: React.FC<EligibilityResultScreenProps> = ({
  route,
  navigation,
}) => {
  const { settlementId, estimatedPayout, isEligible } = route.params;

  const handleContinue = () => {
    navigation.navigate('ClaimLetter', { settlementId });
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.neutral[50],
    },
    content: {
      flex: 1,
      padding: SPACING.lg,
      justifyContent: 'space-between',
    },
    resultCard: {
      alignItems: 'center',
      paddingVertical: SPACING.xl,
    },
    resultIcon: {
      fontSize: 48,
      marginBottom: SPACING.md,
    },
    resultTitle: {
      fontSize: 24,
      fontWeight: '700',
      color: isEligible ? COLORS.success : COLORS.error,
      marginBottom: SPACING.md,
      textAlign: 'center',
    },
    resultText: {
      fontSize: 16,
      color: COLORS.neutral[700],
      textAlign: 'center',
      lineHeight: 22,
    },
    payoutSection: {
      marginTop: SPACING.xl,
      borderTopColor: COLORS.neutral[200],
      borderTopWidth: 1,
      paddingTop: SPACING.xl,
    },
    payoutLabel: {
      fontSize: 12,
      color: COLORS.neutral[500],
      textAlign: 'center',
      marginBottom: SPACING.sm,
      textTransform: 'uppercase',
    },
    payoutAmount: {
      fontSize: 32,
      fontWeight: '700',
      color: COLORS.success,
      textAlign: 'center',
    },
    button: {
      marginTop: SPACING.xl,
    },
  });

  return (
    <View style={styles.container}>
      <Header title="Eligibility Result" showBack={true} />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Card elevation={2} style={styles.resultCard}>
          <Text style={styles.resultIcon}>
            {isEligible ? '✅' : '❌'}
          </Text>
          <Text style={styles.resultTitle}>
            {isEligible ? 'Great news!' : 'Not eligible'}
          </Text>
          <Text style={styles.resultText}>
            {isEligible
              ? 'Based on your answers, you appear to be eligible for this settlement.'
              : 'Unfortunately, based on your answers, you may not qualify for this settlement.'}
          </Text>

          {isEligible && (
            <View style={styles.payoutSection}>
              <Text style={styles.payoutLabel}>Your Estimated Payout</Text>
              <Text style={styles.payoutAmount}>
                {formatCurrency(estimatedPayout)}
              </Text>
            </View>
          )}
        </Card>

        {isEligible && (
          <Button
            variant="primary"
            size="lg"
            onPress={handleContinue}
            style={styles.button}
          >
            Continue to Claim
          </Button>
        )}
      </ScrollView>
    </View>
  );
};

export default EligibilityResultScreen;
