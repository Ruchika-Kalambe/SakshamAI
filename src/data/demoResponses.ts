import type { LiteracyLevel, Language, IntentType } from '@/types';

interface DemoResponse {
  content: string;
  sources: { title: string; category: string; source: string }[];
}

const responses: Record<string, Record<LiteracyLevel, DemoResponse>> = {
  'what is an emergency fund': {
    beginner: {
      content:
        'Emergency money is money you keep separately for sudden needs like illness, repairs, or loss of work. You do not use it for daily spending. Keep it in a different bank account so you are not tempted to use it. Even ₹2,000 is a good start.',
      sources: [
        { title: 'What is an Emergency Fund', category: 'Emergency Funds', source: 'Demo Knowledge Base' },
      ],
    },
    intermediate: {
      content:
        'An emergency fund is money kept aside to handle unexpected essential expenses without taking a loan. It should ideally cover 3-6 months of your basic expenses. Keep it in a separate, easily accessible account. Use it only for genuine emergencies like medical needs, urgent repairs, or loss of income.',
      sources: [
        { title: 'What is an Emergency Fund', category: 'Emergency Funds', source: 'Demo Knowledge Base' },
      ],
    },
    advanced: {
      content:
        'An emergency fund is a liquid reserve designed to cover essential expenses during unexpected income disruption or financial emergencies. It should ideally cover 3-6 months of essential living expenses. The fund should be kept in a high-liquidity instrument like a savings account or liquid fund. It serves as self-insurance against income volatility, reducing the need to liquidate long-term investments or take high-cost debt during crises.',
      sources: [
        { title: 'What is an Emergency Fund', category: 'Emergency Funds', source: 'Demo Knowledge Base' },
      ],
    },
  },
  'how can i save money': {
    beginner: {
      content:
        'Saving is easy! When you get your income, take out a small amount first and keep it safe. Even ₹100 per week is good. Do not wait to spend everything first. Save first, then spend what is left. Keep your savings in a bank account, not at home.',
      sources: [
        { title: 'How to Start Saving Money', category: 'Savings', source: 'Demo Knowledge Base' },
      ],
    },
    intermediate: {
      content:
        'To save money effectively, start by saving at least 10-20% of your income each month. Automate your savings by setting up a recurring transfer to a separate account. Track your expenses to find areas where you can reduce spending. A simple rule: save first, spend later.',
      sources: [
        { title: 'How to Start Saving Money', category: 'Savings', source: 'Demo Knowledge Base' },
      ],
    },
    advanced: {
      content:
        'Saving is the foundational step of wealth building. Aim to save at least 20% of your gross income. Consider the real return (nominal return minus inflation) when choosing savings instruments. High-yield savings accounts, liquid funds, and short-term FDs offer better returns while maintaining liquidity. Automate savings through systematic investment plans (SIPs) for consistency.',
      sources: [
        { title: 'How to Start Saving Money', category: 'Savings', source: 'Demo Knowledge Base' },
      ],
    },
  },
  'how can i make a budget': {
    beginner: {
      content:
        'A budget is a plan for your money. First, write down how much you earn. Then write down what you spend on: food, rent, school, transport. See what is left. Try to keep some money from what is left. A simple rule: use half for needs, some for wants, and save the rest.',
      sources: [
        { title: 'Creating a Simple Monthly Budget', category: 'Budgeting', source: 'Demo Knowledge Base' },
      ],
    },
    intermediate: {
      content:
        'A budget is a monthly plan for your income and expenses. List all income sources, then categorize expenses into fixed (rent, EMIs) and variable (food, entertainment). Use the 50-30-20 rule: 50% for needs, 30% for wants, 20% for savings. Review and adjust monthly.',
      sources: [
        { title: 'Creating a Simple Monthly Budget', category: 'Budgeting', source: 'Demo Knowledge Base' },
      ],
    },
    advanced: {
      content:
        'Budgeting is the systematic allocation of income across categories and savings goals. The 50-30-20 framework is a starting point; adjust based on your goals and life stage. Use zero-based budgeting for precise control. Track discretionary spending to optimize, and ensure your savings rate aligns with long-term financial objectives.',
      sources: [
        { title: 'Creating a Simple Monthly Budget', category: 'Budgeting', source: 'Demo Knowledge Base' },
      ],
    },
  },
  'what is pmjdy': {
    beginner: {
      content:
        'PM Jan Dhan Yojana is a government scheme that gives you a bank account with zero balance. You get a card to take out money and an insurance cover for accidents. You can open it at any bank with your Aadhaar card.',
      sources: [
        { title: 'Government Schemes for Financial Inclusion', category: 'Government Schemes', source: 'Demo Knowledge Base' },
      ],
    },
    intermediate: {
      content:
        'PM Jan Dhan Yojana (PMJDY) is a national financial inclusion mission providing zero-balance bank accounts with a RuPay debit card, accident insurance cover, and overdraft facility after 6 months. Available to all Indian citizens above 10 years of age.',
      sources: [
        { title: 'Government Schemes for Financial Inclusion', category: 'Government Schemes', source: 'Demo Knowledge Base' },
      ],
    },
    advanced: {
      content:
        'PM Jan Dhan Yojana is a national mission for financial inclusion offering zero-balance accounts with bundled benefits: RuPay card with accident insurance, overdraft facility (₹10,000 after 6 months of satisfactory operation), and access to other government schemes. It serves as the entry point to the formal banking system for unbanked populations.',
      sources: [
        { title: 'Government Schemes for Financial Inclusion', category: 'Government Schemes', source: 'Demo Knowledge Base' },
      ],
    },
  },
};

