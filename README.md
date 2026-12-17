<!-- This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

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

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details. -->


# Live Poll Studio

An interactive full-stack polling platform built with Next.js (App Router), TypeScript, Tailwind CSS, Prisma, and SQLite. Organizers can create and customize polls with live previews, share public voting links, and track responses on an analytics dashboard.

## Features
- **Organizer Dashboard & Editor:** Create, edit, and toggle polls between `LIVE` and `PAUSED` states.
- **Live Theme Customization:** Customize background color, background image, button color, text color, logo upload, and logo placement (`top-left` or `top-right`) with real-time preview.
- **Public Voting Page:** Applies saved organizer branding, supports optional participant names, handles paused/invalid states, and shows live percentage results after voting.
- **Duplicate Vote Prevention:** Session-based duplicate vote blocking enforced by a database unique constraint (`@@unique([pollId, sessionId])`).
- **Analytics & Reporting:** Total votes, leading choice, vote distribution bar chart, voting activity line chart, date range filter, paginated recent responses table, manual refresh, and CSV export.

## Tech Stack
- **Frontend:** Next.js 14 (App Router), React, TypeScript, Tailwind CSS, Recharts
- **Backend:** Next.js API Routes, Zod (server-side validation)
- **Database:** SQLite with Prisma ORM

## Installation & Local Setup

1. **Clone the repository**
   ```bash
   git clone <YOUR_GITHUB_REPO_URL>
   cd live-poll-studio