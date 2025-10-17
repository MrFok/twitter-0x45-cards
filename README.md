# Twitter Profile Card Grid

A Next.js + TypeScript application that showcases a curated list of Twitter creators in a responsive grid of profile cards. Each card highlights the creator’s banner, profile image, display name, and username for a visually appealing gallery that looks great on any device.

## Features

- 🚀 Built with Next.js 15 App Router for effortless Vercel deployment
- 🔷 Written in TypeScript with a modern, maintainable architecture
- 🎨 Tailwind CSS styling with dark mode-aware design touches
- 🖼️ Next.js `Image` component for optimized remote images sourced from Twitter CDN
- 📱 Responsive CSS grid layout that adapts from mobile to large screens

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

## Project Structure

- `app/` – App Router entry, global styles, and metadata
- `components/ProfileCard.tsx` – Reusable card component for each profile
- `lib/profiles.ts` – Hardcoded sample Twitter profile data
- `next.config.ts` – Remote image configuration for Twitter assets

## Deployment

This project is ready to deploy on [Vercel](https://vercel.com/). Simply connect your repository and push to the configured branch—Vercel will handle the rest.

