# Project Ego - Build Instructions

## Setup (Already Done)
- Repo cloned to /Users/paranan/.openclaw/workspace/project-ego
- Git configured

## Build All 8 PRs

### PR-1: Scaffold & Auth
1. Initialize Next.js 14 with TypeScript, Tailwind
2. Setup shadcn/ui
3. Configure Supabase client
4. Implement auth (email/password + Google OAuth)
5. Create layout with sidebar navigation (Claude-style)
6. Write tests, verify all pass
7. Commit to branch: pr-1-scaffold
8. Push to origin

### PR-2: Onboarding & AAE
1. Create onboarding questionnaire (10-15 questions)
2. Store responses in Supabase
3. Generate AAE personality profile
4. Display AAE in sidebar
5. Tests + commit to pr-2-onboarding
6. Push

### PR-3: Chat Interface
1. Build Claude-style chat UI
2. User-AAE conversation
3. Message persistence
4. Real-time updates via Supabase
5. Tests + commit to pr-3-chat
6. Push

### PR-4: Dispute Initiation
1. Dispute creation form
2. Select participants
3. Set boundaries/preferences
4. Store in DB
5. Tests + commit to pr-4-dispute
6. Push

### PR-5: AAE Protocol
1. AAE handshake system
2. Consent request/approval flow
3. Cross-user AAE communication
4. Tests + commit to pr-5-protocol
6. Push

### PR-6: Negotiation Engine
1. AAE message exchange
2. LLM stub for responses
3. Proposal generation
4. Counter-proposal handling
5. Tests + commit to pr-6-negotiation
6. Push

### PR-7: Resolution
1. Proposal approval/rejection UI
2. Execute resolution
3. Close dispute
4. Notifications
5. Tests + commit to pr-7-resolution
6. Push

### PR-8: Multi-party
1. Group disputes (3+ users)
2. Trip planning scenario
3. Voting mechanism
4. Tests + commit to pr-8-multiparty
6. Push

## After Each PR
- Run tests: npm test
- Verify manually: npm run dev
- Commit with message: "PR-X: [description]"
- Push: git push origin pr-X-name

## Final Step
Create PRs on GitHub with gh CLI

## UI Requirements
- Clean, minimal like Claude/ChatGPT
- Left sidebar navigation
- Center chat area
- White/gray palette
- Mobile responsive
- Smooth animations

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Supabase (Auth, DB, Realtime)

## Env Placeholders
NEXT_PUBLIC_SUPABASE_URL=placeholder
NEXT_PUBLIC_SUPABASE_ANON_KEY=placeholder
SUPABASE_SERVICE_ROLE_KEY=placeholder
OPENAI_API_KEY=placeholder