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

## Deploy on Vercel

1. Push the project to a GitHub repository:
   ```bash
   git init && git add . && git commit -m "About me page"
   git branch -M main
   git remote add origin https://github.com/<you>/aboutme.git
   git push -u origin main
   ```
2. Go to https://vercel.com/new, import the repository and click **Deploy**. Vercel detects Next.js on its own, so no settings or environment variables are needed.
3. Optional: add a custom domain under **Project → Settings → Domains**.

You can also deploy with the CLI: `npx vercel` for a preview, then `npx vercel --prod`.
