export type QuestionType =
  | 'yes_no'
  | 'single_choice'
  | 'multiple_choice'
  | 'date'
  | 'text'
  | 'number'
  | 'currency';

export interface QuestionOption {
  id: string;
  label: string;
  value: string;
  impactsEligibility?: boolean;
  impactsPayout?: number;
}

export interface Dependency {
  questionId: string;
  expectedAnswer: any;
}

export interface ValidationRule {
  min?: number;
  max?: number;
  pattern?: string;
  required?: boolean;
}

export interface EligibilityQuestion {
  id: string;
  settlementId: string;
  questionText: string;
  questionType: QuestionType;
  order: number;
  required: boolean;
  helpText?: string;
  options?: QuestionOption[];
  validation?: ValidationRule;
  dependsOn?: Dependency;
}

export interface EligibilityResponse {
  questionId: string;
  answer: any;
  timestamp: Date | string;
}

export interface EligibilityResult {
  isEligible: boolean;
  confidenceScore: number;
  estimatedPayout: number;
  reasons: string[];
  nextSteps: string[];
}
