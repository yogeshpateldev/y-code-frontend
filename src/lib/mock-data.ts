export type RepoStatus = "indexed" | "indexing" | "failed" | "queued";

export interface Repository {
  id: string;
  name: string;
  owner: string;
  language: string;
  stars: number;
  files: number;
  status: RepoStatus;
  lastIndexed: string;
  description: string;
  branch: string;
}

export const repositories: Repository[] = [
  { id: "1", name: "next-commerce", owner: "vercel", language: "TypeScript", stars: 12480, files: 1284, status: "indexed", lastIndexed: "2h ago", description: "Modern commerce starter built on Next.js with edge rendering.", branch: "main" },
  { id: "2", name: "linear-cli", owner: "linear", language: "Rust", stars: 4210, files: 342, status: "indexed", lastIndexed: "5h ago", description: "Blazing fast CLI for managing Linear issues from your terminal.", branch: "main" },
  { id: "3", name: "supabase", owner: "supabase", language: "TypeScript", stars: 68420, files: 5124, status: "indexing", lastIndexed: "indexing...", description: "The open source Firebase alternative.", branch: "master" },
  { id: "4", name: "prisma", owner: "prisma", language: "TypeScript", stars: 39120, files: 3820, status: "indexed", lastIndexed: "1d ago", description: "Next-generation Node.js and TypeScript ORM.", branch: "main" },
  { id: "5", name: "shadcn-ui", owner: "shadcn", language: "TypeScript", stars: 71230, files: 892, status: "indexed", lastIndexed: "3h ago", description: "Beautifully designed components you can copy and paste.", branch: "main" },
  { id: "6", name: "trpc", owner: "trpc", language: "TypeScript", stars: 34120, files: 1420, status: "failed", lastIndexed: "12h ago", description: "End-to-end typesafe APIs made easy.", branch: "main" },
];

export const activity = [
  { id: "a1", type: "index", repo: "next-commerce", time: "2m ago", detail: "Indexed 24 files in src/lib/checkout" },
  { id: "a2", type: "query", repo: "supabase", time: "12m ago", detail: "\"How does row level security work?\"" },
  { id: "a3", type: "doc", repo: "shadcn-ui", time: "1h ago", detail: "Generated README.md from source" },
  { id: "a4", type: "upload", repo: "prisma", time: "3h ago", detail: "Repository added and queued" },
  { id: "a5", type: "query", repo: "linear-cli", time: "5h ago", detail: "\"Explain the auth flow\"" },
];

export const growthData = Array.from({ length: 12 }).map((_, i) => ({
  month: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i],
  repos: Math.round(4 + i * 1.4 + Math.random() * 3),
  queries: Math.round(20 + i * 18 + Math.random() * 40),
}));

export const languageData = [
  { name: "TypeScript", value: 48, color: "var(--chart-1)" },
  { name: "Python", value: 22, color: "var(--chart-2)" },
  { name: "Rust", value: 14, color: "var(--chart-3)" },
  { name: "Go", value: 10, color: "var(--chart-4)" },
  { name: "Other", value: 6, color: "var(--chart-5)" },
];

export const conversations = [
  { id: "c1", title: "How does auth work in next-commerce?", time: "Today" },
  { id: "c2", title: "Explain the checkout state machine", time: "Today" },
  { id: "c3", title: "Refactor suggestions for /api/orders", time: "Yesterday" },
  { id: "c4", title: "Where is rate limiting implemented?", time: "Yesterday" },
  { id: "c5", title: "Summarize the database schema", time: "2 days ago" },
  { id: "c6", title: "Find all usages of useCart hook", time: "3 days ago" },
];

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  code?: { lang: string; content: string; file?: string };
  refs?: { file: string; lines: string }[];
  confidence?: number;
}

export const chatMessages: ChatMessage[] = [
  { id: "m1", role: "user", content: "How does authentication work in this repository?" },
  {
    id: "m2",
    role: "assistant",
    content: "Authentication is handled through a combination of NextAuth.js and a custom session provider. The flow starts in `src/lib/auth.ts` where providers are configured, and sessions are persisted using JWT stored in HTTP-only cookies.",
    code: { lang: "typescript", file: "src/lib/auth.ts", content: `import NextAuth from "next-auth";\nimport GitHub from "next-auth/providers/github";\n\nexport const { handlers, auth, signIn, signOut } = NextAuth({\n  providers: [GitHub],\n  session: { strategy: "jwt" },\n  callbacks: {\n    async session({ session, token }) {\n      session.user.id = token.sub!;\n      return session;\n    },\n  },\n});` },
    refs: [
      { file: "src/lib/auth.ts", lines: "1-24" },
      { file: "src/middleware.ts", lines: "8-32" },
      { file: "src/app/api/auth/[...nextauth]/route.ts", lines: "1-6" },
    ],
    confidence: 94,
  },
];

export const fileTree = [
  { name: "src", type: "folder", children: [
    { name: "app", type: "folder", children: [
      { name: "layout.tsx", type: "file" },
      { name: "page.tsx", type: "file" },
      { name: "api", type: "folder", children: [
        { name: "auth", type: "folder", children: [{ name: "route.ts", type: "file" }] },
        { name: "orders", type: "folder", children: [{ name: "route.ts", type: "file" }] },
      ]},
    ]},
    { name: "components", type: "folder", children: [
      { name: "cart.tsx", type: "file" },
      { name: "checkout.tsx", type: "file" },
      { name: "product-card.tsx", type: "file" },
    ]},
    { name: "lib", type: "folder", children: [
      { name: "auth.ts", type: "file" },
      { name: "db.ts", type: "file" },
      { name: "utils.ts", type: "file" },
    ]},
    { name: "middleware.ts", type: "file" },
  ]},
  { name: "package.json", type: "file" },
  { name: "README.md", type: "file" },
] as const;

export const topQuestions = [
  { q: "How does authentication work?", count: 142 },
  { q: "Explain the database schema", count: 118 },
  { q: "Where are API routes defined?", count: 97 },
  { q: "What testing framework is used?", count: 76 },
  { q: "How is state managed?", count: 63 },
];

export const largestModules = [
  { name: "src/app/api", loc: 12480 },
  { name: "src/components", loc: 9840 },
  { name: "src/lib", loc: 6210 },
  { name: "src/hooks", loc: 3120 },
  { name: "src/styles", loc: 1420 },
];
