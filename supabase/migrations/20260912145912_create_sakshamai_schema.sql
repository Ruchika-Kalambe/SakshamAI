/*
# SAKSHAMAI - Complete Database Schema

## Overview
Creates the full database schema for SAKSHAMAI, an AI financial companion app for rural/underserved users in India.
This is a single-tenant demo app with no authentication — all data is publicly readable/writable via the anon key.

## New Tables
1. `users` — User profiles with name, age, income, occupation, location, language, literacy_level
2. `goals` — Financial goals with target/current amounts, progress tracking
3. `schemes` — Government scheme records with eligibility, benefits, documents
4. `knowledge_documents` — RAG knowledge base with title, content, category, source
5. `learning_progress` — Tracks user learning completion and scores
6. `conversations` — Chat history with intent detection metadata

## Security
- RLS enabled on all tables
- All tables allow anon + authenticated CRUD (single-tenant demo app, no sign-in)
- `USING (true)` is intentional — data is intentionally shared for demo purposes

## Seed Data
- 8 government schemes (PMJDY, PMSNY, APY, PMJJBY, PMSBY, MUDRA, NSAP, SUWP)
- 10 knowledge documents across savings, budgeting, banking, insurance, loans, fraud, schemes
*/

-- ============================================================
-- 1. USERS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT 'Sita',
  age integer DEFAULT 32,
  income integer DEFAULT 12000,
  occupation text DEFAULT 'Small Business',
  location text DEFAULT 'Rural Maharashtra',
  language text DEFAULT 'hindi',
  literacy_level text DEFAULT 'beginner',
  goal text DEFAULT 'Saving',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_users" ON users;
CREATE POLICY "anon_select_users" ON users FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_users" ON users;
CREATE POLICY "anon_insert_users" ON users FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_users" ON users;
CREATE POLICY "anon_update_users" ON users FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_users" ON users;
CREATE POLICY "anon_delete_users" ON users FOR DELETE
  TO anon, authenticated USING (true);

-- ============================================================
-- 2. GOALS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS goals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  goal_type text NOT NULL DEFAULT 'Emergency Fund',
  target_amount integer NOT NULL DEFAULT 6000,
  current_amount integer NOT NULL DEFAULT 0,
  monthly_target integer DEFAULT 1200,
  deadline date,
  status text DEFAULT 'active',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE goals ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_goals" ON goals;
CREATE POLICY "anon_select_goals" ON goals FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_goals" ON goals;
CREATE POLICY "anon_insert_goals" ON goals FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_goals" ON goals;
CREATE POLICY "anon_update_goals" ON goals FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_goals" ON goals;
CREATE POLICY "anon_delete_goals" ON goals FOR DELETE
  TO anon, authenticated USING (true);

-- ============================================================
-- 3. SCHEMES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS schemes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  eligibility text NOT NULL,
  benefits text NOT NULL,
  documents text NOT NULL,
  category text NOT NULL,
  source text NOT NULL,
  source_url text,
  last_updated timestamptz DEFAULT now()
);

ALTER TABLE schemes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_schemes" ON schemes;
CREATE POLICY "anon_select_schemes" ON schemes FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_schemes" ON schemes;
CREATE POLICY "anon_insert_schemes" ON schemes FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_schemes" ON schemes;
CREATE POLICY "anon_update_schemes" ON schemes FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_schemes" ON schemes;
CREATE POLICY "anon_delete_schemes" ON schemes FOR DELETE
  TO anon, authenticated USING (true);

-- ============================================================
-- 4. KNOWLEDGE_DOCUMENTS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS knowledge_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  category text NOT NULL,
  source text NOT NULL,
  source_url text,
  last_updated timestamptz DEFAULT now()
);

ALTER TABLE knowledge_documents ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_knowledge" ON knowledge_documents;
CREATE POLICY "anon_select_knowledge" ON knowledge_documents FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_knowledge" ON knowledge_documents;
CREATE POLICY "anon_insert_knowledge" ON knowledge_documents FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_knowledge" ON knowledge_documents;
CREATE POLICY "anon_update_knowledge" ON knowledge_documents FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_knowledge" ON knowledge_documents;
CREATE POLICY "anon_delete_knowledge" ON knowledge_documents FOR DELETE
  TO anon, authenticated USING (true);

