# SakshamAI — Your AI Financial Companion

> Understand money. Make informed decisions. Build a better financial future.

SakshamAI is a prototype designed to demonstrate responsible AI-assisted financial literacy and guidance for rural and underserved users in India.

## Problem

Millions of first-time smartphone users in India lack access to personalized financial guidance. They need help understanding savings, budgeting, government schemes, and avoiding financial fraud — in their own language and at their own level of understanding.

## Solution

SakshamAI is an AI financial companion that:
- Understands user language (Hindi, Marathi, English)
- Adapts explanations to financial literacy level (Beginner, Intermediate, Advanced)
- Retrieves trusted financial knowledge using RAG
- Matches users to relevant government schemes
- Generates explainable, safety-checked recommendations
- Provides voice and text interaction

## Innovation — Saksham Adapt™

The same financial question receives different explanations depending on the user's literacy level. A beginner gets simple language with local examples; an advanced user gets detailed explanations with trade-offs and risk concepts.

**Same knowledge. Personalized explanation.**

## Architecture

```
User → React Frontend → AI Orchestrator → LLM → Supabase PostgreSQL
                         ├── Intent Classifier
                         ├── Profile Engine
                         ├── RAG Retriever
                         ├── Recommendation Engine
                         └── Safety Layer
```

## AI/ML Workflow

1. Voice/Text Input
2. Language Detection (Hindi/Marathi/English)
3. Intent Classification (10 intents: SAVING, BUDGETING, LOAN, etc.)
4. User Profile Context (income, occupation, literacy level)
5. RAG Knowledge Retrieval (curated financial documents)
6. Recommendation Engine (deterministic, explainable)
7. Safety Layer (10 safety rules)
8. Literacy-Adaptive Response Generation
9. Source Citations + Next Action

## Tech Stack

- **Frontend:** React, Vite, TypeScript, Tailwind CSS, Lucide React
- **Backend:** Supabase (PostgreSQL, Row Level Security)
- **AI:** Intent classification, RAG retrieval, recommendation engine, safety layer
- **Voice:** Web Speech API (Speech Recognition + Speech Synthesis)

## Database Schema

| Table | Purpose |
|-------|---------|
| `users` | User profiles (name, age, income, occupation, language, literacy) |
| `goals` | Financial goals with progress tracking |
| `schemes` | Government scheme records (8 seeded) |
| `knowledge_documents` | RAG knowledge base (10 seeded) |
| `learning_progress` | Learning completion tracking |
| `conversations` | Chat history with intent metadata |

All tables have RLS enabled with anon+authenticated access (single-tenant demo app).

## RAG Approach

- Knowledge documents stored in Supabase with category, source, and source_url
- Retrieval by category matching + keyword scoring
- Fallback to local knowledge base if Supabase is unavailable
- Every factual answer includes source citations

## Safety Layer

10 safety rules:
1. Never guarantee returns
2. Never claim risk-free products
3. Never fabricate schemes
4. Never fabricate eligibility
5. Never invent interest rates
6. Never expose private user data
7. Distinguish education from professional advice
8. Provide risk warnings for high-risk topics
9. Encourage verification with official sources
10. Flag uncertain information for verification

## Setup Instructions

```bash
npm install
npm run dev
```

## Environment Variables

See `.env.example`:
- `VITE_SUPABASE_URL` — Supabase project URL (pre-populated)
- `VITE_SUPABASE_ANON_KEY` — Supabase anon key (pre-populated)
- `LLM_API_KEY` — Optional, for real LLM integration (app works without it)
- `VOICE_API_KEY` — Optional, for external voice API (browser fallback used otherwise)

## Demo Mode

Click "Try Demo" on the landing page to load a sample user:
- Name: Sita, Age: 32, Income: ₹12,000, Occupation: Small Business
- Language: Hindi, Literacy: Beginner, Goal: Saving

## 2-Minute Demo Flow

1. Click "Try Demo" — Sita's profile loads
2. Tap "Ask AI" in bottom navigation
3. Type: "मुझे हर महीने ₹12,000 मिलते हैं। मैं पैसे कैसे बचाऊँ?"
4. Watch the AI detect Hindi, classify SAVING intent, retrieve knowledge, and respond in Hindi
5. Tap "AI understood" to see intent, language, and level
6. Tap "Sources" to see retrieved knowledge documents
7. Go to Settings, change literacy from Beginner to Advanced
8. Ask "What is an emergency fund?" — notice the more sophisticated response
9. Go to Schemes — see matched government schemes for Sita
10. Go to Learn — complete a 60-second lesson
11. Enable Judge View in Settings to see the AI pipeline in chat

## Future Scope

- Real LLM integration for dynamic response generation
- Vector embeddings for semantic RAG retrieval
- Multi-user authentication with personalized data isolation
- More Indian languages (Tamil, Bengali, Telugu, etc.)
- Integration with official government scheme APIs
- Offline mode for low-connectivity areas

---

SakshamAI is a prototype designed to demonstrate responsible AI-assisted financial literacy and guidance.
