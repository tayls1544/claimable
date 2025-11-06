import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { EligibilityCheckerScreenProps } from '@types/navigation.types';
import { Header } from '@components/common/Header';
import { Button } from '@components/common/Button';
import { COLORS } from '@constants/colors';
import { SPACING } from '@constants/spacing';

const EligibilityCheckerScreen: React.FC<EligibilityCheckerScreenProps> = ({
  route,
  navigation,
}) => {
  const { settlementId } = route.params;

  const handleStartQuestions = () => {
    navigation.navigate('QuestionFlow', { settlementId });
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
    },
    title: {
      fontSize: 24,
      fontWeight: '700',
      color: COLORS.neutral[900],
      marginBottom: SPACING.md,
    },
    description: {
      fontSize: 14,
      color: COLORS.neutral[700],
      lineHeight: 20,
      marginBottom: SPACING.xl,
    },
    button: {
      marginTop: SPACING.xl,
    },
  });

  return (
    <View style={styles.container}>
      <Header title="Eligibility Check" showBack={true} />
      <View style={styles.content}>
        <Text style={styles.title}>Let's check if you're eligible</Text>
        <Text style={styles.description}>
          Answer a few simple questions to find out if you qualify for this settlement. It only takes a few minutes.
        </Text>
        <Button
          variant="primary"
          size="lg"
          onPress={handleStartQuestions}
          style={styles.button}
        >
          Start Questions
        </Button>
      </View>
    </View>
  );
};

export default EligibilityCheckerScreen;