-- ============================================================
-- 5. LEARNING_PROGRESS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS learning_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  topic text NOT NULL,
  level text NOT NULL DEFAULT 'beginner',
  completed boolean DEFAULT false,
  score integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE learning_progress ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_learning" ON learning_progress;
CREATE POLICY "anon_select_learning" ON learning_progress FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_learning" ON learning_progress;
CREATE POLICY "anon_insert_learning" ON learning_progress FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_learning" ON learning_progress;
CREATE POLICY "anon_update_learning" ON learning_progress FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_learning" ON learning_progress;
CREATE POLICY "anon_delete_learning" ON learning_progress FOR DELETE
  TO anon, authenticated USING (true);

-- ============================================================
-- 6. CONVERSATIONS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  user_message text NOT NULL,
  intent text,
  ai_response text NOT NULL,
  language text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_conversations" ON conversations;
CREATE POLICY "anon_select_conversations" ON conversations FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_conversations" ON conversations;
CREATE POLICY "anon_insert_conversations" ON conversations FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_conversations" ON conversations;
CREATE POLICY "anon_update_conversations" ON conversations FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_conversations" ON conversations;
CREATE POLICY "anon_delete_conversations" ON conversations FOR DELETE
  TO anon, authenticated USING (true);

-- ============================================================
-- SEED DATA: GOVERNMENT SCHEMES
-- ============================================================
INSERT INTO schemes (name, description, eligibility, benefits, documents, category, source, source_url) VALUES
(
  'PM Jan Dhan Yojana (PMJDY)',
  'A national mission for financial inclusion to ensure access to financial services like banking accounts, remittance, credit, insurance, and pension.',
  'All Indian citizens above 10 years of age. No minimum balance required for basic account.',
  'Zero balance bank account, RuPay debit card, accident insurance cover, overdraft facility after 6 months.',
  'Aadhaar card, passport-size photograph, mobile number.',
  'Banking',
  'Government of India / Ministry of Finance',
  'https://pmjdy.gov.in'
),
(
  'PM Mudra Yojana (PMMY)',
  'Provides loans up to ₹10 lakh to small and micro enterprises, particularly in manufacturing, trading, and services.',
  'Small business owners, entrepreneurs, and self-employed individuals running non-corporate, non-farm enterprises.',
  'Loans up to ₹10 lakh under Shishu (up to ₹50k), Kishore (₹50k-5L), Tarun (₹5L-10L) categories.',
  'Aadhaar card, bank statement, business details, passport-size photograph.',
  'Business Loan',
  'Government of India / Ministry of Finance',
  'https://www.mudra.org.in'
),
(
  'Atal Pension Yojana (APY)',
  'A pension scheme focused on the unorganized sector, providing a guaranteed monthly pension after age 60.',
  'All Indian citizens aged 18-40 years with a savings bank account.',
  'Guaranteed monthly pension of ₹1,000 to ₹5,000 starting at age 60. Government co-contribution available.',
  'Aadhaar card, savings bank account details, mobile number.',
  'Pension',
  'Government of India / PFRDA',
  'https://www.npscra.nsdl.co.in/scheme-details.php'
),
(
  'PM Jeevan Jyoti Bima Yojana (PMJJBY)',
  'A life insurance scheme offering coverage for death, providing financial security to the family.',
  'All Indian citizens aged 18-50 years with a savings bank account. Must provide consent for auto-debit.',
  'Life insurance cover of ₹2,00,000. Premium of ₹436 per year auto-debited from bank account.',
  'Aadhaar card, savings bank account details, nomination form.',
  'Insurance',
  'Government of India / Ministry of Finance',
  'https://www.jansuraksha.gov.in'
),
(
  'PM Suraksha Bima Yojana (PMSBY)',
  'An accident insurance scheme providing coverage for accidental death and disability.',
  'All Indian citizens aged 18-70 years with a savings bank account. Must provide consent for auto-debit.',
  'Accidental death and disability cover of ₹2,00,000. Premium of ₹20 per year auto-debited from bank account.',
  'Aadhaar card, savings bank account details, nomination form.',
  'Insurance',
  'Government of India / Ministry of Finance',
  'https://www.jansuraksha.gov.in'
),
(
  'PM SVANidhi Yojana',
  'A scheme to provide affordable working capital loans to street vendors to resume their businesses.',
  'Street vendors in urban/peri-urban areas. Must have a vending certificate or identity proof.',
  'Working capital loan up to ₹10,000 initially, up to ₹20,000 in second cycle, up to ₹50,000 in third cycle.',
  'Aadhaar card, vending certificate or recommendation letter, bank account details.',
  'Small Business',
  'Government of India / Ministry of Housing and Urban Affairs',
  'https://pmsvanidhi.mohua.gov.in'
),
(
  'National Social Assistance Programme (NSAP)',
  'A social assistance program providing pensions to the elderly, widows, and disabled persons below the poverty line.',
  'BPL families. Elderly (60+ years), widows (40-64 years), disabled persons (age 18-64 with 80%+ disability).',
  'Monthly pension of ₹200-500 for elderly, widows, and disabled persons from BPL families.',
  'BPL card, Aadhaar card, age proof, disability certificate (if applicable), bank account details.',
  'Social Security',
  'Government of India / Ministry of Rural Development',
  'https://nsap.nic.in'
),
(
  'Stand-Up India Yojana',
  'A scheme to provide bank loans between ₹10 lakh and ₹1 crore to SC/ST and women entrepreneurs.',
  'SC/ST and women entrepreneurs above 18 years. Must be setting up a greenfield enterprise.',
  'Bank loans from ₹10 lakh to ₹1 crore for manufacturing, trading, or services sector.',
  'Aadhaar card, business plan, bank statement, caste certificate (for SC/ST), passport-size photograph.',
  'Business Loan',
  'Government of India / Department of Financial Services',
  'https://www.standupmitra.in'
)
ON CONFLICT DO NOTHING;

