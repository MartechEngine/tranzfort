# Tranzfort Website

Marketing site for **Tranzfort**, a logistics and supply-chain platform. Built as a modern, performant SPA with marketing pages like Home, Services, Industries, Fleet, Technology, Careers, and Contact.

## Tech Stack

- **Framework**: Vite + React + TypeScript
- **UI Library**: shadcn-ui (Radix UI + Tailwind CSS)
- **Routing**: React Router
- **Styling**: Tailwind CSS

## Getting Started

### Prerequisites

- Node.js >= 18 (Node 20 recommended)
- npm (bundled with Node)

### Installation

```bash
git clone https://github.com/MartechEngine/tranzfort.git
cd tranzfort
npm install
```

### Development Server

```bash
npm run dev
```

Then open the URL printed in the terminal (typically `http://localhost:5173`).

### Production Build

```bash
npm run build
```

The production-ready assets are output to the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

- `src/main.tsx` – App entry point
- `src/App.tsx` – Root layout and routing
- `src/pages/` – Top-level pages (Home, Services, Industries, Fleet, Technology, Careers, Contact, etc.)
- `src/components/` – Shared UI components (navigation, footer, UI library wrappers)
- `src/assets/` – Images and static assets
- `public/` – Public static files (favicon, robots.txt, etc.)

> Note: Internal planning and SEO documentation lives under `docs/` and is intentionally **not** committed to Git.

## Git & CI

- `.gitignore` excludes `node_modules`, build artifacts, `docs/`, and typical secret files like `.env`.
- `.gitattributes` normalizes line endings across platforms.
- GitHub Actions workflow (`.github/workflows/ci.yml`) runs **lint** and **build** on pushes and pull requests targeting `main`.

## Deployment

This is a standard Vite SPA and can be deployed to services like **Netlify**, **Vercel**, or **GitHub Pages**:

1. Build with `npm run build`.
2. Configure your hosting provider to serve the `dist/` directory.
3. Ensure SPA routing fallback (serve `index.html` for unknown routes) is enabled.

