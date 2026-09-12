import type { Scheme, UserProfile } from '@/types';
import { supabase, isSupabaseConfigured } from './supabaseClient';

const FALLBACK_SCHEMES: Scheme[] = [
  {
    id: 's1',
    name: 'PM Jan Dhan Yojana (PMJDY)',
    description:
      'A national mission for financial inclusion to ensure access to financial services like banking accounts, remittance, credit, insurance, and pension.',
    eligibility: 'All Indian citizens above 10 years of age. No minimum balance required.',
    benefits:
      'Zero balance bank account, RuPay debit card, accident insurance cover, overdraft facility after 6 months.',
    documents: 'Aadhaar card, passport-size photograph, mobile number.',
    category: 'Banking',
    source: 'Government of India / Ministry of Finance',
    source_url: 'https://pmjdy.gov.in',
    last_updated: new Date().toISOString(),
  },
  {
    id: 's2',
    name: 'PM Mudra Yojana (PMMY)',
    description:
      'Provides loans up to ₹10 lakh to small and micro enterprises, particularly in manufacturing, trading, and services.',
    eligibility: 'Small business owners, entrepreneurs, and self-employed individuals running non-corporate, non-farm enterprises.',
    benefits:
      'Loans up to ₹10 lakh under Shishu (up to ₹50k), Kishore (₹50k-5L), Tarun (₹5L-10L) categories.',
    documents: 'Aadhaar card, bank statement, business details, passport-size photograph.',
    category: 'Business Loan',
    source: 'Government of India / Ministry of Finance',
    source_url: 'https://www.mudra.org.in',
    last_updated: new Date().toISOString(),
  },
  {
    id: 's3',
    name: 'Atal Pension Yoyana (APY)',
    description:
      'A pension scheme focused on the unorganized sector, providing a guaranteed monthly pension after age 60.',
    eligibility: 'All Indian citizens aged 18-40 years with a savings bank account.',
    benefits:
      'Guaranteed monthly pension of ₹1,000 to ₹5,000 starting at age 60. Government co-contribution available.',
    documents: 'Aadhaar card, savings bank account details, mobile number.',
    category: 'Pension',
    source: 'Government of India / PFRDA',
    source_url: 'https://www.npscra.nsdl.co.in/scheme-details.php',
    last_updated: new Date().toISOString(),
  },
  {
    id: 's4',
    name: 'PM Jeevan Jyoti Bima Yojana (PMJJBY)',
    description: 'A life insurance scheme offering coverage for death, providing financial security to the family.',
    eligibility: 'All Indian citizens aged 18-50 years with a savings bank account.',
    benefits: 'Life insurance cover of ₹2,00,000. Premium of ₹436 per year auto-debited from bank account.',
    documents: 'Aadhaar card, savings bank account details, nomination form.',
    category: 'Insurance',
    source: 'Government of India / Ministry of Finance',
    source_url: 'https://www.jansuraksha.gov.in',
    last_updated: new Date().toISOString(),
  },
  {
    id: 's5',
    name: 'PM Suraksha Bima Yojana (PMSBY)',
    description: 'An accident insurance scheme providing coverage for accidental death and disability.',
    eligibility: 'All Indian citizens aged 18-70 years with a savings bank account.',
    benefits:
      'Accidental death and disability cover of ₹2,00,000. Premium of ₹20 per year auto-debited from bank account.',
    documents: 'Aadhaar card, savings bank account details, nomination form.',
    category: 'Insurance',
    source: 'Government of India / Ministry of Finance',
    source_url: 'https://www.jansuraksha.gov.in',
    last_updated: new Date().toISOString(),
  },
  {
    id: 's6',
    name: 'PM SVANidhi Yojana',
    description:
      'A scheme to provide affordable working capital loans to street vendors to resume their businesses.',
    eligibility: 'Street vendors in urban/peri-urban areas. Must have a vending certificate or identity proof.',
    benefits:
      'Working capital loan up to ₹10,000 initially, up to ₹20,000 in second cycle, up to ₹50,000 in third cycle.',
    documents: 'Aadhaar card, vending certificate or recommendation letter, bank account details.',
    category: 'Small Business',
    source: 'Government of India / Ministry of Housing and Urban Affairs',
    source_url: 'https://pmsvanidhi.mohua.gov.in',
    last_updated: new Date().toISOString(),
  },
  {
    id: 's7',
    name: 'National Social Assistance Programme (NSAP)',
    description:
      'A social assistance program providing pensions to the elderly, widows, and disabled persons below the poverty line.',
    eligibility: 'BPL families. Elderly (60+ years), widows (40-64 years), disabled persons (age 18-64 with 80%+ disability).',
    benefits: 'Monthly pension of ₹200-500 for elderly, widows, and disabled persons from BPL families.',
    documents: 'BPL card, Aadhaar card, age proof, disability certificate (if applicable), bank account details.',
    category: 'Social Security',
    source: 'Government of India / Ministry of Rural Development',
    source_url: 'https://nsap.nic.in',
    last_updated: new Date().toISOString(),
  },
  {
    id: 's8',
    name: 'Stand-Up India Yojana',
    description:
      'A scheme to provide bank loans between ₹10 lakh and ₹1 crore to SC/ST and women entrepreneurs.',
    eligibility: 'SC/ST and women entrepreneurs above 18 years. Must be setting up a greenfield enterprise.',
    benefits: 'Bank loans from ₹10 lakh to ₹1 crore for manufacturing, trading, or services sector.',
    documents: 'Aadhaar card, business plan, bank statement, caste certificate (for SC/ST), passport-size photograph.',
    category: 'Business Loan',
    source: 'Government of India / Department of Financial Services',
    source_url: 'https://www.standupmitra.in',
    last_updated: new Date().toISOString(),
  },
];

