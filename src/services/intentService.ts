import type { IntentResult, IntentType, Language, LiteracyLevel } from '@/types';

const INTENT_KEYWORDS: Record<IntentType, string[]> = {
  SAVING: ['save', 'saving', 'savings', 'बचत', 'बचाना', 'बचाऊँ', 'वाचवू', 'वाचवणे', 'बचत कर'],
  BUDGETING: ['budget', 'बजट', 'बजेट', 'योजना', 'खर्च', 'spending plan'],
  LOAN: ['loan', 'उधार', 'कर्ज', 'कर्जा', 'ब्याज', 'interest', 'emi', 'borrow', 'मुद्रा', 'mudra'],
  INSURANCE: ['insurance', 'बीमा', 'विमा', 'प्रीमियम', 'premium', 'cover', 'pmjjby', 'pmsby'],
  GOVERNMENT_SCHEME: ['scheme', 'योजना', 'सरकार', 'sarkar', 'government', 'pmjdy', 'jan dhan', 'pension', 'पेंशन', 'अटल'],
  INVESTMENT_EDUCATION: ['invest', 'निवेश', 'गुंतवणूक', 'mutual fund', 'sip', 'share', 'stock', 'gold'],
  FINANCIAL_LITERACY: ['what is', 'क्या है', 'समझ', 'explain', 'समज', 'concept', 'meaning', 'म्हणजे काय', 'financial literacy'],
  FRAUD_AWARENESS: ['fraud', 'scam', 'घोटाला', 'धोखा', 'suspicious', 'fake', 'otp', 'phishing', 'spam', 'scam message', 'suspicious message'],
  GOAL_PLANNING: ['goal', 'target', 'लक्ष्य', 'target', 'plan', 'planning', 'future', 'भविष्य'],
  OTHER: [],
};

const HINDI_INDICATORS = ['ह', 'क', 'म', 'न', 'स', 'प', 'र', 'त', 'व', 'ब', 'ल', 'द', 'ज', 'ग', 'य', 'अ', 'आ', 'इ', 'उ', 'ए', 'ो', 'े', 'ी', 'ु', 'ा', 'ि', 'ो', 'ं', 'ः', '।'];
const MARATHI_INDICATORS = ['म्हणजे', 'कसे', 'काय', 'वाचवू', 'बचत', 'बजेट', 'योजना', 'कर्ज', 'विमा'];

function detectLanguage(text: string): Language {
  const hasDevnagari = /[\u0900-\u097F]/.test(text);
  if (hasDevnagari) {
    for (const indicator of MARATHI_INDICATORS) {
      if (text.includes(indicator)) return 'marathi';
    }
    return 'hindi';
  }
  return 'english';
}

function classifyIntent(text: string): IntentType {
  const lower = text.toLowerCase();

  for (const [intent, keywords] of Object.entries(INTENT_KEYWORDS)) {
    if (intent === 'OTHER') continue;
    for (const keyword of keywords) {
      if (lower.includes(keyword.toLowerCase()) || text.includes(keyword)) {
        return intent as IntentType;
      }
    }
  }

  return 'OTHER';
}

function detectUrgency(text: string): 'low' | 'medium' | 'high' {
  const lower = text.toLowerCase();
  const urgentWords = ['urgent', 'immediately', 'now', 'emergency', 'help', 'तुरंत', 'जल्दी', 'अत्यावश्यक'];
  for (const word of urgentWords) {
    if (lower.includes(word) || text.includes(word)) return 'high';
  }
  return 'low';
}

export function classifyMessage(
  text: string,
  literacyLevel: LiteracyLevel,
  goal: string
): IntentResult {
  return {
    intent: classifyIntent(text),
    language: detectLanguage(text),
    literacy_level: literacyLevel,
    goal,
    urgency: detectUrgency(text),
  };
}

export { detectLanguage, classifyIntent };
