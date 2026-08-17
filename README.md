# IdeaVault – Startup Idea Sharing Platform

**Live Site URL:** `ADD_YOUR_VERCEL_URL_HERE`

IdeaVault is a Next.js + JavaScript client for a community platform where users publish startup ideas, discover concepts, discuss them, and validate assumptions.

## Key features
- Public home page with 3-slide innovation banner, 6 server-limited trending ideas, Popular Categories, and How It Works sections.
- Firebase email/password authentication plus Google login, protected client routes, persistent auth restore, and JWT-secured server requests.
- Full startup idea CRUD: Add Idea, all Ideas, private Idea Details, My Ideas update modal, and delete confirmation modal.
- Comment interaction system with add/edit/delete ownership rules and a My Interactions activity page.
- Case-insensitive title search, category filter, optional date range filter, global dark/light mode, loaders, toast notifications, dynamic titles, and custom 404.
- Optional enhancements: likes, bookmark collection/page, and a trending score based on likes/comments with recent ideas preferred on ties.
- Responsive layouts for mobile, tablet, and desktop with consistent cards, spacing, typography, and button styles.

## Local setup
1. Copy `.env.example` to `.env.local`.
2. Create a Firebase Web app, enable Email/Password and Google providers, and paste the public Firebase config values.
3. Set `NEXT_PUBLIC_API_URL` to your Express server URL.
4. Run `npm install` then `npm run dev`.

## Deployment
Deploy this repository to Vercel. Add every `.env.local` variable in Vercel project environment settings and update the Live Site URL above before submission.

## Important assignment note
This client is intentionally separate from the Express server repository so both client-side and server-side GitHub requirements can be satisfied independently.
