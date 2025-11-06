import { Settlement } from '@types/settlement.types';
import { EligibilityResponse } from '@types/eligibility.types';
import { UserProfile } from '@types/user.types';
import { mockQuestions } from '@data/mockQuestions';
import { formatDate } from './formatDate';

export function generateClaimLetter(
  settlement: Settlement,
  userProfile: UserProfile,
  responses: EligibilityResponse[]
): string {
  const today = formatDate(new Date());

  let letterBody = '';

  switch (settlement.category) {
    case 'PPI':
      letterBody = generatePPILetter(settlement, userProfile, responses);
      break;
    case 'AIRLINE_COMPENSATION':
      letterBody = generateFlightLetter(settlement, userProfile, responses);
      break;
    case 'ENERGY_REFUNDS':
      letterBody = generateEnergyLetter(settlement, userProfile, responses);
      break;
    case 'MISSOLD_MORTGAGES':
      letterBody = generateMortgageLetter(settlement, userProfile, responses);
      break;
    case 'CONSUMER_CLASS_ACTIONS':
      letterBody = generateConsumerLetter(settlement, userProfile, responses);
      break;
    default:
      letterBody = generateDefaultLetter(settlement, userProfile);
  }

  return `${userProfile.address?.line1 || 'Your Address Line 1'}
${userProfile.address?.line2 || 'Your Address Line 2'}
${userProfile.address?.city || 'City'}, ${userProfile.address?.postcode || 'Postcode'}

${today}

${letterBody}`;
}

function generatePPILetter(
  settlement: Settlement,
  userProfile: UserProfile,
  responses: EligibilityResponse[]
): string {
  const dateQuestion = responses.find(r => r.questionId === 'ppi-q2');
  const mandatoryQuestion = responses.find(r => r.questionId === 'ppi-q3');

  return `Dear Sir or Madam,

COMPLAINT REGARDING MIS-SOLD PAYMENT PROTECTION INSURANCE (PPI)

I am writing to lodge a formal complaint regarding Payment Protection Insurance (PPI) that was attached to my loan/credit card/mortgage with your institution.

Policy Details:
- Name: ${userProfile.firstName} ${userProfile.lastName}
- Date of Policy: ${dateQuestion?.answer ? formatDate(dateQuestion.answer as string) : '[Date Not Provided]'}
- Was informed mandatory: ${mandatoryQuestion?.answer === 'mandatory' ? 'Yes' : 'No'}

I was ${mandatoryQuestion?.answer === 'mandatory' ? 'informed that PPI was mandatory' : 'not adequately informed about the optional nature of PPI'}, and the insurance was included without my genuine consent or against my interests.

I am entitled to compensation for the premiums paid, plus interest, as the PPI was mis-sold in breach of FCA regulations.

I request that you:
1. Acknowledge receipt of this complaint
2. Assess my claim within 8 weeks
3. Pay compensation for the PPI premium plus statutory interest

I look forward to your response within 14 days.

Yours faithfully,
${userProfile.firstName} ${userProfile.lastName}`;
}

function generateFlightLetter(
  settlement: Settlement,
  userProfile: UserProfile,
  responses: EligibilityResponse[]
): string {
  const dateQuestion = responses.find(r => r.questionId === 'flight-q1');
  const incidentQuestion = responses.find(r => r.questionId === 'flight-q2');

  return `Dear Sir or Madam,

FLIGHT COMPENSATION CLAIM - EU REGULATION 261/2004

I am writing to claim compensation for flight disruption under EU Regulation 261/2004.

Flight Details:
- Passenger Name: ${userProfile.firstName} ${userProfile.lastName}
- Flight Date: ${dateQuestion?.answer ? formatDate(dateQuestion.answer as string) : '[Flight Date]'}
- Issue: ${incidentQuestion?.answer === 'delayed' ? 'Delayed by 3+ hours' : incidentQuestion?.answer === 'cancelled' ? 'Cancelled' : 'Overbooked/Denied Boarding'}

Under EU261/2004, I am entitled to compensation up to £520 depending on flight distance and cause.

The flight disruption caused me significant inconvenience and losses. I am claiming compensation in accordance with the regulation.

Please provide:
1. Confirmation of compensation amount
2. Details of how compensation will be paid
3. Timeline for payment

I look forward to your prompt response.

Yours faithfully,
${userProfile.firstName} ${userProfile.lastName}`;
}

