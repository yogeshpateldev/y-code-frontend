import React, { useState } from "react";
import { Check, Copy, FileCode2, Terminal, Network, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface MarkdownRendererProps {
  content: string;
  onCitationClick?: (file: string, lines: string) => void;
  className?: string;
  streaming?: boolean;
}

export function MarkdownRenderer({
  content,
  onCitationClick,
  className,
  streaming = false,
}: MarkdownRendererProps) {
  // Parse markdown blocks (code blocks, headings, lists, tables, quotes, dividers, paragraphs)
  const blocks = parseMarkdownBlocks(content);

  return (
    <div className={cn("space-y-3 text-sm leading-relaxed text-foreground/95", className)}>
      {blocks.map((block, idx) => (
        <React.Fragment key={idx}>
          {renderBlock(block, idx, onCitationClick)}
        </React.Fragment>
      ))}
      {streaming && (
        <span className="inline-block h-4 w-2 translate-y-0.5 bg-primary animate-pulse ml-0.5" />
      )}
    </div>
  );
}

type BlockType =
  | { type: "heading"; level: number; text: string }
  | { type: "code"; lang: string; code: string; filePath?: string }
  | { type: "diagram"; code: string }
  | { type: "list"; items: { text: string; ordered: boolean; num?: number }[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "blockquote"; text: string }
  | { type: "divider" }
  | { type: "paragraph"; text: string };

function parseMarkdownBlocks(markdown: string): BlockType[] {
  const blocks: BlockType[] = [];
  const lines = markdown.split(/\r?\n/);
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // 1. Code Block: ```lang ... ```
    if (line.trim().startsWith("```")) {
      const langMatch = line.trim().match(/^```([a-zA-Z0-9_-]*)/);
      const lang = langMatch ? langMatch[1] : "";
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // Skip closing ```
      const rawCode = codeLines.join("\n");

      // Check if it's an ASCII architecture diagram or flowchart
      const isDiagram =
        lang === "mermaid" ||
        rawCode.includes("───") ||
        rawCode.includes("┌─") ||
        rawCode.includes("│") && rawCode.includes("▼") ||
        rawCode.includes("[ User") ||
        rawCode.includes("──►") ||
        rawCode.includes("<──");

      if (isDiagram && lang !== "json" && lang !== "typescript" && lang !== "javascript") {
        blocks.push({ type: "diagram", code: rawCode });
      } else {
        // Extract potential file path from the first line comments e.g. // client/App.tsx
        let detectedFile: string | undefined;
        const firstLine = codeLines[0]?.trim();
        if (firstLine && (firstLine.startsWith("//") || firstLine.startsWith("#") || firstLine.startsWith("/*"))) {
          const fileMatch = firstLine.match(/(?:[\w.\-/\\\\]+\.(?:ts|tsx|js|jsx|json|html|css|py|go|rs|sql|md|yml|yaml))/i);
          if (fileMatch) {
            detectedFile = fileMatch[0];
          }
        }
        blocks.push({ type: "code", lang, code: rawCode, filePath: detectedFile });
      }
      continue;
    }

    // 2. Horizontal Divider: --- or *** or ___
    if (/^(?:---|\*\*\*|___)\s*$/.test(line.trim())) {
      blocks.push({ type: "divider" });
      i++;
      continue;
    }

    // 3. Headings: #, ##, ###, ####, #####, ######
    const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      blocks.push({
        type: "heading",
        level: headingMatch[1].length,
        text: headingMatch[2].trim(),
      });
      i++;
      continue;
    }

    // 4. Blockquotes: > ...
    if (line.trim().startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      blocks.push({ type: "blockquote", text: quoteLines.join("\n") });
      continue;
    }

    // 5. Tables: | Header | Header | ...
    if (line.trim().startsWith("|") && line.trim().endsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|") && lines[i].trim().endsWith("|")) {
        tableLines.push(lines[i]);
        i++;
      }
      if (tableLines.length >= 2) {
        const headerRow = tableLines[0]
          .split("|")
          .map((c) => c.trim())
          .filter((c, idx, arr) => idx > 0 && idx < arr.length);
        const dataRows = tableLines
          .slice(2) // Skip separator row
          .map((row) =>
            row
              .split("|")
              .map((c) => c.trim())
              .filter((c, idx, arr) => idx > 0 && idx < arr.length)
          );
        blocks.push({ type: "table", headers: headerRow, rows: dataRows });
        continue;
      }
    }

    // 6. Lists: Bullet (*, -) or Ordered (1., 2.)
    const listMatch = line.match(/^(\s*)([-*+]|\d+\.)\s+(.+)$/);
    if (listMatch) {
      const listItems: { text: string; ordered: boolean; num?: number }[] = [];
      while (i < lines.length) {
        const itemMatch = lines[i].match(/^(\s*)([-*+]|\d+\.)\s+(.+)$/);
        if (itemMatch) {
          const isOrdered = /^\d+\./.test(itemMatch[2]);
          const num = isOrdered ? parseInt(itemMatch[2], 10) : undefined;
          listItems.push({
            text: itemMatch[3],
            ordered: isOrdered,
            num,
          });
          i++;
        } else if (lines[i].trim() === "") {
          // Allow single blank line in list or check if next line continues list
          if (i + 1 < lines.length && /^(\s*)([-*+]|\d+\.)\s+/.test(lines[i + 1])) {
            i++;
          } else {
            break;
          }
        } else {
          break;
        }
      }
      blocks.push({ type: "list", items: listItems });
      continue;
    }

    // 7. Regular paragraph text (group consecutive lines until blank line or special block)
    if (line.trim() !== "") {
      const paraLines: string[] = [];
      while (
        i < lines.length &&
        lines[i].trim() !== "" &&
        !lines[i].trim().startsWith("```") &&
        !lines[i].trim().startsWith("#") &&
        !lines[i].trim().startsWith(">") &&
        !/^(?:---|\*\*\*|___)\s*$/.test(lines[i].trim()) &&
        !/^(\s*)([-*+]|\d+\.)\s+/.test(lines[i])
      ) {
        paraLines.push(lines[i]);
        i++;
      }
      blocks.push({ type: "paragraph", text: paraLines.join("\n") });
      continue;
    }

    i++;
  }

  return blocks;
}

