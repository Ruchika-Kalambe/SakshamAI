import type { Recommendation, UserProfile, IntentType } from '@/types';

export function generateRecommendation(
  intent: IntentType,
  profile: UserProfile
): Recommendation | null {
  const income = profile.income || 12000;
  const weeklyTarget = Math.round((income * 0.1) / 4);

  if (intent === 'SAVING' || intent === 'GOAL_PLANNING') {
    return {
      text: `Save ₹${weeklyTarget} this week.`,
      amount: weeklyTarget,
      reasons: [
        `Your monthly income is ₹${income.toLocaleString('en-IN')}`,
        `Your current goal is ${profile.goal}`,
        `${profile.literacy_level === 'beginner' ? 'A small weekly target is easier to follow' : 'Consistent weekly savings build a strong habit'}`,
        `Saving 10% of income is a good starting point`,
      ],
      source: 'Recommendation Engine',
    };
  }

  if (intent === 'BUDGETING') {
    const needs = Math.round(income * 0.5);
    const wants = Math.round(income * 0.3);
    const savings = Math.round(income * 0.2);
    return {
      text: `Use the 50-30-20 rule: ₹${needs.toLocaleString('en-IN')} for needs, ₹${wants.toLocaleString('en-IN')} for wants, ₹${savings.toLocaleString('en-IN')} for savings.`,
      reasons: [
        `Your monthly income is ₹${income.toLocaleString('en-IN')}`,
        '50-30-20 is a simple, proven budgeting rule',
        'This ensures you save while covering all needs',
        `${profile.literacy_level === 'beginner' ? 'Simple rules work best when starting out' : 'Adjust ratios as your situation evolves'}`,
      ],
      source: 'Recommendation Engine',
    };
  }

  if (intent === 'INSURANCE') {
    return {
      text: 'Consider enrolling in PMJJBY (₹436/year) and PMSBY (₹20/year) for basic insurance coverage.',
      reasons: [
        'These are among the cheapest insurance schemes available',
        `Your income of ₹${income.toLocaleString('en-IN')} qualifies for these schemes`,
        'Both require only a savings bank account',
        'Premiums are auto-debited annually — no hassle',
      ],
      source: 'Recommendation Engine',
    };
  }

  if (intent === 'GOVERNMENT_SCHEME') {
    return {
      text: 'Check the Schemes page for government schemes matching your profile.',
      reasons: [
        `Your occupation: ${profile.occupation}`,
        `Your income: ₹${income.toLocaleString('en-IN')}`,
        'Several schemes may be relevant to your situation',
        'Always verify eligibility with official sources',
      ],
      source: 'Recommendation Engine',
    };
  }

  if (intent === 'LOAN') {
    return {
      text: 'Before taking any loan, check if you qualify for PM Mudra Yojana loans at reasonable rates.',
      reasons: [
        `Your occupation: ${profile.occupation}`,
        'Government loan schemes offer better rates than informal lenders',
        'Always borrow only what you can repay',
        'Check the Schemes page for details',
      ],
      source: 'Recommendation Engine',
    };
  }

  if (intent === 'FRAUD_AWARENESS') {
    return {
      text: 'Never share your OTP, PIN, or password. Report suspicious messages to 1930 (cybercrime helpline).',
      reasons: [
        'Legitimate institutions never ask for your PIN or OTP',
        'Never pay money to claim a prize',
        'If an offer seems too good to be true, it probably is',
        'Report fraud attempts to protect others',
      ],
      source: 'Safety Layer',
    };
  }

  return null;
}
