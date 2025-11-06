import { Claim } from '@types/claim.types';
import { mockSettlements } from './mockSettlements';

export const mockClaims: Claim[] = [
  {
    id: 'claim-001',
    userId: 'user-001',
    settlementId: 'ppi-001',
    settlement: mockSettlements[0],
    status: 'submitted',
    createdAt: '2024-10-15',
    updatedAt: '2024-10-20',
    estimatedPayout: 2500,
    eligibilityAnswers: [
      {
        questionId: 'ppi-q1',
        answer: true,
        timestamp: '2024-10-15T10:00:00Z',
      },
      {
        questionId: 'ppi-q2',
        answer: '2005-06-20',
        timestamp: '2024-10-15T10:02:00Z',
      },
      {
        questionId: 'ppi-q3',
        answer: 'mandatory',
        timestamp: '2024-10-15T10:04:00Z',
      },
    ],
    claimLetter: `Dear Sir/Madam,

I am writing to lodge a complaint regarding the Payment Protection Insurance (PPI) that was attached to my loan with your institution...`,
    timeline: [
      {
        id: 'event-1',
        date: '2024-10-15',
        status: 'draft',
        title: 'Claim Created',
        description: 'Your claim form was created',
        isCompleted: true,
      },
      {
        id: 'event-2',
        date: '2024-10-20',
        status: 'submitted',
        title: 'Claim Submitted',
        description: 'Your claim was submitted to the lender',
        isCompleted: true,
      },
      {
        id: 'event-3',
        date: '2024-11-20',
        status: 'under_review',
        title: 'Under Review',
        description: 'Your claim is being reviewed',
        isCompleted: false,
      },
      {
        id: 'event-4',
        date: '2024-12-20',
        status: 'approved',
        title: 'Expected Resolution',
        description: 'Expected decision date',
        isCompleted: false,
      },
    ],
  },
  {
    id: 'claim-002',
    userId: 'user-001',
    settlementId: 'airline-001',
    settlement: mockSettlements[1],
    status: 'ready_to_submit',
    createdAt: '2024-11-03',
    updatedAt: '2024-11-03',
    estimatedPayout: 400,
    eligibilityAnswers: [
      {
        questionId: 'flight-q1',
        answer: '2024-09-15',
        timestamp: '2024-11-03T14:00:00Z',
      },
      {
        questionId: 'flight-q2',
        answer: 'delayed',
        timestamp: '2024-11-03T14:02:00Z',
      },
      {
        questionId: 'flight-q3',
        answer: 'medium',
        timestamp: '2024-11-03T14:04:00Z',
      },
    ],
    claimLetter: `Flight Compensation Claim

Flight Details:
Date: 15 September 2024
Delay: 4 hours

I am submitting a claim for compensation under EU Regulation 261/2004...`,
    timeline: [
      {
        id: 'event-5',
        date: '2024-11-03',
        status: 'draft',
        title: 'Claim Created',
        description: 'Your claim form was created',
        isCompleted: true,
      },
      {
        id: 'event-6',
        date: '2024-11-04',
        status: 'ready_to_submit',
        title: 'Ready to Submit',
        description: 'Your claim is ready for submission',
        isCompleted: true,
      },
      {
        id: 'event-7',
        date: '2024-11-05',
        status: 'submitted',
        title: 'Submit Claim',
        description: 'Submit your claim to the airline',
        isCompleted: false,
      },
    ],
  },
];
