# Sri Raja Hotel

Coming-soon landing page for **Sri Raja Hotel** restaurant — built with React, TypeScript, Vite, Tailwind CSS, and React Router.

## Tech stack

- **React 19** + **TypeScript**
- **Vite** — dev server and production builds
- **Tailwind CSS v4** — theme colors in `tailwind.config.js` + `src/styles/theme.ts`
- **React Router** — SPA routing with lazy-loaded pages
- **react-helmet-async** — per-page SEO meta tags

## Prerequisites

- Node.js 18+
- npm 9+
- Firebase CLI (for deployment): `npm install -g firebase-tools`

## Installation

```bash
npm install
```

Copy environment variables (optional):

```bash
cp .env.example .env
```

## Local development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
```

Output is written to `dist/` — static files ready for Firebase Hosting.

Preview production build locally:

```bash
npm run preview
```

## Lint

```bash
npm run lint
```

## Deployment — Firebase Hosting

Configured for Firebase project **arivoli-academy**, hosting site **sri-raja-hotel**.

| Item | Value |
|------|--------|
| Firebase project | `arivoli-academy` |
| Hosting site | `sri-raja-hotel` |
| Default URL | https://sri-raja-hotel.web.app |

1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login: `firebase login`
3. Build and deploy:

```bash
npm run build
firebase deploy --only hosting:sri-raja-hotel
```

`firebase.json` and `.firebaserc` are already set up — no `firebase init` needed unless you change project or site.

## Project structure

```
src/
├── components/
│   ├── common/       # PageBanner, PageSeo, CardContainer, …
│   └── layout/       # Header, Footer, MainLayout
├── constants/        # ROUTES, SEO, env
├── data/             # Site content for the landing page
├── pages/            # HomePage, NotFoundPage
├── routes/           # AppRoutes.tsx
├── styles/
└── utils/
public/
└── logo.svg          # Placeholder 150×150 logo — replace with your image
```

## Logo

A placeholder logo lives at `public/logo.svg` (150×150). Replace it with your actual logo file (PNG or SVG), then update `LOGO_SRC` in `src/constants/assets.ts` if the filename changes (e.g. `/logo.png`).

## Environment variables

| Variable | Description |
|----------|-------------|
| `VITE_APP_NAME` | Application display name |
| `VITE_APP_ENV` | `development` or `production` |

## Future expansion (not implemented)

Architecture is prepared for additional pages, CMS/API integration, and backend services.

## License

Private — Sri Raja Hotel.
