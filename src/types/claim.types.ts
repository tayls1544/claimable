import { Settlement } from './settlement.types';
import { EligibilityResponse } from './eligibility.types';

export type ClaimStatus =
  | 'draft'
  | 'ready_to_submit'
  | 'submitted'
  | 'under_review'
  | 'approved'
  | 'rejected'
  | 'paid';

export interface ClaimTimelineEvent {
  id: string;
  date: Date | string;
  status: ClaimStatus;
  title: string;
  description: string;
  isCompleted: boolean;
}

export interface Claim {
  id: string;
  userId: string;
  settlementId: string;
  settlement: Settlement;
  status: ClaimStatus;
  createdAt: Date | string;
  updatedAt: Date | string;
  estimatedPayout: number;
  eligibilityAnswers: EligibilityResponse[];
  claimLetter: string;
  timeline: ClaimTimelineEvent[];
}
