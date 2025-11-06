import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SettlementStackParamList } from '@types/navigation.types';
import { Header } from '@components/common/Header';
import { Button } from '@components/common/Button';
import { COLORS } from '@constants/colors';
import { SPACING } from '@constants/spacing';

type Props = NativeStackScreenProps<SettlementStackParamList, 'ClaimReview'>;

const ClaimReviewScreen: React.FC<Props> = ({ route, navigation }) => {
  const { settlementId, claimId } = route.params;

  const handleSubmit = () => {
    navigation.navigate('ClaimSubmit', { claimId });
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.neutral[50],
    },
    content: {
      flex: 1,
      padding: SPACING.lg,
      justifyContent: 'center',
      alignItems: 'center',
    },
    text: {
      fontSize: 16,
      color: COLORS.neutral[700],
      marginBottom: SPACING.xl,
    },
    button: {
      width: '100%',
    },
  });

  return (
    <View style={styles.container}>
      <Header title="Review Claim" showBack={true} />
      <View style={styles.content}>
        <Text style={styles.text}>Review your claim before submitting</Text>
        <Button
          variant="primary"
          size="lg"
          onPress={handleSubmit}
          style={styles.button}
        >
          Submit Claim
        </Button>
      </View>
    </View>
  );
};

export default ClaimReviewScreen;
