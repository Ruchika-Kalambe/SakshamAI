import type { LearningLesson } from '@/types';

export const LESSONS: LearningLesson[] = [
  {
    id: 'lesson-emergency-fund',
    topic: 'Emergency Fund',
    category: 'Savings',
    title: 'What is an Emergency Fund?',
    beginnerExplanation:
      'Emergency money is money you keep separately for sudden needs. If someone gets sick, or your work stops, or something breaks and needs repair — this money helps you. You do not use it for daily spending. You keep it safe in a different bank account.',
    intermediateExplanation:
      'An emergency fund is money kept aside to handle unexpected essential expenses without taking a loan. It should cover 3-6 months of your basic expenses. Keep it in a separate, easily accessible account. Use it only for genuine emergencies like medical needs, urgent repairs, or loss of income.',
    advancedExplanation:
      'An emergency fund is a liquid reserve designed to cover essential expenses during unexpected income disruption or financial emergencies. It should ideally cover 3-6 months of essential living expenses. The fund should be kept in a high-liquidity instrument like a savings account or liquid fund. It serves as self-insurance against income volatility, reducing the need to liquidate long-term investments or take high-cost debt during crises.',
    example:
      'Sita earns ₹12,000/month. Her basic expenses are ₹8,000. She keeps ₹24,000 (3 months of expenses) in a separate bank account as her emergency fund.',
    question: 'Did you understand what an emergency fund is?',
  },
  {
    id: 'lesson-saving',
    topic: 'Saving',
    category: 'Savings',
    title: 'How to Start Saving',
    beginnerExplanation:
      'Saving means keeping some money for later. When you get your income, take out a small amount first and keep it safe. Even ₹100 per week is good. Do not wait to spend everything first. Save first, then spend what is left.',
    intermediateExplanation:
      'Saving is the practice of setting aside a portion of your income for future use. A good rule is to save at least 10-20% of your income each month. Automate your savings by setting up a recurring transfer to a separate account. This ensures you save consistently without having to think about it.',
    advancedExplanation:
      'Saving is the foundational step of wealth building, involving allocating a portion of current income to future consumption. The recommended savings rate is 20% or more of gross income. Consider the real return (nominal return minus inflation) when choosing savings instruments. High-yield savings accounts, liquid funds, and short-term FDs offer better returns than traditional savings accounts while maintaining liquidity.',
    example:
      'If you earn ₹12,000/month, saving 10% means ₹1,200/month. In one year, you will have ₹14,400 saved.',
    question: 'Did you understand how to start saving?',
  },
  {
    id: 'lesson-budgeting',
    topic: 'Budgeting',
    category: 'Budgeting',
    title: 'Making a Simple Budget',
    beginnerExplanation:
      'A budget is a plan for your money. First, write down how much you earn. Then write down what you spend on: food, rent, school, transport. See what is left. Try to keep some money from what is left. This helps you understand where your money goes.',
    intermediateExplanation:
      'A budget is a monthly plan for your income and expenses. List all sources of income, then categorize expenses into fixed (rent, loan EMIs) and variable (food, entertainment). Use the 50-30-20 rule: 50% for needs, 30% for wants, 20% for savings. Review and adjust your budget monthly.',
    advancedExplanation:
      'Budgeting is the systematic allocation of income across expense categories and savings goals. The 50-30-20 framework (needs/wants/savings) is a starting point; adjust based on your financial goals and life stage. Track expenses using categories, identify discretionary spending to optimize, and ensure your savings rate aligns with your long-term financial objectives. Use zero-based budgeting for more precise control.',
    example:
      'Income: ₹12,000. Needs (₹6,000): rent, food, school. Wants (₹3,600): phone, outings. Savings (₹2,400): bank deposit.',
    question: 'Did you understand how to make a budget?',
  },
  {
    id: 'lesson-banking',
    topic: 'Banking',
    category: 'Banking',
    title: 'Opening a Bank Account',
    beginnerExplanation:
      'A bank account keeps your money safe. You can open a zero-balance account with just your Aadhaar card and phone number. With a bank account, you get a card to take out money and you can use phone apps to send money to others.',
    intermediateExplanation:
      'A bank account provides a secure way to store money, receive payments, and make transactions. PM Jan Dhan Yojana offers zero-balance accounts with a RuPay debit card, accident insurance, and overdraft facility. You need Aadhaar card, a photograph, and a mobile number to open an account.',
    advancedExplanation:
      'A bank account is the foundation of financial inclusion, providing access to formal banking services including deposits, payments, credit, and insurance. PMJDY accounts come with bundled benefits: RuPay card with accident cover, overdraft after 6 months of satisfactory operation, and access to other government schemes. Consider account types (savings, current, salary) based on your needs, and evaluate digital banking features for convenience.',
    example:
      'Sita took her Aadhaar card to a nearby bank. She opened a PMJDY zero-balance account and received a RuPay debit card the same day.',
    question: 'Did you understand how to open a bank account?',
  },
  {
    id: 'lesson-insurance',
    topic: 'Insurance',
    category: 'Insurance',
    title: 'What is Insurance?',
    beginnerExplanation:
      'Insurance is like a safety net. You pay a small amount every year. If something bad happens, the insurance company pays you a bigger amount. This protects your family from big money problems. Government schemes offer very cheap insurance.',
    intermediateExplanation:
      'Insurance is a financial product that protects you against specific risks. You pay a premium (a small amount) regularly, and the insurer pays a large sum if an insured event occurs. PMJJBY offers ₹2 lakh life cover for ₹436/year. PMSBY offers ₹2 lakh accident cover for ₹20/year. These are among the cheapest insurance options available.',
    advancedExplanation:
      'Insurance is a risk-transfer mechanism where you pay a premium to shift specific financial risks to an insurer. Key concepts: coverage amount, premium, deductible, exclusions, and claim process. Government schemes (PMJJBY, PMSBY) offer term insurance and accident cover at subsidized rates. Evaluate your insurance needs based on dependents, liabilities, and income replacement requirements. Avoid mixing insurance with investment — pure term plans offer the best value.',
    example:
      'Sita pays ₹436/year for PMJJBY life insurance. If something happens to her, her family gets ₹2,00,000.',
    question: 'Did you understand what insurance is?',
  },
  {
    id: 'lesson-fraud',
    topic: 'Fraud Prevention',
    category: 'Fraud Prevention',
    title: 'Spotting Financial Scams',
    beginnerExplanation:
      'Some people try to steal your money by telling lies. They may say you won a prize but ask you to pay a fee first. Or they may call and say they are from the bank and ask for your PIN. Never share your PIN or OTP with anyone. If someone says you must pay to get a prize, it is a scam.',
    intermediateExplanation:
      'Financial fraud involves tricking people into giving away money or personal information. Common scams: prize scams (pay a fee to claim a prize), phishing (fake messages asking for banking details), OTP fraud (asking for your OTP to "verify"), and pyramid schemes. Never share your OTP, PIN, or passwords. Never pay money to receive money. If an offer seems too good to be true, it is probably a scam.',
    advancedExplanation:
      'Financial fraud exploits psychological manipulation and information asymmetry. Key fraud categories: advance-fee fraud, phishing/social engineering, identity theft, investment fraud, and UPI fraud. Defensive measures: two-factor authentication, transaction alerts, verifying URLs before entering credentials, never sharing OTPs, and reporting suspicious activity to the cybercrime helpline (1930). Understand social engineering tactics (urgency, authority, scarcity) to recognize and resist manipulation attempts.',
    example:
      'Sita got a message: "You won ₹50,000! Send ₹2,000 processing fee." She knew this was a scam and deleted it.',
    question: 'Did you understand how to spot a scam?',
  },
];
