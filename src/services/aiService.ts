import type {
  ChatResponse,
  IntentType,
  Language,
  LiteracyLevel,
  PipelineStep,
  Recommendation,
  UserProfile,
  KnowledgeDocument,
} from '@/types';
import { classifyMessage, detectLanguage, classifyIntent } from './intentService';
import { retrieveKnowledge } from './ragService';
import { generateRecommendation } from './recommendationService';
import { runSafetyCheck } from './safetyService';
import { getDemoResponse } from '@/data/demoResponses';

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function processMessage(
  message: string,
  profile: UserProfile
): Promise<ChatResponse> {
  const steps: PipelineStep[] = [
    { label: 'Input received', status: 'pending', detail: `"${message.slice(0, 50)}..."` },
    { label: 'Language detection', status: 'pending' },
    { label: 'Intent classification', status: 'pending' },
    { label: 'Profile context loaded', status: 'pending', detail: `${profile.name}, ${profile.literacy_level}` },
    { label: 'RAG knowledge retrieval', status: 'pending' },
    { label: 'Recommendation engine', status: 'pending' },
    { label: 'Safety layer check', status: 'pending' },
    { label: 'Response generated', status: 'pending' },
  ];

  const updateStep = (index: number, status: PipelineStep['status'], detail?: string) => {
    steps[index].status = status;
    if (detail) steps[index].detail = detail;
  };

  updateStep(0, 'done');
  await delay(150);

  const language = detectLanguage(message);
  updateStep(1, 'done', language);
  await delay(150);

  const intent = classifyIntent(message);
  updateStep(2, 'done', intent);
  await delay(150);

  updateStep(3, 'done');
  await delay(150);

  const knowledge = await retrieveKnowledge(intent, message);
  updateStep(4, 'done', `${knowledge.length} document(s) retrieved`);
  await delay(150);

  const recommendation = generateRecommendation(intent, profile);
  updateStep(5, 'done', recommendation ? 'Recommendation generated' : 'No recommendation needed');
  await delay(150);

  let responseContent = '';
  const demoResponse = getDemoResponse(message, profile.literacy_level, language, intent);

  if (demoResponse) {
    responseContent = demoResponse.content;
  } else {
    const knowledgeContext = knowledge
      .map((k) => k.content)
      .join('\n\n');

    responseContent = buildAdaptiveResponse(message, intent, profile.literacy_level, language, knowledgeContext);
  }

  const safetyResult = runSafetyCheck(responseContent);
  if (safetyResult.modified && safetyResult.modifiedContent) {
    responseContent = safetyResult.modifiedContent;
  }
  updateStep(6, 'done', safetyResult.warnings.length > 0 ? `${safetyResult.warnings.length} warning(s)` : 'Passed');
  await delay(150);

  updateStep(7, 'done');

  return {
    content: responseContent,
    intent,
    language,
    sources: knowledge,
    recommendation,
    pipelineSteps: steps,
    safetyWarnings: safetyResult.warnings,
  };
}

