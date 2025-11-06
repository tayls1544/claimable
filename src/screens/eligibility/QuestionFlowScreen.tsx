import React, { useState } from 'react';
import { View, StyleSheet, Text, ScrollView } from 'react-native';
import { EligibilityCheckerScreenProps } from '@types/navigation.types';
import { Header } from '@components/common/Header';
import { Button } from '@components/common/Button';
import { Card } from '@components/common/Card';
import { COLORS } from '@constants/colors';
import { SPACING } from '@constants/spacing';
import { mockQuestions } from '@data/mockQuestions';

const QuestionFlowScreen: React.FC<EligibilityCheckerScreenProps> = ({
  route,
  navigation,
}) => {
  const { settlementId } = route.params;
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});

  const settlementQuestions = mockQuestions.filter(q => q.settlementId === settlementId);
  const currentQuestion = settlementQuestions[currentQuestionIndex];

  const progress = ((currentQuestionIndex + 1) / settlementQuestions.length) * 100;

  const handleAnswer = (value: any) => {
    setAnswers({
      ...answers,
      [currentQuestion.id]: value,
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < settlementQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      navigation.navigate('EligibilityResult', {
        settlementId,
        estimatedPayout: 2500,
        isEligible: true,
      });
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    } else {
      navigation.goBack();
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.neutral[50],
    },
    progress: {
      height: 4,
      backgroundColor: COLORS.neutral[200],
      width: `${progress}%`,
      backgroundColor: COLORS.primary[600],
    },
    content: {
      flex: 1,
      padding: SPACING.lg,
      justifyContent: 'space-between',
    },
    question: {
      fontSize: 18,
      fontWeight: '700',
      color: COLORS.neutral[900],
      marginBottom: SPACING.md,
    },
    helpText: {
      fontSize: 12,
      color: COLORS.neutral[500],
      marginBottom: SPACING.md,
    },
    counter: {
      fontSize: 12,
      color: COLORS.neutral[500],
      marginBottom: SPACING.lg,
    },
    buttonGroup: {
      gap: SPACING.md,
    },
  });

  if (!currentQuestion) {
    return (
      <View style={styles.container}>
        <Header title="Loading..." showBack={true} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="Eligibility Check" showBack={true} />
      <View style={styles.progress} />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View>
          <Text style={styles.counter}>
            Question {currentQuestionIndex + 1} of {settlementQuestions.length}
          </Text>
          <Text style={styles.question}>{currentQuestion.questionText}</Text>
          {currentQuestion.helpText && (
            <Text style={styles.helpText}>{currentQuestion.helpText}</Text>
          )}
          <Card elevation={1} style={{ marginTop: SPACING.md }}>
            <Text style={{ color: COLORS.neutral[500] }}>
              Question rendering will be implemented in full version
            </Text>
          </Card>
        </View>

        <View style={styles.buttonGroup}>
          <Button
            variant="secondary"
            size="lg"
            onPress={handleBack}
          >
            Back
          </Button>
          <Button
            variant="primary"
            size="lg"
            onPress={handleNext}
          >
            {currentQuestionIndex === settlementQuestions.length - 1 ? 'See Results' : 'Next'}
          </Button>
        </View>
      </ScrollView>
    </View>
  );
};

export default QuestionFlowScreen;
