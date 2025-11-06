import { EligibilityQuestion } from '@types/eligibility.types';

export const mockQuestions: EligibilityQuestion[] = [
  // PPI Questions
  {
    id: 'ppi-q1',
    settlementId: 'ppi-001',
    questionText: 'Did you have a loan, credit card, or mortgage with PPI?',
    questionType: 'yes_no',
    order: 1,
    required: true,
    helpText: 'PPI was often added to credit products between 1990-2010',
  },
  {
    id: 'ppi-q2',
    settlementId: 'ppi-001',
    questionText: 'When did you take out the product with PPI?',
    questionType: 'date',
    order: 2,
    required: true,
    dependsOn: {
      questionId: 'ppi-q1',
      expectedAnswer: true,
    },
  },
  {
    id: 'ppi-q3',
    settlementId: 'ppi-001',
    questionText: 'Were you told PPI was mandatory?',
    questionType: 'single_choice',
    order: 3,
    required: true,
    options: [
      { id: 'opt1', label: 'Yes, I was told it was required', value: 'mandatory', impactsEligibility: true },
      { id: 'opt2', label: 'No, it was optional', value: 'optional' },
      { id: 'opt3', label: 'I\'m not sure', value: 'unsure' },
    ],
    dependsOn: {
      questionId: 'ppi-q1',
      expectedAnswer: true,
    },
  },
  {
    id: 'ppi-q4',
    settlementId: 'ppi-001',
    questionText: 'Approximately how much did you pay for PPI?',
    questionType: 'currency',
    order: 4,
    required: false,
    helpText: 'This helps estimate your potential refund amount',
    dependsOn: {
      questionId: 'ppi-q1',
      expectedAnswer: true,
    },
  },

  // Flight Questions
  {
    id: 'flight-q1',
    settlementId: 'airline-001',
    questionText: 'When was your flight scheduled to depart?',
    questionType: 'date',
    order: 1,
    required: true,
    helpText: 'Must be within the last 6 years',
  },
  {
    id: 'flight-q2',
    settlementId: 'airline-001',
    questionText: 'What happened to your flight?',
    questionType: 'single_choice',
    order: 2,
    required: true,
    options: [
      { id: 'opt1', label: 'Delayed by 3+ hours', value: 'delayed', impactsEligibility: true, impactsPayout: 100 },
      { id: 'opt2', label: 'Cancelled', value: 'cancelled', impactsEligibility: true, impactsPayout: 100 },
      { id: 'opt3', label: 'Overbooked (denied boarding)', value: 'overbooked', impactsEligibility: true, impactsPayout: 100 },
      { id: 'opt4', label: 'Missed connection', value: 'missed_connection', impactsEligibility: true, impactsPayout: 80 },
    ],
  },
  {
    id: 'flight-q3',
    settlementId: 'airline-001',
    questionText: 'What was the flight distance?',
    questionType: 'single_choice',
    order: 3,
    required: true,
    helpText: 'This determines your compensation amount',
    options: [
      { id: 'opt1', label: 'Short-haul (under 1,500km)', value: 'short', impactsPayout: 42 },
      { id: 'opt2', label: 'Medium-haul (1,500-3,500km)', value: 'medium', impactsPayout: 80 },
      { id: 'opt3', label: 'Long-haul (over 3,500km)', value: 'long', impactsPayout: 100 },
    ],
  },

  // Energy Questions
  {
    id: 'energy-q1',
    settlementId: 'energy-001',
    questionText: 'Do you have an account with a major UK energy supplier?',
    questionType: 'yes_no',
    order: 1,
    required: true,
  },
  {
    id: 'energy-q2',
    settlementId: 'energy-001',
    questionText: 'When did you open your account?',
    questionType: 'date',
    order: 2,
    required: true,
    dependsOn: {
      questionId: 'energy-q1',
      expectedAnswer: true,
    },
  },
  {
    id: 'energy-q3',
    settlementId: 'energy-001',
    questionText: 'Have you noticed billing discrepancies or overpayments?',
    questionType: 'yes_no',
    order: 3,
    required: true,
    dependsOn: {
      questionId: 'energy-q1',
      expectedAnswer: true,
    },
  },
  {
    id: 'energy-q4',
    settlementId: 'energy-001',
    questionText: 'Approximately how much do you think you overpaid?',
    questionType: 'currency',
    order: 4,
    required: false,
    dependsOn: {
      questionId: 'energy-q3',
      expectedAnswer: true,
    },
  },
  {
    id: 'energy-q5',
    settlementId: 'energy-001',
    questionText: 'Do you still have bills or statements?',
    questionType: 'yes_no',
    order: 5,
    required: false,
    helpText: 'These will help support your claim',
  },

  // Consumer Questions
  {
    id: 'consumer-q1',
    settlementId: 'consumer-001',
    questionText: 'Have you been affected by any recent company data breach or recall?',
    questionType: 'yes_no',
    order: 1,
    required: true,
    helpText: 'E.g., data theft, defective products, or unfair pricing',
  },
  {
    id: 'consumer-q2',
    settlementId: 'consumer-001',
    questionText: 'Can you identify the company involved?',
    questionType: 'text',
    order: 2,
    required: true,
    dependsOn: {
      questionId: 'consumer-q1',
      expectedAnswer: true,
    },
  },

  // Mortgage Questions
  {
    id: 'mortgage-q1',
    settlementId: 'mortgage-001',
    questionText: 'Do you currently have or did you have a mortgage?',
    questionType: 'yes_no',
    order: 1,
    required: true,
  },
  {
    id: 'mortgage-q2',
    settlementId: 'mortgage-001',
    questionText: 'When did you take out the mortgage?',
    questionType: 'date',
    order: 2,
    required: true,
    dependsOn: {
      questionId: 'mortgage-q1',
      expectedAnswer: true,
    },
  },
  {
    id: 'mortgage-q3',
    settlementId: 'mortgage-001',
    questionText: 'Was it an interest-only mortgage?',
    questionType: 'yes_no',
    order: 3,
    required: true,
    dependsOn: {
      questionId: 'mortgage-q1',
      expectedAnswer: true,
    },
  },
  {
    id: 'mortgage-q4',
    settlementId: 'mortgage-001',
    questionText: 'Did the lender advise you on a repayment strategy?',
    questionType: 'yes_no',
    order: 4,
    required: true,
    dependsOn: {
      questionId: 'mortgage-q3',
      expectedAnswer: true,
    },
  },
  {
    id: 'mortgage-q5',
    settlementId: 'mortgage-001',
    questionText: 'Was your mortgage self-certified?',
    questionType: 'yes_no',
    order: 5,
    required: true,
    dependsOn: {
      questionId: 'mortgage-q1',
      expectedAnswer: true,
    },
  },
  {
    id: 'mortgage-q6',
    settlementId: 'mortgage-001',
    questionText: 'Do you believe the mortgage was mis-sold?',
    questionType: 'yes_no',
    order: 6,
    required: true,
    helpText: 'You felt misled about terms, risks, or suitability',
    dependsOn: {
      questionId: 'mortgage-q1',
      expectedAnswer: true,
    },
  },
];
