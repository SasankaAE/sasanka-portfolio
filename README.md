# Sasanka Portfolio

A personal portfolio and content website for Sasanka Akash, built with Next.js and designed for AI engineering, full-stack development, writing, talks, and projects.

**Live site:** https://sasanka.vercel.app

## Tech Stack

- Next.js 15 with the App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Radix UI
- next-themes

## Features

- Responsive portfolio layout
- Light and dark themes
- Projects, posts, talks, courses, setup, and links pages
- Shared content data for portfolio entries
- Draft content support
- Accessible navigation and theme controls
- Metadata and Open Graph configuration

## Getting Started

### Prerequisites

- Node.js 18.18 or newer
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Production Build

```bash
npm run build
npm run start
```

## Project Structure

```text
app/            App Router pages and layouts
components/     Shared UI and page components
components/ui/  Reusable Radix and shadcn-style primitives
content/        Projects, posts, talks, and courses
lib/            Site configuration and utilities
public/         Images, logos, video, and other static assets
```

## Customize the Site

Update the site name, description, URLs, email, and social profiles in `lib/site.ts`.

Manage portfolio content in `content/content.ts`.

- Set `draft: true` to hide an entry.
- Use ISO dates for dated content, for example `2026-11-28`.
- Add or update projects, posts, talks, and courses in their existing arrays.

Static assets live in `public/`. The current portfolio uses:

- `public/media/video.mp4` for the banner video
- `public/logos/` for brand and technology logos
- `public/media/` for other media assets

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run project linting |

## Deployment

The project can be deployed to Vercel:

1. Push the repository to GitHub.
2. Import it into Vercel.
3. Use the default Next.js build settings.
4. Add any required environment variables in the Vercel project settings.
