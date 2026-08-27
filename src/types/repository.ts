export type RepoStatus =
  | "indexed"
  | "indexing"
  | "failed"
  | "queued"
  | "cloning"
  | "parsing"
  | "db"
  | "embeddings";

export interface Repository {
  id: string;
  name: string;
  owner: string;
  language: string;
  stars: number;
  files: number;
  status: RepoStatus | string;
  lastIndexed: string;
  description: string;
  branch?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  code?: { lang: string; content: string; file?: string };
  refs?: { file: string; lines: string }[];
  confidence?: number;
}
