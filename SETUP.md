# Project Ego - Setup & Run Guide

Complete step-by-step guide to set up and run the Project Ego application locally.

---

## Table of Contents

1. [Overview](#overview)
2. [Prerequisites](#prerequisites)
3. [Quick Start](#quick-start)
4. [Detailed Setup](#detailed-setup)
5. [Environment Variables](#environment-variables)
6. [Running the App](#running-the-app)
7. [Testing](#testing)
8. [Building for Production](#building-for-production)
9. [Deployment](#deployment)
10. [Troubleshooting](#troubleshooting)

---

## Overview

**Project Ego** is an AI-powered dispute resolution platform featuring Artificial Alter Egos (AAEs) — AI agents that represent users in negotiations.

### Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Database:** Supabase (PostgreSQL + Auth + Realtime)
- **Testing:** Jest + React Testing Library
- **Deployment:** Vercel (recommended)

---

## Prerequisites

Before you begin, ensure you have:

### Required Software

| Tool | Version | Installation |
|------|---------|--------------|
| Node.js | 18.x or 20.x | [nodejs.org](https://nodejs.org) or `brew install node` |
| npm | 9.x+ | Comes with Node.js |
| Git | 2.x+ | [git-scm.com](https://git-scm.com) or `brew install git` |

### Optional but Recommended

| Tool | Purpose | Installation |
|------|---------|--------------|
| pnpm | Faster package manager | `npm install -g pnpm` |
| VS Code | Recommended IDE | [code.visualstudio.com](https://code.visualstudio.com) |

### Verify Installation

```bash
# Check versions
node --version    # Should show v18.x.x or v20.x.x
npm --version     # Should show 9.x.x or higher
git --version     # Should show 2.x.x or higher
```

---

## Quick Start

For experienced developers:

```bash
# 1. Clone the repo
git clone https://github.com/Aravinth17/ProjectEgo.git
cd ProjectEgo

# 2. Install dependencies
npm install

# 3. Set up environment
cp .env.local.example .env.local
# Edit .env.local with your Supabase credentials

# 4. Run dev server
npm run dev

# 5. Open http://localhost:3000
```

---

## Detailed Setup

### Step 1: Clone the Repository

```bash
# Clone the repo
git clone https://github.com/Aravinth17/ProjectEgo.git

# Navigate to project directory
cd ProjectEgo

# Verify you're on the right branch (main or pr-9-setup-guide)
git branch
```

### Step 2: Install Dependencies

```bash
# Using npm (default)
npm install

# OR using pnpm (faster)
pnpm install

# OR using yarn
yarn install
```

**This will install:**
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui components
- Supabase client libraries
- Jest + React Testing Library
- All other project dependencies

**Installation time:** ~2-5 minutes depending on connection speed

### Step 3: Set Up Supabase

You have two options:

#### Option A: Supabase Cloud (Recommended for beginners)

1. Go to [supabase.com](https://supabase.com) and sign up
2. Click "New Project"
3. Enter project name: `project-ego`
4. Choose a database password (save this!)
5. Choose region closest to you (e.g., `us-west-2` for West Coast)
6. Click "Create new project"
7. Wait ~2 minutes for provisioning
8. Go to Project Settings → API
9. Copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role secret` → `SUPABASE_SERVICE_ROLE_KEY` (keep secret!)

#### Option B: Local Supabase (Advanced)

```bash
# Install Supabase CLI
brew install supabase/tap/supabase

# Start local Supabase
supabase start

# Get credentials from output
# Project URL: http://localhost:54321
# anon key: <shown in output>
# service_role key: <shown in output>
```

### Step 4: Set Up Environment Variables

```bash
# Copy example file
cp .env.local.example .env.local

# Open in your editor
# macOS:
open -e .env.local

# OR using VS Code:
code .env.local
```

**Fill in your credentials:**

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here

# OpenAI API (for AAE responses - optional for development)
OPENAI_API_KEY=sk-your-openai-key-here

# Optional: Analytics, monitoring, etc.
# NEXT_PUBLIC_ANALYTICS_ID=
```

**⚠️ Security Note:** Never commit `.env.local` to Git. It's already in `.gitignore`.

### Step 5: Set Up Database Schema

#### For Supabase Cloud:

1. Go to Supabase Dashboard → Table Editor
2. Run the SQL from `supabase/migrations/` files (if provided)
3. Or use Supabase CLI:

```bash
# Login to Supabase
supabase login

# Link your project
supabase link --project-ref your-project-id

# Push migrations
supabase db push
```

#### Required Tables:

The app expects these tables (created automatically or via migrations):

- `profiles` - User profiles
- `disputes` - Dispute records
- `messages` - Chat messages
- `negotiation_messages` - Negotiation chat
- `negotiation_proposals` - Proposals/counter-proposals
- `resolutions` - Resolution records

### Step 6: Install Recommended VS Code Extensions

If using VS Code, install:

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Tailwind CSS IntelliSense** - Tailwind autocomplete
- **TypeScript Importer** - Auto-imports

---

## Running the App

### Development Mode

```bash
# Start the development server
npm run dev

# Or with pnpm
pnpm dev
```

**Output:**
```
> project-ego@0.1.0 dev
> next dev

  ▲ Next.js 16.x.x
  - Local:        http://localhost:3000
  - Network:      http://192.168.x.x:3000
  - Environments: .env.local
  - Experiments (use with caution):
    · nodeMiddleware

 ✓ Starting...
 ✓ Ready in 2.5s
```

**Open:** http://localhost:3000

### Features Available at Each Stage

| Feature | URL | Description |
|---------|-----|-------------|
| Home | `/` | Landing page with navigation |
| Auth | `/auth` | Login/signup with Supabase |
| Onboarding | `/onboarding` | Questionnaire + AAE creation |
| Chat | `/chat` | Chat interface with AAE |
| Disputes | `/disputes` | List and create disputes |
| Protocol | `/protocol` | AAE workflow management |
| Negotiation | `/negotiation` | Proposal/counter-proposal |
| Resolution | `/resolution` | Approve/reject resolutions |
| Multi-party | `/multiparty` | 3+ participant disputes |

---

## Testing

### Run All Tests

```bash
# Run tests once
npm test

# Run tests in watch mode (during development)
npm test -- --watch

# Run with coverage report
npm test -- --coverage
```

**Expected output:**
```
PASS  src/__tests__/auth-form.test.tsx
PASS  src/__tests__/sidebar.test.tsx
PASS  src/__tests__/resolution-view.test.tsx
PASS  src/__tests__/multiparty-view.test.tsx
PASS  src/__tests__/protocol-view.test.tsx
PASS  src/__tests__/negotiation-view.test.tsx
PASS  src/__tests__/onboarding-form.test.tsx
PASS  src/__tests__/dispute-form.test.tsx
PASS  src/__tests__/dispute-list.test.tsx
PASS  src/__tests__/chat-composer.test.tsx
PASS  src/__tests__/chat-thread.test.tsx
PASS  src/__tests__/profile.test.ts

Test Suites: 12 passed, 12 total
Tests:       13 passed, 13 total
```

### Test Structure

```
src/__tests__/
├── auth-form.test.tsx        # Authentication forms
├── chat-composer.test.tsx    # Message input
├── chat-thread.test.tsx      # Message display
├── dispute-form.test.tsx     # Dispute creation
├── dispute-list.test.tsx     # Dispute listing
├── multiparty-view.test.tsx  # Multi-party UI
├── negotiation-view.test.tsx # Negotiation UI
├── onboarding-form.test.tsx  # Onboarding flow
├── profile.test.ts           # Profile utilities
├── protocol-view.test.tsx    # Protocol UI
├── resolution-view.test.tsx  # Resolution UI
└── sidebar.test.tsx          # Navigation
```

---

## Building for Production

```bash
# Create optimized production build
npm run build
```

**Output:**
```
> project-ego@0.1.0 build
> next build

  ▲ Next.js 16.x.x

 ✓ Linting and checking validity of types
 ✓ Creating an optimized production build
 ✓ Compiled successfully
 ✓ Collecting page data
 ✓ Generating static pages (12/12)
 ✓ Finalizing page optimization
```

### Test Production Build Locally

```bash
# Build first
npm run build

# Start production server
npm start

# Open http://localhost:3000
```

---

## Deployment

### Deploy to Vercel (Recommended)

#### Option 1: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts:
# - Link to existing project? No
# - Project name: project-ego
# - Directory: ./
```

#### Option 2: GitHub Integration

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Add New Project"
4. Import from GitHub
5. Select `Aravinth17/ProjectEgo`
6. Configure:
   - Framework: Next.js
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `dist` (or leave default)
7. Add Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `OPENAI_API_KEY`
8. Click "Deploy"

#### Post-Deployment

1. Add your Vercel domain to Supabase:
   - Supabase Dashboard → Authentication → URL Configuration
   - Add `https://your-project.vercel.app` to allowed URLs

2. Update Supabase redirect URLs:
   - Site URL: `https://your-project.vercel.app`
   - Redirect URLs: `https://your-project.vercel.app/auth/callback`

---

## Troubleshooting

### Issue: `npm install` fails

**Symptoms:** Error during package installation

**Solutions:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Use pnpm instead
npm install -g pnpm
pnpm install
```

### Issue: Supabase connection errors

**Symptoms:** "Failed to fetch" or auth errors

**Solutions:**
1. Verify `.env.local` values match Supabase dashboard
2. Check Supabase project is active (not paused)
3. Ensure `NEXT_PUBLIC_` prefix on browser-exposed keys
4. Try local Supabase if cloud fails: `supabase start`

### Issue: Build fails with TypeScript errors

**Symptoms:** `tsc` compilation errors

**Solutions:**
```bash
# Check types
npx tsc --noEmit

# Fix linting issues
npm run lint -- --fix

# Skip type checking (temporary)
npm run build -- --no-lint
```

### Issue: Tests fail

**Symptoms:** Jest errors or failing tests

**Solutions:**
```bash
# Update snapshots if needed
npm test -- --updateSnapshot

# Run specific test
npm test -- auth-form.test.tsx

# Check Jest config
npx jest --showConfig
```

### Issue: Styles not loading

**Symptoms:** Unstyled components

**Solutions:**
```bash
# Rebuild Tailwind
npx tailwindcss -i ./src/app/globals.css -o ./dist/output.css

# Check globals.css exists in src/app/
ls src/app/globals.css
```

### Issue: OpenAI/AAE responses not working

**Symptoms:** AAE shows no response

**Solutions:**
1. Verify `OPENAI_API_KEY` is set
2. Check API key has credits
3. Look for rate limit errors in console
4. Development fallback: responses are stubbed if no API key

---

## Development Workflow

### Daily Development

```bash
# 1. Pull latest changes
git pull origin main

# 2. Install any new dependencies
npm install

# 3. Run dev server
npm run dev

# 4. In another terminal, run tests
npm test -- --watch
```

### Before Committing

```bash
# Run tests
npm test

# Check types
npx tsc --noEmit

# Lint code
npm run lint

# Build (catches production issues)
npm run build
```

---

## Useful Commands Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm start` | Start production server |
| `npm test` | Run tests |
| `npm test -- --watch` | Run tests in watch mode |
| `npm run lint` | Check code style |
| `npm run lint -- --fix` | Fix code style issues |

---

## Next Steps

After setup:

1. **Create an account** via `/auth`
2. **Complete onboarding** at `/onboarding`
3. **Create your first AAE** during onboarding
4. **Start a dispute** at `/disputes`
5. **Negotiate** at `/negotiation`

---

## Support

- **Documentation:** See individual component docs in `src/components/*/`
- **Issues:** Create GitHub issue at https://github.com/Aravinth17/ProjectEgo/issues
- **Supabase Docs:** https://supabase.com/docs
- **Next.js Docs:** https://nextjs.org/docs

---

**Happy building! 🚀**