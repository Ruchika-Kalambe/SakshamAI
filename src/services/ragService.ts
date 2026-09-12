import type { KnowledgeDocument } from '@/types';
import { supabase, isSupabaseConfigured } from './supabaseClient';

const FALLBACK_KNOWLEDGE: KnowledgeDocument[] = [
  {
    id: 'k1',
    title: 'How to Start Saving Money',
    content:
      'Saving money means keeping a small part of your income for future needs. Even saving ₹100 per week can add up over time. Start by tracking your income and expenses. Try to save at least 10% of your monthly income. Keep your savings in a bank account, not at home.',
    category: 'Savings',
    source: 'Demo Knowledge Base — verify with official source',
    source_url: null,
    last_updated: new Date().toISOString(),
  },
  {
    id: 'k2',
    title: 'Creating a Simple Monthly Budget',
    content:
      'A budget is a plan for how to spend your money. List all your income first. Then list all your expenses. A simple budget rule: 50% for needs, 30% for wants, 20% for savings.',
    category: 'Budgeting',
    source: 'Demo Knowledge Base — verify with official source',
    source_url: null,
    last_updated: new Date().toISOString(),
  },
  {
    id: 'k3',
    title: 'What is an Emergency Fund',
    content:
      'An emergency fund is money kept separately for sudden, unexpected expenses. Ideally, keep 3-6 months of expenses. Start small — even ₹2,000 is better than nothing. Keep this money in a separate bank account.',
    category: 'Emergency Funds',
    source: 'Demo Knowledge Base — verify with official source',
    source_url: null,
    last_updated: new Date().toISOString(),
  },
  {
    id: 'k4',
    title: 'Basic Banking: Opening a Bank Account',
    content:
      'A bank account keeps your money safe. PM Jan Dhan Yojana offers zero-balance accounts with a RuPay debit card. Visit a bank with your Aadhaar card to open an account.',
    category: 'Banking',
    source: 'Demo Knowledge Base — verify with official source',
    source_url: null,
    last_updated: new Date().toISOString(),
  },
  {
    id: 'k5',
    title: 'Understanding Insurance Basics',
    content:
      'Insurance protects you from big financial losses. PMJJBY offers life insurance for ₹436/year. PMSBY offers accident insurance for ₹20/year.',
    category: 'Insurance',
    source: 'Demo Knowledge Base — verify with official source',
    source_url: null,
    last_updated: new Date().toISOString(),
  },
  {
    id: 'k6',
    title: 'Understanding Loans and Borrowing',
    content:
      'A loan is money you borrow and must pay back with interest. Always borrow only what you can repay. Government schemes like MUDRA offer loans at reasonable rates.',
    category: 'Loans',
    source: 'Demo Knowledge Base — verify with official source',
    source_url: null,
    last_updated: new Date().toISOString(),
  },
  {
    id: 'k7',
    title: 'Recognizing Financial Fraud and Scams',
    content:
      'Common scams include: prize scams, phishing, OTP fraud, and pyramid schemes. Never share your OTP, PIN, or passwords. Never pay money to receive a prize.',
    category: 'Financial Fraud Awareness',
    source: 'Demo Knowledge Base — verify with official source',
    source_url: null,
    last_updated: new Date().toISOString(),
  },
  {
    id: 'k8',
    title: 'Government Schemes for Financial Inclusion',
    content:
      'PM Jan Dhan Yojana provides zero-balance bank accounts. PMJJBY provides life insurance for ₹436/year. PMSBY provides accident insurance for ₹20/year. Atal Pension Yojana provides guaranteed pension after age 60.',
    category: 'Government Schemes',
    source: 'Demo Knowledge Base — verify with official source',
    source_url: null,
    last_updated: new Date().toISOString(),
  },
];

const CATEGORY_MAP: Record<string, string[]> = {
  SAVING: ['Savings', 'Emergency Funds'],
  BUDGETING: ['Budgeting'],
  LOAN: ['Loans'],
  INSURANCE: ['Insurance'],
  GOVERNMENT_SCHEME: ['Government Schemes'],
  INVESTMENT_EDUCATION: ['Savings', 'Financial Literacy'],
  FINANCIAL_LITERACY: ['Financial Literacy'],
  FRAUD_AWARENESS: ['Financial Fraud Awareness', 'Digital Payments'],
  GOAL_PLANNING: ['Savings', 'Budgeting'],
  OTHER: ['Financial Literacy'],
};

export async function retrieveKnowledge(intent: string, question: string): Promise<KnowledgeDocument[]> {
  if (isSupabaseConfigured) {
    try {
      const categories = CATEGORY_MAP[intent] || ['Financial Literacy'];
      const { data, error } = await supabase
        .from('knowledge_documents')
        .select('*')
        .in('category', categories)
        .limit(3);

      if (!error && data && data.length > 0) {
        return data as KnowledgeDocument[];
      }

      const { data: allData, error: allError } = await supabase
        .from('knowledge_documents')
        .select('*')
        .limit(3);

      if (!allError && allData && allData.length > 0) {
        return allData as KnowledgeDocument[];
      }
    } catch {
      // fall through to keyword search
    }
  }

  const categories = CATEGORY_MAP[intent] || [];
  const lowerQ = question.toLowerCase();
  const scored = FALLBACK_KNOWLEDGE.map((doc) => {
    let score = 0;
    if (categories.includes(doc.category)) score += 10;
    const words = lowerQ.split(/\s+/);
    for (const word of words) {
      if (word.length < 3) continue;
      if (doc.title.toLowerCase().includes(word)) score += 3;
      if (doc.content.toLowerCase().includes(word)) score += 1;
    }
    return { doc, score };
  })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .filter((s) => s.score > 0)
    .map((s) => s.doc);

  return scored.length > 0 ? scored : FALLBACK_KNOWLEDGE.slice(0, 2);
}
