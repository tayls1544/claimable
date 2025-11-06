import { EligibilityResponse } from '@types/eligibility.types';
import { mockSettlements } from '@data/mockSettlements';
import { mockQuestions } from '@data/mockQuestions';

export function calculatePayout(
  settlementId: string,
  responses: EligibilityResponse[]
): number {
  const settlement = mockSettlements.find(s => s.id === settlementId);
  if (!settlement) return 0;

  let estimatedPayout = settlement.estimatedPayoutRange.min;
  const range = settlement.estimatedPayoutRange.max - settlement.estimatedPayoutRange.min;

  // Calculate based on responses
  for (const response of responses) {
    const question = mockQuestions.find(q => q.id === response.questionId);
    if (!question?.options) continue;

    const option = question.options.find(
      opt => opt.value === response.answer || opt.id === response.answer
    );

    if (option?.impactsPayout) {
      const multiplier = option.impactsPayout / 100;
      estimatedPayout = settlement.estimatedPayoutRange.min + range * multiplier;
    }
  }

  return Math.round(estimatedPayout);
}

export function determineEligibility(
  settlementId: string,
  responses: EligibilityResponse[]
): { isEligible: boolean; confidenceScore: number; reasons: string[] } {
  const settlement = mockSettlements.find(s => s.id === settlementId);
  if (!settlement) {
    return {
      isEligible: false,
      confidenceScore: 0,
      reasons: ['Settlement not found'],
    };
  }

  const reasons: string[] = [];
  let yesCount = 0;
  let requiredAnswered = 0;

  for (const response of responses) {
    const question = mockQuestions.find(q => q.id === response.questionId);
    if (!question) continue;

    if (question.required) requiredAnswered++;

    if (response.answer === true || response.answer === 'yes') {
      yesCount++;
    }

    if (question.options) {
      const selectedOption = question.options.find(
        opt => opt.value === response.answer
      );
      if (selectedOption?.impactsEligibility) {
        reasons.push(`✓ ${question.questionText.replace(/\?$/,'')}`);
      }
    }
  }

  // Simple eligibility logic: if more than 50% of critical answers are 'yes'
  const isEligible = yesCount > 0 && requiredAnswered > 0;
  const confidenceScore = isEligible ? Math.min(90, 70 + (yesCount * 5)) : 30;

  return {
    isEligible,
    confidenceScore,
    reasons: reasons.length > 0 ? reasons : ['You may be eligible for this claim'],
  };
}