-- ============================================================
-- SEED DATA: KNOWLEDGE DOCUMENTS
-- ============================================================
INSERT INTO knowledge_documents (title, content, category, source, source_url) VALUES
(
  'How to Start Saving Money',
  'Saving money means keeping a small part of your income for future needs. Even saving ₹100 per week can add up over time. Start by tracking your income and expenses. Identify where you can cut unnecessary spending. Keep your savings separate from daily spending money. A simple rule: save first, spend later. Try to save at least 10% of your monthly income. For someone earning ₹12,000 per month, that means saving ₹1,200. Keep your savings in a bank account, not at home. This keeps your money safe and helps it grow.',
  'Savings',
  'Demo Knowledge Base — verify with official source',
  NULL
),
(
  'Creating a Simple Monthly Budget',
  'A budget is a plan for how to spend your money. List all your income first. Then list all your expenses: rent, food, transport, school fees, loan payments. Divide expenses into needs (must pay) and wants (can reduce). A simple budget rule: 50% for needs, 30% for wants, 20% for savings. If your income is ₹12,000: ₹6,000 for needs, ₹3,600 for wants, ₹2,400 for savings. Review your budget every month. Adjust as your income or expenses change.',
  'Budgeting',
  'Demo Knowledge Base — verify with official source',
  NULL
),
(
  'What is an Emergency Fund',
  'An emergency fund is money kept separately for sudden, unexpected expenses. This can include illness, repairs, job loss, or family emergencies. Ideally, keep 3-6 months of expenses in your emergency fund. For someone spending ₹8,000 per month, that means ₹24,000-48,000. Start small — even ₹2,000 is better than nothing. Keep this money in a separate bank account so you are not tempted to spend it. Only use it for real emergencies, not for regular expenses or purchases.',
  'Emergency Funds',
  'Demo Knowledge Base — verify with official source',
  NULL
),
(
  'Basic Banking: Opening a Bank Account',
  'A bank account keeps your money safe and allows you to make digital payments. To open an account, visit a bank with your Aadhaar card, a photograph, and your mobile phone. PM Jan Dhan Yojana offers zero-balance accounts with a RuPay debit card. With a bank account, you can receive payments directly, pay bills, and save money securely. You can also use UPI apps like BHIM, Google Pay, or PhonePe to send and receive money from your phone.',
  'Banking',
  'Demo Knowledge Base — verify with official source',
  NULL
),
(
  'Understanding Insurance Basics',
  'Insurance protects you from big financial losses. You pay a small amount (premium) every year, and the insurance company pays a large amount if something bad happens. Life insurance (PMJJBY) gives your family money if you die. Accident insurance (PMSBY) gives money if you are injured in an accident. Health insurance pays hospital bills. Always understand what is covered before buying insurance. Government schemes like PMJJBY and PMSBY offer very low-cost insurance — just ₹436 and ₹20 per year respectively.',
  'Insurance',
  'Demo Knowledge Base — verify with official source',
  NULL
),
(
  'Understanding Loans and Borrowing',
  'A loan is money you borrow and must pay back with extra money called interest. Before taking a loan, understand: how much you will pay back in total, what is the interest rate, how long do you have to repay, and what happens if you cannot pay. Always borrow only what you can repay. Avoid informal moneylenders who charge very high interest. Government schemes like MUDRA offer loans at reasonable rates for small businesses. Never take a loan for things you want but do not need.',
  'Loans',
  'Demo Knowledge Base — verify with official source',
  NULL
),
(
  'Digital Payments and UPI Safety',
  'Digital payments let you send and receive money using your phone. UPI apps like BHIM, Google Pay, and PhonePe are free and instant. To use UPI, link your bank account and create a UPI PIN. Always keep your UPI PIN secret. Never share it with anyone, not even bank employees. Never enter your UPI PIN to receive money — you only need it to send money. If someone asks for your PIN, it is a scam. Always check the name of the person you are sending money to before confirming.',
  'Digital Payments',
  'Demo Knowledge Base — verify with official source',
  NULL
),
(
  'Recognizing Financial Fraud and Scams',
  'Financial fraud is when someone tricks you to steal your money. Common scams include: messages saying you won a prize but must pay a fee first, calls from people pretending to be bank officials asking for your OTP or PIN, links in SMS or WhatsApp that ask for your banking details, investment schemes promising very high returns quickly. Rules to stay safe: never share your OTP, PIN, or password with anyone. Never pay money to receive a prize. Never click links in suspicious messages. If an offer seems too good to be true, it is probably a scam.',
  'Financial Fraud Awareness',
  'Demo Knowledge Base — verify with official source',
  NULL
),
(
  'Government Schemes for Financial Inclusion',
  'The Government of India offers many schemes to help people access banking, insurance, loans, and pensions. PM Jan Dhan Yojana provides zero-balance bank accounts. PMJJBY provides life insurance for ₹436/year. PMSBY provides accident insurance for ₹20/year. Atal Pension Yojana provides guaranteed pension after age 60. PM Mudra Yojana provides loans up to ₹10 lakh for small businesses. These schemes are available at banks and require basic documents like Aadhaar card and bank account details.',
  'Government Schemes',
  'Demo Knowledge Base — verify with official source',
  NULL
),
(
  'Financial Literacy: Key Concepts for Beginners',
  'Financial literacy means understanding how money works. Key concepts: 1) Income is money you earn. 2) Expenses are money you spend. 3) Savings are money you keep for the future. 4) Budget is a plan for spending your money. 5) Interest is extra money you pay when you borrow, or earn when you save. 6) Insurance protects you from big losses. 7) Investment is putting money to work so it grows over time. Understanding these concepts helps you make better financial decisions for yourself and your family.',
  'Financial Literacy',
  'Demo Knowledge Base — verify with official source',
  NULL
)
ON CONFLICT DO NOTHING;

