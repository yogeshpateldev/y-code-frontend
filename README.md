# Frontend Architecture - Codebase Intelligence Platform (CIP)

This document describes the structure, components, and design patterns of the **CIP Client**, located in the `frontend-main` directory.

---

## 🛠️ Technology Stack

The frontend is built on a modern React meta-framework architecture:
- **Core Framework:** [React 18](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- **Meta-Framework & Routing:** [TanStack Start](https://tanstack.com/router/v1/docs/start/overview) (file-based routing, server-side rendering, and hydration)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) for fluid responsive designs and utility-first styling
- **Components:** [shadcn/ui](https://ui.shadcn.com/) (built on Radix UI primitives) for accessible visual elements
- **Build Tool:** [Vite](https://vite.dev/) configured with automatic backend routing proxies

---

## 📁 Directory Structure

```
frontend-main/
├── src/
│   ├── components/
│   │   ├── ui/               # Reusable shadcn/ui components (buttons, inputs, cards, etc.)
│   │   ├── auth-layout.tsx   # Common layout wrapper for login/register pages
│   │   └── repo-status.tsx   # Visual status badge for indexing jobs
│   │
│   ├── hooks/                # Custom React Hooks
│   │   └── use-mobile.tsx    # Hook to detect mobile viewports
│   │
│   ├── lib/                  # Core helpers and utilities
│   │   ├── auth.ts           # Session manager & fetch wrappers for JWT authentication
│   │   ├── mock-data.ts      # Mock dataset for development fallback
│   │   └── utils.ts          # Tailwind CSS class merger (cn helper)
│   │
│   ├── routes/               # File-based routing definitions
│   │   ├── __root.tsx        # Root HTML shell structure, metadata, & global styles
│   │   ├── index.tsx         # Public marketing landing page
│   │   ├── login.tsx         # Registration/Login forms
│   │   ├── app.tsx           # Dashboard layout container (Sidebar + Header)
│   │   ├── app.index.tsx     # main Dashboard view (stats & search bar)
│   │   ├── app.chat.tsx      # AI Conversation module with source code citations
│   │   ├── app.graph.tsx     # AST node visual relationship layout
│   │   └── app.repositories.tsx # Monitored directories and indexing history
│   │
│   ├── styles.css            # Global CSS styles & Tailwind directives
│   ├── router.tsx            # TanStack Router instances config
│   ├── start.ts              # TanStack Start middleware & SSR configurations
│   └── server.ts             # Entry-point for TanStack server handler
│
├── vite.config.ts            # Vite proxy definitions
└── tsconfig.json             # TypeScript settings
```

---

## 🧭 Routing Architecture (`src/routes/`)

TanStack Router automatically generates static route trees in `src/routeTree.gen.ts` based on the file layout:

### 1. Public Routes
* **`/` (`index.tsx`):** Marketing landing page introducing platform capabilities (AST parsing, hybrid search, AI reasoning).
* **`/login` & `/register` (`login.tsx` / `register.tsx`):** Unauthenticated login, registration, and onboarding flows.

### 2. Authenticated Shell (`app.tsx`)
This layout serves as the parent container for all dashboard activities:
* Wraps downstream routes in a responsive shell containing the **Sidebar** layout (main features, user account, app switcher) and a global top navbar.

### 3. Core App Subroutes
* **`/app` (`app.index.tsx`):** The primary hub display. Displays key platform KPIs (total files, code nodes indexed, query history) and a central codebase query engine.
* **`/app/repositories` (`app.repositories.tsx` / `app.repositories.$id.tsx`):** Repository manager. Allows developers to add codebases, trigger index runs, and monitor ingestion tasks.
* **`/app/chat` (`app.chat.tsx`):** Interactive AI Assistant. Exposes a conversation panel equipped with full semantic search capability, references, and formatted markdown code blocks citing the codebase.
* **`/app/graph` (`app.graph.tsx`):** Interactive visualization screen. Renders class hierarchies and function execution graphs generated during parser execution.
* **`/app/settings` (`app.settings.tsx`):** User profile modifications, AI models configuration, and theme toggling.

---

## 🔒 Authentication & API Integration

All HTTP calls to the backend are consolidated through `src/lib/auth.ts`:

* **Session Storage:** JWT tokens are stored in the client's `localStorage` as `ycode_auth_token`, along with basic user profiles.
* **`apiFetch` Wrapper:** A tailored wrapper around the browser `fetch` API:
  * Automatically injects the `Authorization: Bearer <token>` header if a token is present.
  * Captures `401 Unauthorized` responses, clears expired tokens, and automatically redirects the client browser back to `/login`.

---

## 🔌 Vite Proxy Configuration

To prevent Cross-Origin Resource Sharing (CORS) complications during local development, the [vite.config.ts](file:///c:/Project/Codebase%20Intelligence%20Platform/frontend-main/vite.config.ts) file is configured to proxy all API requests to the Fastify instance:

```ts
proxy: {
  '/auth': 'http://127.0.0.1:3000',
  '/index': 'http://127.0.0.1:3000',
  '/search': 'http://127.0.0.1:3000',
  '/query': 'http://127.0.0.1:3000',
  '/file': 'http://127.0.0.1:3000',
  '/stats': 'http://127.0.0.1:3000',
  '/repositories': 'http://127.0.0.1:3000',
}
```
This ensures that the client code communicates with backend endpoints natively relative to local origin (e.g. `/auth/login` maps correctly).

---

## 🚀 Vercel + Render Deployment & Environment Variables

When deploying YCode as a split application (hosting the frontend client on **Vercel** and the backend API server on **Render**):

### 1. Configure the Frontend Environment Variable
On Vercel, you need to add an environment variable to let the frontend bundle point to your Render backend API directly instead of the local proxy:

1. Go to your project settings in the **Vercel Dashboard**.
2. Navigate to **Environment Variables**.
3. Create a new variable:
   - **Key:** `VITE_API_URL`
   - **Value:** `https://your-backend.onrender.com` (replace with your actual Render service URL, make sure there is no trailing slash).
4. Save and trigger a redeploy of your Vercel project.

### 2. Configure CORS on the Backend
To allow the browser to send requests from your Vercel URL to your Render backend, ensure that CORS is properly allowed on Render by configuring your Vercel domain in your backend settings, or setting up appropriate headers in your Fastify server.