function generateEnergyLetter(
  settlement: Settlement,
  userProfile: UserProfile,
  responses: EligibilityResponse[]
): string {
  const overchargeQuestion = responses.find(r => r.questionId === 'energy-q3');
  const amountQuestion = responses.find(r => r.questionId === 'energy-q4');

  return `Dear Sir or Madam,

COMPLAINT AND CLAIM FOR ENERGY BILLING OVERCHARGE REFUND

I am writing to lodge a complaint regarding overbilling on my energy account with your company.

Account Details:
- Account Holder: ${userProfile.firstName} ${userProfile.lastName}
- Address: ${userProfile.address?.line1}, ${userProfile.address?.city}

I have identified billing discrepancies on my account resulting in overpayment totaling approximately £${amountQuestion?.answer || '[Amount]'}.

These errors appear to stem from:
- Incorrect meter readings
- Tariff application errors
- Unjustified exit fees

I request:
1. Full investigation of my account billing
2. Refund of overcharged amounts plus interest
3. Correction of meter readings and tariff application
4. Written explanation of errors

I expect a response within 20 working days as per industry standards.

Yours faithfully,
${userProfile.firstName} ${userProfile.lastName}`;
}

function generateMortgageLetter(
  settlement: Settlement,
  userProfile: UserProfile,
  responses: EligibilityResponse[]
): string {
  return `Dear Sir or Madam,

COMPLAINT REGARDING MIS-SOLD MORTGAGE - COMPENSATION CLAIM

I am writing to lodge a formal complaint regarding my mortgage with your institution, which I believe was mis-sold.

Mortgage Details:
- Borrower: ${userProfile.firstName} ${userProfile.lastName}
- Address: ${userProfile.address?.line1}, ${userProfile.address?.city}

My mortgage was unsuitable for my circumstances because:
- I was not provided adequate advice on repayment strategy
- The mortgage terms were not explained clearly
- The risks were not adequately disclosed

I am entitled to compensation for losses incurred due to this mis-sale.

Please:
1. Conduct a full review of my mortgage sale
2. Assess my compensation claim
3. Provide details of compensation payable

I await your detailed response within 8 weeks.

Yours faithfully,
${userProfile.firstName} ${userProfile.lastName}`;
}

function generateConsumerLetter(
  settlement: Settlement,
  userProfile: UserProfile,
  responses: EligibilityResponse[]
): string {
  const companyQuestion = responses.find(r => r.questionId === 'consumer-q2');

  return `Dear Sir or Madam,

NOTICE OF CLASS ACTION CLAIM - CONSUMER PROTECTION

I am writing to notify you that I wish to join the class action against ${companyQuestion?.answer || '[Company Name]'} for consumer protection violations.

Claimant Details:
- Name: ${userProfile.firstName} ${userProfile.lastName}
- Address: ${userProfile.address?.line1}, ${userProfile.address?.city}, ${userProfile.address?.postcode}

I have been affected by the alleged breaches of consumer law, data protection regulations, or product liability issues identified in the ongoing class action.

I confirm:
1. I have suffered loss/damage as a result
2. I wish to be included in the settlement
3. I authorize representation in this matter

Please acknowledge this notice and provide:
- Claim form
- Evidence of losses
- Settlement terms
- Timeline for distribution

I look forward to your response.

Yours faithfully,
${userProfile.firstName} ${userProfile.lastName}`;
}

function generateDefaultLetter(
  settlement: Settlement,
  userProfile: UserProfile
): string {
  return `Dear Sir or Madam,

COMPENSATION CLAIM - ${settlement.name.toUpperCase()}

I am writing to submit a claim for compensation under the ${settlement.name} scheme.

Claimant Details:
- Name: ${userProfile.firstName} ${userProfile.lastName}
- Address: ${userProfile.address?.line1}, ${userProfile.address?.city}, ${userProfile.address?.postcode}

I believe I am eligible for compensation under this scheme based on the criteria outlined.

Please provide:
1. Confirmation of eligibility
2. Details of compensation amount
3. Claims procedure and timeline
4. Documentation required

I look forward to your response.

Yours faithfully,
${userProfile.firstName} ${userProfile.lastName}`;
}
