# Mahdi Mahmoudi — Personal Website

A dark, editorial-style personal portfolio built with **Next.js App Router**, **TypeScript**, **next-intl**, **Framer Motion**, and JSON content files.

## Features

- English (`/en`) and Persian (`/fa`) with RTL layout support.
- Locale switching that preserves the current route.
- Responsive layout with animated hero artwork, scroll reveals, hover states and ambient effects.
- All portfolio content lives in `data/content.json`.
- All UI translations live in `messages/en.json` and `messages/fa.json`.
- No CMS, admin panel, database server or external API required.

## Getting started

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000/en](http://localhost:3000/en) or [http://localhost:3000/fa](http://localhost:3000/fa).

```bash
npm run build
npm start
```

## Editing content

Edit `data/content.json` to update profile information, projects and articles. The `projects` and `articles` arrays are rendered on the home page. Keep each item's `id` unique.

Edit the translation files to change any visible interface text:

- `messages/en.json`
- `messages/fa.json`

To add another language:
1. Add its locale code to `src/i18n/routing.ts`.
2. Add a matching `messages/<locale>.json` file with the same message keys.
3. Add the locale to `src/app/[locale]/layout.tsx` validation (or derive it from `routing.locales`).

The layout automatically sets `lang` and `dir` (`fa` is RTL).

## About `db-json`

This project uses the npm package [`db-json`](https://www.npmjs.com/package/db-json) in the server-only content adapter at `src/lib/content.ts`. It creates a typed in-memory database from the JSON content and runs the package query layer on the server. The editable source of truth remains `data/content.json`.

**Important package limitation:** `db-json` (v0.1.0) is an old in-memory JSON database library; it does not provide durable file persistence or safe concurrent writes by itself. This site is intentionally read-only and static, so the JSON file is read during server rendering/build and is not modified at runtime. Edit the source JSON directly and redeploy. Do not expose write operations through public routes.

If by “dbjson” you meant a different package than npm's `db-json`, replace the adapter in `src/lib/content.ts`; the rest of the site is independent of that choice.

## Project structure

```text
.
├── data/
│   └── content.json
├── messages/
│   ├── en.json
│   └── fa.json
├── src/
│   ├── app/[locale]/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   ├── i18n/
│   └── lib/
├── next.config.ts
└── package.json
```

## Personalization checklist

Before publishing, update:
- The LinkedIn URL in `src/components/site-shell.tsx`.
- The contact email in `src/components/site-shell.tsx` and `src/app/[locale]/page.tsx`.
- Project descriptions in `data/content.json` to match what you are comfortable making public.
- Article cards when real posts are published.

### Persian typography

The `/fa` locale uses the self-hosted **Vazir** font through `@fontsource/vazir` (weights 400, 500, 700, and 900). The English locale keeps its existing typography. Font assets are installed locally with `npm install`; they are not fetched from Google Fonts at runtime.
