export type LiteracyLevel = 'beginner' | 'intermediate' | 'advanced';

export type Language = 'english' | 'hindi' | 'marathi';

export type IntentType =
  | 'SAVING'
  | 'BUDGETING'
  | 'LOAN'
  | 'INSURANCE'
  | 'GOVERNMENT_SCHEME'
  | 'INVESTMENT_EDUCATION'
  | 'FINANCIAL_LITERACY'
  | 'FRAUD_AWARENESS'
  | 'GOAL_PLANNING'
  | 'OTHER';

export type Page =
  | 'landing'
  | 'profile'
  | 'dashboard'
  | 'chat'
  | 'schemes'
  | 'learn'
  | 'goals'
  | 'settings'
  | 'howitworks'
  | 'fraud';

export interface UserProfile {
  id?: string;
  name: string;
  age: number;
  income: number;
  occupation: string;
  location: string;
  language: Language;
  literacy_level: LiteracyLevel;
  goal: string;
  created_at?: string;
}

export interface Goal {
  id?: string;
  user_id?: string;
  goal_type: string;
  target_amount: number;
  current_amount: number;
  monthly_target: number;
  deadline?: string | null;
  status: string;
  created_at?: string;
}

export interface Scheme {
  id: string;
  name: string;
  description: string;
  eligibility: string;
  benefits: string;
  documents: string;
  category: string;
  source: string;
  source_url: string | null;
  last_updated: string;
}

export interface KnowledgeDocument {
  id: string;
  title: string;
  content: string;
  category: string;
  source: string;
  source_url: string | null;
  last_updated: string;
}

export interface LearningLesson {
  id: string;
  topic: string;
  category: string;
  title: string;
  beginnerExplanation: string;
  intermediateExplanation: string;
  advancedExplanation: string;
  example: string;
  question: string;
}

export interface LearningProgress {
  id?: string;
  user_id?: string;
  topic: string;
  level: string;
  completed: boolean;
  score: number;
  created_at?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  intent?: IntentType;
  language?: string;
  sources?: KnowledgeDocument[];
  recommendation?: Recommendation | null;
  pipelineSteps?: PipelineStep[];
}

export interface IntentResult {
  intent: IntentType;
  language: Language;
  literacy_level: LiteracyLevel;
  goal: string;
  urgency: 'low' | 'medium' | 'high';
}

export interface Recommendation {
  text: string;
  amount?: number;
  reasons: string[];
  source: string;
}

export interface PipelineStep {
  label: string;
  status: 'pending' | 'processing' | 'done';
  detail?: string;
}

export interface SafetyCheckResult {
  approved: boolean;
  warnings: string[];
  modified: boolean;
  modifiedContent?: string;
}

export interface ChatResponse {
  content: string;
  intent: IntentType;
  language: Language;
  sources: KnowledgeDocument[];
  recommendation: Recommendation | null;
  pipelineSteps: PipelineStep[];
  safetyWarnings: string[];
}

export interface Conversation {
  id?: string;
  user_id?: string;
  user_message: string;
  intent: string | null;
  ai_response: string;
  language: string | null;
  created_at?: string;
}
