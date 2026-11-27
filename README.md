# Rauan Kudabay — About me

A one-page personal site built with Next.js (App Router) and Tailwind CSS v4. It is mobile-first, has light and dark mode, and switches between English and Russian.

## Setup

Requirements: Node.js 18.18 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Editing content

All text, projects and contacts live in [`lib/content.ts`](lib/content.ts):

- `GITHUB_URL`: set this to your GitHub profile URL.
- `projects`: project cards (name, stack, EN/RU description, optional link).
- `t.en` / `t.ru`: every other piece of text, in both languages.

The page layout is in `app/page.tsx`. Theme and language choices are saved in `localStorage`. On a first visit, the system theme and browser language are used.


You can also deploy with the CLI: `npx vercel` for a preview, then `npx vercel --prod`.