const hindiResponses: Record<string, string> = {
  saving:
    'बचत करना बहुत आसान है! जब आपको आय मिले, तो पहले एक छोटी राशि अलग रख लें। हफ्ते में ₹300 बचाना भी अच्छी शुरुआत है। पहले बचत करें, फिर बाकी पैसे खर्च करें। अपनी बचत को बैंक खाते में रखें, घर पर नहीं।\n\nआपकी आय ₹12,000 है। हफ्ते में ₹300 बचाने पर साल में ₹15,600 बचेंगे। यह आपकी आपातकालीन निधि (emergency fund) के लिए एक अच्छी शुरुआत होगी।',
  budget:
    'बजट बनाना आपके पैसे की योजना है। पहले अपनी आय लिखें: ₹12,000। फिर खर्च लिखें: भोजन, किराया, स्कूल, परिवहन। एक आसान नियम: 50% जरूरत के लिए, 30% इच्छा के लिए, 20% बचत के लिए।\n\n₹12,000 का मतलब: ₹6,000 जरूरत, ₹3,600 इच्छा, ₹2,400 बचत।',
  emergency:
    'आपातकालीन निधि (emergency fund) वह पैसा है जो आप अलग रखते हैं अचानक जरूरतों के लिए — जैसे बीमारी, मरम्मत, या काम बंद होना। इसे एक अलग बैंक खाते में रखें। रोज़मर्रा के खर्च के लिए इसका उपयोग न करें।',
  insurance:
    'बीमा एक सुरक्षा कवच है। आप हर साल एक छोटी राशि देते हैं, और अगर कुछ बुरा होता है, तो बीमा कंपनी बड़ी राशि देती है। सरकार की PMJJBY योजना में सालाना सिर्फ ₹436 में ₹2 लाख का जीवन बीमा मिलता है।',
  loan:
    'लोन वह पैसा है जो आप उधार लेते हैं और ब्याज के साथ लौटाना होता है। लोन लेने से पहले समझें: कुल कितना लौटाना होगा, ब्याज दर क्या है, और चुकाने की अवधि क्या है। हमेशा उतना ही लोन लें जितना आप लौटा सकें।',
  scheme:
    'सरकार की कई योजनाएँ आपकी मदद कर सकती हैं: PM Jan Dhan Yojana (बैंक खाता), PMJJBY (जीवन बीमा ₹436/साल), PMSBY (दुर्घटना बीमा ₹20/साल), Atal Pension Yojana (पेंशन), और PM Mudra Yojana (व्यापार लोन)। योजनाएँ पेज पर जाकर अपने लिए सही योजना देखें।',
  fraud:
    'यह एक घोटाला हो सकता है! कोई भी असली संस्था आपसे पुरस्कार पाने के लिए पैसे नहीं मांगती। अपना OTP या PIN कभी किसी को न दें। अगर कोई कहता है कि आपने पुरस्कार जीता है और फीस भरनी है, तो यह धोखा है।',
  default:
    'मैं आपको बचत, बजट, सरकारी योजनाओं और बीमा जैसे विषयों में मदद कर सकता हूँ। आप पूछ सकते हैं: "मैं पैसे कैसे बचाऊँ?", "आपातकालीन निधि क्या है?", या "बजट कैसे बनाऊँ?"',
};

