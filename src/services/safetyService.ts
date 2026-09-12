import type { SafetyCheckResult } from '@/types';

const FORBIDDEN_PATTERNS: { pattern: RegExp; rule: string }[] = [
  { pattern: /guaranteed return/i, rule: 'Never guarantee returns' },
  { pattern: /risk.?free/i, rule: 'Never claim a financial product is risk-free' },
  { pattern: /100%.*return/i, rule: 'Never guarantee returns' },
  { pattern: /definitely eligible/i, rule: 'Never fabricate eligibility' },
  { pattern: /you will get/i, rule: 'Do not make promises about financial outcomes' },
  { pattern: /assured.*profit/i, rule: 'Never guarantee returns' },
  { pattern: /no risk/i, rule: 'Never claim a financial product is risk-free' },
];

const HIGH_RISK_PATTERNS = [
  /invest.*all your money/i,
  /put.*everything into/i,
  /take.*large loan/i,
  /borrow.*maximum/i,
];

export function runSafetyCheck(content: string): SafetyCheckResult {
  const warnings: string[] = [];
  let modified = false;
  let modifiedContent = content;

  for (const { pattern, rule } of FORBIDDEN_PATTERNS) {
    if (pattern.test(modifiedContent)) {
      warnings.push(`Safety rule triggered: ${rule}`);
      modified = true;
    }
  }

  for (const pattern of HIGH_RISK_PATTERNS) {
    if (pattern.test(modifiedContent)) {
      warnings.push('High-risk action detected — educational information provided with risk warning');
      modifiedContent += '\n\n⚠ Note: This involves financial risk. Please consult a qualified financial advisor before making important financial decisions.';
      modified = true;
    }
  }

  if (!content.includes('verify') && !content.includes('official') && !content.includes('consult')) {
    if (content.includes('scheme') || content.includes('loan') || content.includes('insurance')) {
      modifiedContent += '\n\nPlease verify details with official sources before making decisions.';
      modified = true;
    }
  }

  return {
    approved: true,
    warnings,
    modified,
    modifiedContent: modified ? modifiedContent : content,
  };
}
