# Codebase Intelligence Platform (CIP) — Frontend

This directory contains the **CIP Web Client** (`frontend-main`), built with React 19, TypeScript, TanStack Start, Tailwind CSS v4, and shadcn/ui. It provides the web interface for repository indexing, AI codebase chat with inline source citations, AST dependency graph visualization, architecture/security/testing analytics, and admin management.

---

## 🛠️ Tech Stack

- **Core Framework:** [React 19](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- **Meta-Framework & Routing:** [TanStack Start](https://tanstack.com/start/latest) & [TanStack Router](https://tanstack.com/router/latest) (file-based routing + SSR)
- **Data Fetching:** [TanStack Query](https://tanstack.com/query/latest)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- **UI Primitives & Icons:** [shadcn/ui](https://ui.shadcn.com/) (Radix UI), [Lucide React](https://lucide.dev/), [Recharts](https://recharts.org/), [Sonner](https://sonner.emilkowal.ski/)
- **Forms & Validation:** `react-hook-form` + `zod`
- **Build & Deployment:** [Vite](https://vite.dev/) + [Nitro](https://nitro.build/) (configured with the `vercel` preset)

---

## 📁 Directory Structure

```text
frontend-main/
├── src/
│   ├── components/
│   │   ├── ui/                    # Reusable shadcn/ui components (Radix primitives)
│   │   ├── auth-layout.tsx        # Shared layout wrapper for auth pages
│   │   ├── markdown-renderer.tsx  # Markdown & code-block renderer for AI responses
│   │   └── repo-status.tsx        # Indexing status badge component
│   │
│   ├── hooks/
│   │   └── use-mobile.tsx         # Responsive mobile viewport hook
│   │
│   ├── lib/
│   │   ├── auth.ts                # JWT storage, `getApiUrl`, & `apiFetch` wrapper
│   │   ├── error-capture.ts       # Client error capture utilities
│   │   ├── error-page.ts          # Error page helpers
│   │   ├── error-reporting.ts     # Error reporting helpers
│   │   ├── mock-data.ts           # Fallback mock data for UI development
│   │   └── utils.ts               # `cn()` Tailwind class merge helper
│   │
│   ├── routes/                    # File-based TanStack Router routes
│   │   ├── __root.tsx             # Root HTML shell, providers, & global styles
│   │   ├── index.tsx              # Public landing page (`/`)
│   │   ├── login.tsx              # Login page (`/login`)
│   │   ├── register.tsx           # OTP-verified registration page (`/register`)
│   │   ├── forgot-password.tsx    # Password reset flow (`/forgot-password`)
│   │   ├── auth.callback.tsx      # GitHub OAuth callback handler (`/auth/callback`)
│   │   ├── app.tsx                # Authenticated dashboard shell (sidebar + header)
│   │   ├── app.index.tsx          # Dashboard overview & quick search (`/app`)
│   │   ├── app.repositories.index.tsx # Repository list & indexer (`/app/repositories`)
│   │   ├── app.repositories.$id.tsx   # Repository detail view (`/app/repositories/:id`)
│   │   ├── app.chat.tsx           # Grounded AI Q&A chat (`/app/chat`)
│   │   ├── app.graph.tsx          # Interactive AST dependency graph (`/app/graph`)
│   │   ├── app.architecture.tsx   # Codebase structure & impact analysis (`/app/architecture`)
│   │   ├── app.security.tsx       # Security audit findings (`/app/security`)
│   │   ├── app.testing.tsx        # Testing & maintainability metrics (`/app/testing`)
│   │   ├── app.settings.tsx       # User profile, LLM provider, & API keys (`/app/settings`)
│   │   └── app.admin.tsx          # Admin dashboard (`/app/admin`)
│   │
│   ├── types/
│   │   └── repository.ts          # Shared TypeScript interfaces for repositories
│   ├── router.tsx                 # TanStack Router configuration
│   ├── routeTree.gen.ts           # Auto-generated route tree (do not edit manually)
│   ├── start.ts                   # TanStack Start entry config
│   ├── server.ts                  # SSR server entry point
│   └── styles.css                 # Global CSS & Tailwind v4 directives
│
├── vite.config.ts                 # Vite, Nitro, & local API proxy configuration
├── tsconfig.json                  # TypeScript configuration (`@/*` -> `./src/*`)
├── components.json                # shadcn/ui configuration
└── package.json                   # Scripts & dependencies
```

---

## ⚡ Quick Start

### 1. Prerequisites
- **Node.js** v18+ and **pnpm**
- Running **backend** server on `http://127.0.0.1:3000` (see [`../backend/README.md`](../backend/README.md))

### 2. Install Dependencies
From the monorepo root (recommended) or inside `frontend-main/`:
```bash
pnpm install
```

### 3. Configure Environment Variables
Create `frontend-main/.env` (optional for local dev, required for production deployments):

```env
VITE_ENV=development
VITE_API_URL=http://localhost:3000
```

> **Note:** In `src/lib/auth.ts`, when running on `localhost` or `127.0.0.1`, API requests automatically target `http://localhost:3000`. In deployed environments, requests use `VITE_API_URL`.

### 4. Available Scripts

```bash
# Start development server (http://localhost:5173)
pnpm run dev

# Build for production
pnpm run build

# Build in development mode
pnpm run build:dev

# Preview production build
pnpm run preview

# Lint & format
pnpm run lint
pnpm run format
```

---

## 🧭 Routing & Features

TanStack Router auto-generates `src/routeTree.gen.ts` from `src/routes/`.

### Public Routes
- **`/` (`index.tsx`):** Marketing & feature overview landing page.
- **`/login` (`login.tsx`):** Email/password sign-in and GitHub OAuth entry.
- **`/register` (`register.tsx`):** Account creation with 6-digit email OTP verification.
- **`/forgot-password` (`forgot-password.tsx`):** OTP-based password reset flow.
- **`/auth/callback` (`auth.callback.tsx`):** Completes GitHub OAuth login and stores the JWT.

### Authenticated Dashboard (`/app/*`)
Protected by the layout shell in `src/routes/app.tsx`:
- **`/app` (`app.index.tsx`):** Overview KPIs, recent activity, and quick semantic search.
- **`/app/repositories` (`app.repositories.index.tsx`) & `/app/repositories/:id` (`app.repositories.$id.tsx`):** Index local paths or GitHub repositories, inspect parsed files, and manage repositories.
- **`/app/chat` (`app.chat.tsx`):** Persistent multi-turn AI chat grounded in indexed code with clickable file/line citations.
- **`/app/graph` (`app.graph.tsx`):** Interactive AST and import dependency graph viewer.
- **`/app/architecture` (`app.architecture.tsx`):** Module structure, dead-code, duplicate-code, and impact analysis.
- **`/app/security` (`app.security.tsx`):** Static security findings and severity breakdown.
- **`/app/testing` (`app.testing.tsx`):** Test coverage heuristics and maintainability metrics.
- **`/app/settings` (`app.settings.tsx`):** Configure LLM provider (`gemini` / `groq`), model names, and API keys.
- **`/app/admin` (`app.admin.tsx`):** Platform stats, user role management, and global repository oversight (admin role required).

---

## 🔒 Authentication & API Client

HTTP communication is centralized in [`src/lib/auth.ts`](src/lib/auth.ts):
- **Token Storage:** Stores the JWT in `localStorage` under `ycode_auth_token` and the user object under `ycode_auth_user`.
- **`apiFetch(url, options)`:** Automatically attaches `Authorization: Bearer <token>`, resolves the backend base URL, and redirects to `/login` on `401 Unauthorized` responses.

---

## 🔌 Local Dev Proxy & Production Deployment

During local development, [`vite.config.ts`](vite.config.ts) proxies `/auth`, `/index`, `/search`, `/query`, `/file`, `/stats`, `/repositories`, `/settings`, and `/admin` to `http://127.0.0.1:3000`.

For split production deployment (e.g., **Vercel** for `frontend-main` + **Render** for `backend`):
1. Set `VITE_API_URL` in your frontend hosting environment variables to your backend URL (e.g. `https://your-backend.onrender.com`, without a trailing slash).
2. Add your frontend origin to `ALLOWED_ORIGINS` and `FRONTEND_URL` in the backend environment variables so CORS and OAuth redirects work properly.