function renderBlock(
  block: BlockType,
  key: number,
  onCitationClick?: (file: string, lines: string) => void
) {
  switch (block.type) {
    case "heading": {
      const text = renderInline(block.text, onCitationClick);
      if (block.level === 1) {
        return (
          <h1 className="text-lg font-bold text-foreground mt-4 mb-2 flex items-center gap-2 border-b border-border/60 pb-1.5 text-primary">
            {text}
          </h1>
        );
      }
      if (block.level === 2) {
        return (
          <h2 className="text-base font-bold text-foreground mt-3.5 mb-1.5 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary" />
            {text}
          </h2>
        );
      }
      if (block.level === 3) {
        return (
          <h3 className="text-sm font-semibold text-primary/95 mt-3 mb-1 flex items-center gap-1.5">
            {text}
          </h3>
        );
      }
      return (
        <h4 className="text-xs font-semibold text-foreground/90 uppercase tracking-wider mt-2 mb-1">
          {text}
        </h4>
      );
    }

    case "code":
      return <CodeBlock code={block.code} lang={block.lang} filePath={block.filePath} />;

    case "diagram":
      return <ArchitectureDiagramBlock code={block.code} />;

    case "list":
      return (
        <ul className="space-y-1.5 my-2 pl-1">
          {block.items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm">
              {item.ordered ? (
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-muted text-[11px] font-semibold text-primary border border-border/60">
                  {item.num ?? idx + 1}
                </span>
              ) : (
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
              )}
              <div className="flex-1 leading-relaxed">{renderInline(item.text, onCitationClick)}</div>
            </li>
          ))}
        </ul>
      );

    case "table":
      return (
        <div className="overflow-x-auto my-3 rounded-xl border border-border bg-card/40 shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/70 text-muted-foreground border-b border-border font-semibold">
              <tr>
                {block.headers.map((h, hIdx) => (
                  <th key={hIdx} className="px-3.5 py-2">
                    {renderInline(h, onCitationClick)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-muted/30 transition-colors">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3.5 py-2 text-foreground/90">
                      {renderInline(cell, onCitationClick)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "blockquote":
      return (
        <div className="my-2.5 rounded-lg border-l-4 border-primary bg-primary/5 px-4 py-2.5 text-xs text-foreground/90 leading-relaxed italic">
          {renderInline(block.text, onCitationClick)}
        </div>
      );

    case "divider":
      return <hr className="my-3 border-t border-border/70" />;

    case "paragraph":
      return (
        <p className="leading-relaxed text-foreground/90 my-1.5">
          {renderInline(block.text, onCitationClick)}
        </p>
      );

    default:
      return null;
  }
}

function renderInline(text: string, onCitationClick?: (file: string, lines: string) => void): React.ReactNode {
  // Parse inline elements: `code`, **bold**, *italic*, and file citations
  // Match patterns
  const tokens: React.ReactNode[] = [];
  let remaining = text;
  let keyIndex = 0;

  // Regex to detect inline code `...`, bold **...**, italic *...*, or file citation e.g. client/App.tsx:31-46
  const inlineRegex = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\b(?:[\w.\-/\\\\]+\.(?:ts|tsx|js|jsx|json|py|go|rs|sql|md|css|html))(?::\d+(?:-\d+)?)?\b)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = inlineRegex.exec(text)) !== null) {
    // Push preceding text
    if (match.index > lastIndex) {
      tokens.push(text.substring(lastIndex, match.index));
    }

    const token = match[0];

    // 1. Inline Code
    if (token.startsWith("`") && token.endsWith("`")) {
      const codeContent = token.slice(1, -1);
      // Check if code content is a file citation
      const fileMatch = codeContent.match(/^([\w.\-/\\\\]+\.(?:ts|tsx|js|jsx|json|py|go|rs|sql|md|css|html))(?::(\d+(?:-\d+)?))?$/i);
      if (fileMatch && onCitationClick) {
        const file = fileMatch[1];
        const lines = fileMatch[2] || "1";
        tokens.push(
          <button
            key={`cit-${keyIndex++}`}
            onClick={() => onCitationClick(file, lines)}
            className="inline-flex items-center gap-1 rounded-md bg-primary/10 hover:bg-primary/20 text-primary px-1.5 py-0.5 font-mono text-[11px] font-medium border border-primary/20 transition-colors cursor-pointer mx-0.5 align-baseline"
            title={`View code: ${file}`}
          >
            <FileCode2 className="h-3 w-3 shrink-0" />
            <span>{codeContent}</span>
          </button>
        );
      } else {
        tokens.push(
          <code
            key={`code-${keyIndex++}`}
            className="rounded bg-muted/80 px-1.5 py-0.5 font-mono text-[12px] text-primary font-medium border border-border/50 mx-0.5"
          >
            {codeContent}
          </code>
        );
      }
    }
    // 2. Bold
    else if (token.startsWith("**") && token.endsWith("**")) {
      tokens.push(
        <strong key={`bold-${keyIndex++}`} className="font-semibold text-foreground">
          {token.slice(2, -2)}
        </strong>
      );
    }
    // 3. Italic
    else if (token.startsWith("*") && token.endsWith("*")) {
      tokens.push(
        <em key={`em-${keyIndex++}`} className="italic text-foreground/90">
          {token.slice(1, -1)}
        </em>
      );
    }
    // 4. Standalone file citations in text e.g. client/App.tsx:31-46
    else {
      const fileMatch = token.match(/^([\w.\-/\\\\]+\.(?:ts|tsx|js|jsx|json|py|go|rs|sql|md|css|html))(?::(\d+(?:-\d+)?))?$/i);
      if (fileMatch && onCitationClick) {
        const file = fileMatch[1];
        const lines = fileMatch[2] || "1";
        tokens.push(
          <button
            key={`cit-${keyIndex++}`}
            onClick={() => onCitationClick(file, lines)}
            className="inline-flex items-center gap-1 rounded-md bg-primary/10 hover:bg-primary/20 text-primary px-1.5 py-0.5 font-mono text-[11px] font-medium border border-primary/20 transition-colors cursor-pointer mx-0.5 align-baseline"
            title={`View code: ${file}`}
          >
            <FileCode2 className="h-3 w-3 shrink-0" />
            <span>{token}</span>
          </button>
        );
      } else {
        tokens.push(token);
      }
    }

    lastIndex = match.index + token.length;
  }

  // Push remaining text
  if (lastIndex < text.length) {
    tokens.push(text.substring(lastIndex));
  }

  return tokens.length > 0 ? tokens : text;
}

function CodeBlock({ code, lang, filePath }: { code: string; lang: string; filePath?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-border/80 bg-zinc-950/90 shadow-md my-3 font-mono">
      {/* Code Header Bar */}
      <div className="flex items-center justify-between border-b border-border/60 bg-zinc-900/90 px-3.5 py-2 text-xs">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 mr-1">
            <div className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <div className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          </div>
          {filePath ? (
            <div className="flex items-center gap-1.5 text-zinc-300 font-medium">
              <FileCode2 className="h-3.5 w-3.5 text-primary" />
              <span>{filePath}</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-zinc-400">
              <Terminal className="h-3.5 w-3.5 text-primary/80" />
              <span>{lang || "code"}</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          {lang && (
            <span className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] uppercase font-semibold text-zinc-400 tracking-wider">
              {lang}
            </span>
          )}
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 rounded bg-zinc-800/80 px-2 py-1 text-[11px] text-zinc-300 hover:bg-zinc-700 transition-colors cursor-pointer"
            title="Copy code to clipboard"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-zinc-400" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Editor Body */}
      <pre className="overflow-x-auto p-4 text-[12px] leading-relaxed text-zinc-200 selection:bg-primary/30">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function ArchitectureDiagramBlock({ code }: { code: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-primary/30 bg-gradient-to-br from-primary/5 via-card/80 to-background p-4 my-3 shadow-glow-sm">
      <div className="flex items-center gap-2 mb-2 pb-2 border-b border-border/60 text-xs font-semibold text-primary">
        <Network className="h-4 w-4 text-primary" />
        <span>Architecture & Execution Flow Diagram</span>
      </div>
      <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-foreground/90 bg-background/80 p-3 rounded-lg border border-border/60">
        <code>{code}</code>
      </pre>
    </div>
  );
}