function buildAdaptiveResponse(
  question: string,
  intent: IntentType,
  literacy: LiteracyLevel,
  language: Language,
  knowledgeContext: string
): string {
  const lowerQ = question.toLowerCase();

  if (language === 'hindi') {
    if (intent === 'SAVING') {
      return 'बचत करने के लिए, अपनी आय का 10% हर महीने अलग रखें। यह पैसा बैंक खाते में रखें। हफ्ते में एक छोटा लक्ष्य रखें, जैसे ₹300। धीरे-धीरे यह एक अच्छी आदत बन जाएगी।';
    }
    if (intent === 'BUDGETING') {
      return 'बजट बनाने के लिए, अपनी आय और खर्च को लिखें। 50% जरूरत, 30% इच्छा, 20% बचत का नियम अपनाएं। हर महीने अपने बजट की समीक्षा करें।';
    }
    return 'मैं आपको बचत, बजट, सरकारी योजनाओं और बीमा जैसे विषयों में मदद कर सकता हूँ। आप पूछ सकते हैं: "मैं पैसे कैसे बचाऊँ?", "आपातकालीन निधि क्या है?", या "बजट कैसे बनाऊँ?"';
  }

  if (language === 'marathi') {
    if (intent === 'SAVING') {
      return 'बचत करण्यासाठी, उत्पन्नाचे 10% दर महिन्यात वेगळे ठेवा. हे पैसे बँक खात्यात ठेवा. आठवड्यात एक लहान लक्ष्य ठेवा, जसे ₹300.';
    }
    return 'मी तुम्हाला बचत, बजेट, सरकारी योजना आणि विमा यासारख्या विषयांमध्ये मदत करू शकतो.';
  }

  if (lowerQ.includes('insurance')) {
    if (literacy === 'beginner') {
      return 'Insurance is like a safety net. You pay a small amount every year. If something bad happens, the insurance company pays a bigger amount. Government schemes like PMJJBY offer life insurance for just ₹436 per year.';
    }
    if (literacy === 'intermediate') {
      return 'Insurance is a financial product that protects you against specific risks. You pay a premium, and the insurer pays a large sum if an insured event occurs. PMJJBY offers ₹2 lakh life cover for ₹436/year. PMSBY offers ₹2 lakh accident cover for ₹20/year.';
    }
    return 'Insurance is a risk-transfer mechanism where you pay a premium to shift specific financial risks to an insurer. Government schemes (PMJJBY, PMSBY) offer term insurance and accident cover at subsidized rates. Evaluate your insurance needs based on dependents, liabilities, and income replacement requirements.';
  }

  if (lowerQ.includes('loan') || lowerQ.includes('borrow')) {
    if (literacy === 'beginner') {
      return 'A loan is money you borrow and must pay back with extra money called interest. Always borrow only what you can repay. Government schemes like MUDRA offer loans at good rates for small businesses.';
    }
    if (literacy === 'intermediate') {
      return 'A loan is borrowed money you repay with interest over time. Before taking a loan, understand the total repayment, interest rate, and repayment period. PM Mudra Yojana offers loans up to ₹10 lakh for small businesses at reasonable rates.';
    }
    return 'A loan is a credit facility requiring repayment of principal plus interest. Evaluate the effective interest rate (APR), total cost of borrowing, and your debt-to-income ratio before borrowing. Government schemes like MUDRA offer collateral-free loans at preferential rates. Avoid informal lenders with usurious rates.';
  }

  if (lowerQ.includes('fraud') || lowerQ.includes('scam') || lowerQ.includes('suspicious')) {
    return 'If something seems suspicious, do not respond. Never share your OTP, PIN, or password. Never pay money to claim a prize. Report fraud to the cybercrime helpline at 1930. You can also use the Fraud Check feature in this app to analyze suspicious messages.';
  }

  if (knowledgeContext) {
    const firstDoc = knowledgeContext.split('\n\n')[0];
    if (literacy === 'beginner') {
      return simplifyText(firstDoc);
    }
    if (literacy === 'intermediate') {
      return firstDoc;
    }
    return firstDoc + ' Consider the trade-offs and your personal risk tolerance before acting on this information.';
  }

  return 'I can help you with saving money, making a budget, understanding insurance, finding government schemes, and avoiding financial fraud. Try asking: "How can I save money?" or "What is an emergency fund?"';
}

function simplifyText(text: string): string {
  return text
    .replace(/financial inclusion/gi, 'getting bank access')
    .replace(/remittance/gi, 'sending money')
    .replace(/credit facility/gi, 'borrowing money')
    .replace(/principal plus interest/gi, 'the money you borrowed plus extra')
    .replace(/liquidity/gi, 'easy access to money')
    .replace(/collateral/gi, 'security deposit');
}

export { classifyMessage, detectLanguage, classifyIntent };
export type { Recommendation, KnowledgeDocument };
