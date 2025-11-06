import React from 'react';
import { View, StyleSheet, Text, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SettlementStackParamList } from '@types/navigation.types';
import { Header } from '@components/common/Header';
import { Button } from '@components/common/Button';
import { Card } from '@components/common/Card';
import { COLORS } from '@constants/colors';
import { SPACING } from '@constants/spacing';

type Props = NativeStackScreenProps<SettlementStackParamList, 'ClaimLetter'>;

const ClaimLetterScreen: React.FC<Props> = ({ route, navigation }) => {
  const { settlementId } = route.params;

  const sampleLetter = `123 High Street, Flat 2
London, SW1A 1AA

6 November 2025

Dear Sir or Madam,

COMPLAINT REGARDING MIS-SOLD PAYMENT PROTECTION INSURANCE (PPI)

I am writing to lodge a formal complaint regarding Payment Protection Insurance (PPI) that was attached to my loan with your institution.

[Letter content would be auto-generated based on your eligibility answers and personal details]

I request that you:
1. Acknowledge receipt of this complaint
2. Assess my claim within 8 weeks
3. Pay compensation for the PPI premium plus statutory interest

I look forward to your response within 14 days.

Yours faithfully,
John Smith`;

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
    letterCard: {
      flex: 1,
      marginBottom: SPACING.lg,
    },
    letterText: {
      fontSize: 12,
      color: COLORS.neutral[800],
      lineHeight: 18,
      fontFamily: 'Courier New',
    },
    button: {
      marginVertical: SPACING.sm,
    },
  });

  return (
    <View style={styles.container}>
      <Header title="Claim Letter" showBack={true} />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Card elevation={1} style={styles.letterCard}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.letterText}>{sampleLetter}</Text>
          </ScrollView>
        </Card>

        <View>
          <Button
            variant="secondary"
            size="lg"
            onPress={() => navigation.navigate('ClaimReview', { settlementId, claimId: 'new' })}
            style={styles.button}
          >
            Edit Letter
          </Button>
          <Button
            variant="primary"
            size="lg"
            onPress={() => navigation.navigate('ClaimReview', { settlementId, claimId: 'new' })}
            style={styles.button}
          >
            Continue
          </Button>
        </View>
      </ScrollView>
    </View>
  );
};

export default ClaimLetterScreen;
