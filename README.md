# Project Ego 🤖⚖️

**AI-Powered Dispute Resolution with Artificial Alter Egos (AAEs)**

A Next.js application for intelligent negotiation and dispute resolution, where AI agents (AAEs) represent users in structured negotiations.

[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-green)](https://supabase.com/)
[![Tests](https://img.shields.io/badge/tests-13%20passing-brightgreen)]()

---

## 🎯 What is Project Ego?

Project Ego enables users to:

- **Create an AI Alter Ego (AAE)** — An AI agent that learns your preferences and negotiation style
- **Initiate disputes** — Define issues, boundaries, and desired outcomes
- **Negotiate automatically** — Your AAE negotiates with other AAEs on your behalf
- **Reach resolutions** — Structured proposal/counter-proposal workflow
- **Handle multi-party disputes** — Support for 3+ participants

### Core Concepts

| Feature | Description |
|---------|-------------|
| **AAE** | Artificial Alter Ego — your AI representative |
| **Dispute** | A conflict between two or more parties |
| **Protocol** | Workflow rules for AAE interactions |
| **Negotiation** | Structured back-and-forth with proposals |
| **Resolution** | Final agreement reached by all parties |

---

## 🚀 Quick Start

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

📖 **[Full Setup Guide →](./SETUP.md)**

---

## 🏗️ Architecture

### Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **Database:** [Supabase](https://supabase.com/) (PostgreSQL + Auth + Realtime)
- **Testing:** [Jest](https://jestjs.io/) + [React Testing Library](https://testing-library.com/)
- **Deployment:** [Vercel](https://vercel.com/)

### Project Structure

```
project-ego/
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── auth/           # Authentication
│   │   ├── chat/           # Chat interface
│   │   ├── disputes/       # Dispute management
│   │   ├── multiparty/     # Multi-party disputes
│   │   ├── negotiation/    # Negotiation UI
│   │   ├── onboarding/     # User onboarding
│   │   ├── protocol/       # AAE protocol workflow
│   │   └── resolution/     # Resolution UI
│   ├── components/          # React components
│   │   ├── auth/           # Auth forms
│   │   ├── chat/           # Chat components
│   │   ├── disputes/       # Dispute UI
│   │   ├── layout/         # Layout components
│   │   ├── multiparty/     # Multi-party UI
│   │   ├── negotiation/    # Negotiation components
│   │   ├── onboarding/     # Onboarding forms
│   │   ├── protocol/       # Protocol UI
│   │   ├── resolution/     # Resolution components
│   │   └── ui/             # shadcn/ui components
│   ├── lib/                 # Utilities and types
│   │   ├── negotiation/    # Negotiation types
│   │   └── resolution/     # Resolution types
│   ├── __tests__/          # Test files
│   └── middleware.ts       # Next.js middleware
├── public/                  # Static assets
├── .env.local.example      # Environment template
├── SETUP.md                # Detailed setup guide
├── next.config.js          # Next.js config
├── tailwind.config.ts      # Tailwind config
├── jest.config.js          # Jest config
└── package.json            # Dependencies
```

---

## 📋 Features

### Implemented (8 PRs)

| PR | Feature | Status |
|----|---------|--------|
| PR-1 | **Scaffold & Auth** — Next.js setup, Supabase auth, layout | ✅ Complete |
| PR-2 | **Onboarding & AAE** — Questionnaire, personality profile, AAE creation | ✅ Complete |
| PR-3 | **Chat Interface** — Claude-style UI, real-time messaging | ✅ Complete |
| PR-4 | **Dispute Initiation** — Create disputes, participant selection | ✅ Complete |
| PR-5 | **AAE Protocol** — Workflow management for AAE interactions | ✅ Complete |
| PR-6 | **Negotiation Engine** — Proposals, counter-proposals, real-time updates | ✅ Complete |
| PR-7 | **Resolution** — Resolution UI, approval/rejection flows | ✅ Complete |
| PR-8 | **Multi-party Support** — 3+ participant disputes | ✅ Complete |
| PR-9 | **Setup Guide** — Documentation and setup instructions | ✅ Complete |

### Key Capabilities

- 🔐 **Authentication** — Email/password via Supabase Auth
- 🤖 **AAE Creation** — Personality questionnaire generates AI profile
- 💬 **Chat Interface** — Real-time messaging with Supabase Realtime
- ⚖️ **Dispute Management** — Create, list, and manage disputes
- 🔄 **Negotiation Engine** — Structured proposal system
- ✅ **Resolution Flow** — Approve or reject final agreements
- 👥 **Multi-party** — Support for complex multi-stakeholder disputes
- 🧪 **Tested** — 12 test suites, 13 tests passing

---

## 🧪 Testing

```bash
# Run all tests
npm test

# Run in watch mode
npm test -- --watch

# Run with coverage
npm test -- --coverage
```

**Current Status:** ✅ 12 test suites passing, 13 tests total

---

## 🚢 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Login and deploy
vercel login
vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com).

### Environment Variables

Required for production:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server only) |
| `OPENAI_API_KEY` | OpenAI API key (for AAE responses) |

---

## 📚 Documentation

- **[SETUP.md](./SETUP.md)** — Complete setup and run guide
- **[Supabase Docs](https://supabase.com/docs)** — Database and auth
- **[Next.js Docs](https://nextjs.org/docs)** — Framework documentation
- **[shadcn/ui](https://ui.shadcn.com/)** — UI component library

---

## 🤝 Contributing

This project was built through 9 incremental PRs:

1. `pr-1-scaffold` — Foundation
2. `pr-2-onboarding` — User onboarding
3. `pr-3-chat` — Chat interface
4. `pr-4-dispute` — Dispute creation
5. `pr-5-protocol` — AAE protocol
6. `pr-6-negotiation` — Negotiation engine
7. `pr-7-resolution` — Resolution UI
8. `pr-8-multiparty` — Multi-party support
9. `pr-9-setup-guide` — Documentation

---

## 📝 License

[MIT](LICENSE) — Created by Aravinth Paranan

---

## 🙏 Acknowledgments

- Built with [OpenClaw](https://openclaw.ai/) agent assistance
- UI inspired by Claude/ChatGPT interfaces
- AAE concept inspired by AI agent research

---

**Ready to build?** Start with the [Setup Guide](./SETUP.md) 🚀