const marathiResponses: Record<string, string> = {
  saving:
    'बचत करणे सोपे आहे! जेव्हा तुम्हाला उत्पन्न मिळते, तेव्हा आधी थोडे पैसे वेगळे ठेवा. आठवड्यात ₹300 बचत करणे सुद्धा चांगली सुरुवात आहे. आधी बचत करा, मग उरलेले पैसे खर्च करा.',
  budget:
    'बजेट म्हणजे तुमच्या पैशांची योजना. आधी उत्पन्न लिहा: ₹12,000. मग खर्च लिहा: जेवण, भाडे, शाळा, वाहतूक. 50% गरजा, 30% इच्छा, 20% बचत असे नियम पाळा.',
  emergency:
    'आपत्कालीन निधी (emergency fund) म्हणजे अचानक गरजेसाठी वेगळे ठेवलेले पैसे — आजार, दुरुस्ती, किंवा काम थांबल्यास. हे एका वेगळ्या बँक खात्यात ठेवा.',
  default:
    'मी तुम्हाला बचत, बजेट, सरकारी योजना आणि विमा यासारख्या विषयांमध्ये मदत करू शकतो. तुम्ही विचारू शकता: "मी पैसे कसे वाचवू?", "आपत्कालीन निधी म्हणजे काय?", किंवा "बजेट कसे बनवू?"',
};

export function getDemoResponse(
  question: string,
  literacyLevel: LiteracyLevel,
  language: Language,
  intent: IntentType
): DemoResponse | null {
  const lowerQ = question.toLowerCase().trim();

  if (language === 'hindi') {
    const intentMap: Record<string, string> = {
      SAVING: 'saving',
      BUDGETING: 'budget',
      INSURANCE: 'insurance',
      LOAN: 'loan',
      GOVERNMENT_SCHEME: 'scheme',
      FRAUD_AWARENESS: 'fraud',
    };
    const key = intentMap[intent] || 'default';
    const content = hindiResponses[key] || hindiResponses.default;
    return {
      content,
      sources: [
        { title: 'Demo Knowledge Base', category: 'Financial Literacy', source: 'Demo Knowledge Base' },
      ],
    };
  }

  if (language === 'marathi') {
    const intentMap: Record<string, string> = {
      SAVING: 'saving',
      BUDGETING: 'budget',
      INSURANCE: 'insurance',
      LOAN: 'loan',
      GOVERNMENT_SCHEME: 'scheme',
      FRAUD_AWARENESS: 'fraud',
    };
    const key = intentMap[intent] || 'default';
    const content = marathiResponses[key] || marathiResponses.default;
    return {
      content,
      sources: [
        { title: 'Demo Knowledge Base', category: 'Financial Literacy', source: 'Demo Knowledge Base' },
      ],
    };
  }

  if (lowerQ.includes('emergency fund')) {
    return responses['what is an emergency fund']?.[literacyLevel] || null;
  }
  if (lowerQ.includes('how can i save') || lowerQ.includes('how to save') || lowerQ.includes('saving')) {
    return responses['how can i save money']?.[literacyLevel] || null;
  }
  if (lowerQ.includes('budget')) {
    return responses['how can i make a budget']?.[literacyLevel] || null;
  }
  if (lowerQ.includes('pmjdy') || lowerQ.includes('jan dhan')) {
    return responses['what is pmjdy']?.[literacyLevel] || null;
  }

  return null;
}