-- ============================================================
-- SEED DATA: DEMO USER
-- ============================================================
INSERT INTO users (name, age, income, occupation, location, language, literacy_level, goal)
SELECT 'Sita', 32, 12000, 'Small Business', 'Rural Maharashtra', 'hindi', 'beginner', 'Saving'
WHERE NOT EXISTS (SELECT 1 FROM users LIMIT 1);

-- ============================================================
-- SEED DATA: DEMO GOALS
-- ============================================================
INSERT INTO goals (user_id, goal_type, target_amount, current_amount, monthly_target, status)
SELECT id, 'Emergency Fund', 6000, 1200, 1200, 'active'
FROM users
WHERE name = 'Sita'
AND NOT EXISTS (SELECT 1 FROM goals LIMIT 1);

INSERT INTO goals (user_id, goal_type, target_amount, current_amount, monthly_target, status)
SELECT id, 'Savings', 12000, 2400, 1000, 'active'
FROM users
WHERE name = 'Sita'
AND NOT EXISTS (SELECT 1 FROM goals WHERE goal_type = 'Savings' LIMIT 1);

INSERT INTO goals (user_id, goal_type, target_amount, current_amount, monthly_target, status)
SELECT id, 'Business Investment', 25000, 5000, 2000, 'active'
FROM users
WHERE name = 'Sita'
AND NOT EXISTS (SELECT 1 FROM goals WHERE goal_type = 'Business Investment' LIMIT 1);