export async function getAllSchemes(): Promise<Scheme[]> {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase.from('schemes').select('*');
      if (!error && data && data.length > 0) {
        return data as Scheme[];
      }
    } catch {
      // fall through
    }
  }
  return FALLBACK_SCHEMES;
}

export interface SchemeMatch extends Scheme {
  matchReasons: string[];
  relevance: 'high' | 'medium' | 'low';
}

export function matchSchemes(profile: UserProfile, schemes: Scheme[]): SchemeMatch[] {
  const matches: SchemeMatch[] = [];

  for (const scheme of schemes) {
    const reasons: string[] = [];
    let relevance: 'high' | 'medium' | 'low' = 'low';

    if (scheme.category === 'Banking' && (profile.goal.toLowerCase().includes('bank') || profile.income < 20000)) {
      reasons.push('Suitable for users seeking basic banking access');
      reasons.push('No minimum balance required');
      relevance = 'high';
    }

    if (scheme.category === 'Business Loan' && (profile.occupation === 'Small Business' || profile.occupation === 'Farmer' || profile.goal.toLowerCase().includes('business'))) {
      reasons.push(`Relevant for ${profile.occupation} occupation`);
      reasons.push('Provides affordable business loans');
      relevance = 'high';
    }

    if (scheme.category === 'Insurance' && (profile.goal.toLowerCase().includes('insurance') || profile.goal.toLowerCase().includes('saving') || profile.income < 20000)) {
      reasons.push('Low-cost insurance for financial security');
      reasons.push('Premium auto-debited from bank account');
      relevance = 'medium';
    }

    if (scheme.category === 'Pension' && (profile.age >= 18 && profile.age <= 40)) {
      reasons.push('Age-eligible for pension scheme');
      reasons.push('Guaranteed monthly pension after age 60');
      relevance = 'medium';
    }

    if (scheme.category === 'Small Business' && (profile.occupation === 'Small Business' || profile.occupation === 'Daily Wage')) {
      reasons.push(`Relevant for ${profile.occupation} workers`);
      relevance = 'medium';
    }

    if (scheme.category === 'Social Security' && profile.income < 15000) {
      reasons.push('Available for low-income households');
      reasons.push('Provides monthly pension support');
      relevance = 'medium';
    }

    if (reasons.length > 0) {
      matches.push({ ...scheme, matchReasons: reasons, relevance });
    }
  }

  const orderMap = { high: 0, medium: 1, low: 2 };
  matches.sort((a, b) => orderMap[a.relevance] - orderMap[b.relevance]);

  return matches;
}
