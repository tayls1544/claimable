export type SettlementCategory =
  | 'PPI'
  | 'AIRLINE_COMPENSATION'
  | 'ENERGY_REFUNDS'
  | 'MISSOLD_MORTGAGES'
  | 'CONSUMER_CLASS_ACTIONS';

export type SettlementStatus = 'active' | 'expired' | 'coming_soon';

export interface Settlement {
  id: string;
  name: string;
  category: SettlementCategory;
  description: string;
  shortDescription: string;
  icon: string;
  color: string;
  estimatedPayoutRange: {
    min: number;
    max: number;
    currency: 'GBP';
  };
  deadline?: Date | string;
  difficulty: 'easy' | 'medium' | 'complex';
  averageProcessingTime: string;
  eligibilityQuestions: string[];
  status: SettlementStatus;
  popularity: number;
  successRate: number;
}
