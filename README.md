Project Ego is a Next.js 14 app for Claude-style negotiation and dispute resolution.

## Getting Started

Copy the environment template and add Supabase credentials:

```bash
cp .env.example .env.local
```

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

The main workspace UI lives in `src/app/page.tsx`, and auth starts at `src/app/auth/page.tsx`.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Scripts

- `npm run dev` - start the dev server
- `npm run test` - run unit tests
- `npm run lint` - lint the project
