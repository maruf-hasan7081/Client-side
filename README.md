# IdeaVault – Startup Idea Sharing Platform

**Live Site URL:** `ADD_YOUR_LIVE_SITE_URL_HERE`

IdeaVault is a web-based startup idea sharing platform built with Next.js and JavaScript.

## Website Features
- Public Home page with a minimum 3-slide startup/innovation banner, Explore Ideas CTA, 6 Trending Ideas, and two additional sections.
- Email/password authentication, Google Login, protected routes, profile management, and JWT-secured private requests.
- Add Idea, Ideas, private Idea Details, My Ideas update/delete, and My Interactions pages.
- Comment system where users can add comments and edit or delete only their own comments.
- Case-insensitive idea-title search, category filter, global dark/light theme, loading spinner, toast messages, dynamic titles, custom 404 page, and responsive design.

## Local Setup
1. Copy `.env.example` to `.env.local`.
2. Add your Firebase web configuration values.
3. Set `NEXT_PUBLIC_API_URL` to the Express server URL.
4. Run `npm install`.
5. Run `npm run dev`.

## Deployment
Deploy the client to Vercel. Add the same environment variables to Vercel and replace the Live Site URL above with your deployed URL before submission.
