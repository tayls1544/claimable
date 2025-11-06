import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SettlementStackParamList } from '@types/navigation.types';
import { Header } from '@components/common/Header';
import { Button } from '@components/common/Button';
import { COLORS } from '@constants/colors';
import { SPACING } from '@constants/spacing';

type Props = NativeStackScreenProps<SettlementStackParamList, 'ClaimSubmit'>;

const ClaimSubmitScreen: React.FC<Props> = ({ navigation }) => {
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
    icon: {
      fontSize: 64,
      marginBottom: SPACING.lg,
    },
    title: {
      fontSize: 24,
      fontWeight: '700',
      color: COLORS.neutral[900],
      marginBottom: SPACING.md,
      textAlign: 'center',
    },
    text: {
      fontSize: 14,
      color: COLORS.neutral[700],
      textAlign: 'center',
      marginBottom: SPACING.xl,
      lineHeight: 20,
    },
    button: {
      width: '100%',
    },
  });

  return (
    <View style={styles.container}>
      <Header title="Claim Submitted" showBack={false} />
      <View style={styles.content}>
        <Text style={styles.icon}>✅</Text>
        <Text style={styles.title}>Claim Submitted!</Text>
        <Text style={styles.text}>
          Your claim has been saved and submitted. You can track its progress in your Wallet tab.
        </Text>
        <Button
          variant="primary"
          size="lg"
          onPress={() => navigation.navigate('SettlementList')}
          style={styles.button}
        >
          Back to Settlements
        </Button>
      </View>
    </View>
  );
};

export default ClaimSubmitScreen;
