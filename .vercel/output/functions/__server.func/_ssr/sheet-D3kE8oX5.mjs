import { a as require_jsx_runtime, i as __toESM, o as require_react } from "./react-dom-Bg8JldMa.mjs";
import { t as createLucideIcon } from "./createLucideIcon-ujavOd5c.mjs";
import { t as Check } from "./check-Dmj_aAlz.mjs";
import { t as Network } from "./network-BwBW60MW.mjs";
import { a as cva, r as cn } from "./button-Be6XNfWQ.mjs";
import { a as DialogContent$1, d as DialogPortal$1, h as X, n as Dialog$1, p as DialogTitle$1, r as DialogClose, s as DialogDescription$1, u as DialogOverlay$1 } from "./dialog-D-Ndi1-6.mjs";
import { t as FileCodeCorner } from "./file-code-corner-D6IpSyKJ.mjs";
import { n as Terminal } from "./terminal-xT5bqDpS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sheet-D3kE8oX5.js
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Copy = createLucideIcon("copy", [["rect", {
	width: "14",
	height: "14",
	x: "8",
	y: "8",
	rx: "2",
	ry: "2",
	key: "17jyea"
}], ["path", {
	d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
	key: "zix9uf"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Download = createLucideIcon("download", [
	["path", {
		d: "M12 15V3",
		key: "m9g1x1"
	}],
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}],
	["path", {
		d: "m7 10 5 5 5-5",
		key: "brsn70"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Eye = createLucideIcon("eye", [["path", {
	d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
	key: "1nclc0"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "3",
	key: "1v7zrd"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Printer = createLucideIcon("printer", [
	["path", {
		d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
		key: "143wyd"
	}],
	["path", {
		d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",
		key: "1itne7"
	}],
	["rect", {
		x: "6",
		y: "14",
		width: "12",
		height: "8",
		rx: "1",
		key: "1ue0tg"
	}]
]);
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MarkdownRenderer({ content, onCitationClick, className, streaming = false }) {
	const blocks = parseMarkdownBlocks(content);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("space-y-3 text-sm leading-relaxed text-foreground/95", className),
		children: [blocks.map((block, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: renderBlock(block, idx, onCitationClick) }, idx)), streaming && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block h-4 w-2 translate-y-0.5 bg-primary animate-pulse ml-0.5" })]
	});
}
function parseMarkdownBlocks(markdown) {
	const blocks = [];
	const lines = markdown.split(/\r?\n/);
	let i = 0;
	while (i < lines.length) {
		const line = lines[i];
		if (line.trim().startsWith("```")) {
			const langMatch = line.trim().match(/^```([a-zA-Z0-9_-]*)/);
			const lang = langMatch ? langMatch[1] : "";
			const codeLines = [];
			i++;
			while (i < lines.length && !lines[i].trim().startsWith("```")) {
				codeLines.push(lines[i]);
				i++;
			}
			i++;
			const rawCode = codeLines.join("\n");
			if ((lang === "mermaid" || rawCode.includes("───") || rawCode.includes("┌─") || rawCode.includes("│") && rawCode.includes("▼") || rawCode.includes("[ User") || rawCode.includes("──►") || rawCode.includes("<──")) && lang !== "json" && lang !== "typescript" && lang !== "javascript") blocks.push({
				type: "diagram",
				code: rawCode
			});
			else {
				let detectedFile;
				const firstLine = codeLines[0]?.trim();
				if (firstLine && (firstLine.startsWith("//") || firstLine.startsWith("#") || firstLine.startsWith("/*"))) {
					const fileMatch = firstLine.match(/(?:[\w.\-/\\\\]+\.(?:ts|tsx|js|jsx|json|html|css|py|go|rs|sql|md|yml|yaml))/i);
					if (fileMatch) detectedFile = fileMatch[0];
				}
				blocks.push({
					type: "code",
					lang,
					code: rawCode,
					filePath: detectedFile
				});
			}
			continue;
		}
		if (/^(?:---|\*\*\*|___)\s*$/.test(line.trim())) {
			blocks.push({ type: "divider" });
			i++;
			continue;
		}
		const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
		if (headingMatch) {
			blocks.push({
				type: "heading",
				level: headingMatch[1].length,
				text: headingMatch[2].trim()
			});
			i++;
			continue;
		}
		if (line.trim().startsWith(">")) {
			const quoteLines = [];
			while (i < lines.length && lines[i].trim().startsWith(">")) {
				quoteLines.push(lines[i].replace(/^>\s?/, ""));
				i++;
			}
			blocks.push({
				type: "blockquote",
				text: quoteLines.join("\n")
			});
			continue;
		}
		if (line.trim().startsWith("|") && line.trim().endsWith("|")) {
			const tableLines = [];
			while (i < lines.length && lines[i].trim().startsWith("|") && lines[i].trim().endsWith("|")) {
				tableLines.push(lines[i]);
				i++;
			}
			if (tableLines.length >= 2) {
				const headerRow = tableLines[0].split("|").map((c) => c.trim()).filter((c, idx, arr) => idx > 0 && idx < arr.length);
				const dataRows = tableLines.slice(2).map((row) => row.split("|").map((c) => c.trim()).filter((c, idx, arr) => idx > 0 && idx < arr.length));
				blocks.push({
					type: "table",
					headers: headerRow,
					rows: dataRows
				});
				continue;
			}
		}
		if (line.match(/^(\s*)([-*+]|\d+\.)\s+(.+)$/)) {
			const listItems = [];
			while (i < lines.length) {
				const itemMatch = lines[i].match(/^(\s*)([-*+]|\d+\.)\s+(.+)$/);
				if (itemMatch) {
					const isOrdered = /^\d+\./.test(itemMatch[2]);
					const num = isOrdered ? parseInt(itemMatch[2], 10) : void 0;
					listItems.push({
						text: itemMatch[3],
						ordered: isOrdered,
						num
					});
					i++;
				} else if (lines[i].trim() === "") if (i + 1 < lines.length && /^(\s*)([-*+]|\d+\.)\s+/.test(lines[i + 1])) i++;
				else break;
				else break;
			}
			blocks.push({
				type: "list",
				items: listItems
			});
			continue;
		}
		if (line.trim() !== "") {
			const paraLines = [];
			while (i < lines.length && lines[i].trim() !== "" && !lines[i].trim().startsWith("```") && !lines[i].trim().startsWith("#") && !lines[i].trim().startsWith(">") && !/^(?:---|\*\*\*|___)\s*$/.test(lines[i].trim()) && !/^(\s*)([-*+]|\d+\.)\s+/.test(lines[i])) {
				paraLines.push(lines[i]);
				i++;
			}
			blocks.push({
				type: "paragraph",
				text: paraLines.join("\n")
			});
			continue;
		}
		i++;
	}
	return blocks;
}
function renderBlock(block, key, onCitationClick) {
	switch (block.type) {
		case "heading": {
			const text = renderInline(block.text, onCitationClick);
			if (block.level === 1) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-bold text-foreground mt-4 mb-2 flex items-center gap-2 border-b border-border/60 pb-1.5 text-primary",
				children: text
			});
			if (block.level === 2) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "text-base font-bold text-foreground mt-3.5 mb-1.5 flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-primary" }), text]
			});
			if (block.level === 3) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-sm font-semibold text-primary/95 mt-3 mb-1 flex items-center gap-1.5",
				children: text
			});
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
				className: "text-xs font-semibold text-foreground/90 uppercase tracking-wider mt-2 mb-1",
				children: text
			});
		}
		case "code": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, {
			code: block.code,
			lang: block.lang,
			filePath: block.filePath
		});
		case "diagram": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArchitectureDiagramBlock, { code: block.code });
		case "list": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-1.5 my-2 pl-1",
			children: block.items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-start gap-2 text-sm",
				children: [item.ordered ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-muted text-[11px] font-semibold text-primary border border-border/60",
					children: item.num ?? idx + 1
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 leading-relaxed",
					children: renderInline(item.text, onCitationClick)
				})]
			}, idx))
		});
		case "table": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto my-3 rounded-xl border border-border bg-card/40 shadow-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full text-left text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "bg-muted/70 text-muted-foreground border-b border-border font-semibold",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: block.headers.map((h, hIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-3.5 py-2",
						children: renderInline(h, onCitationClick)
					}, hIdx)) })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
					className: "divide-y divide-border/60",
					children: block.rows.map((row, rIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
						className: "hover:bg-muted/30 transition-colors",
						children: row.map((cell, cIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3.5 py-2 text-foreground/90",
							children: renderInline(cell, onCitationClick)
						}, cIdx))
					}, rIdx))
				})]
			})
		});
		case "blockquote": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "my-2.5 rounded-lg border-l-4 border-primary bg-primary/5 px-4 py-2.5 text-xs text-foreground/90 leading-relaxed italic",
			children: renderInline(block.text, onCitationClick)
		});
		case "divider": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "my-3 border-t border-border/70" });
		case "paragraph": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "leading-relaxed text-foreground/90 my-1.5",
			children: renderInline(block.text, onCitationClick)
		});
		default: return null;
	}
}
function renderInline(text, onCitationClick) {
	const tokens = [];
	let keyIndex = 0;
	const inlineRegex = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\b(?:[\w.\-/\\\\]+\.(?:ts|tsx|js|jsx|json|py|go|rs|sql|md|css|html))(?::\d+(?:-\d+)?)?\b)/g;
	let lastIndex = 0;
	let match;
	while ((match = inlineRegex.exec(text)) !== null) {
		if (match.index > lastIndex) tokens.push(text.substring(lastIndex, match.index));
		const token = match[0];
		if (token.startsWith("`") && token.endsWith("`")) {
			const codeContent = token.slice(1, -1);
			const fileMatch = codeContent.match(/^([\w.\-/\\\\]+\.(?:ts|tsx|js|jsx|json|py|go|rs|sql|md|css|html))(?::(\d+(?:-\d+)?))?$/i);
			if (fileMatch && onCitationClick) {
				const file = fileMatch[1];
				const lines = fileMatch[2] || "1";
				tokens.push(/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => onCitationClick(file, lines),
					className: "inline-flex items-center gap-1 rounded-md bg-primary/10 hover:bg-primary/20 text-primary px-1.5 py-0.5 font-mono text-[11px] font-medium border border-primary/20 transition-colors cursor-pointer mx-0.5 align-baseline",
					title: `View code: ${file}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCodeCorner, { className: "h-3 w-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: codeContent })]
				}, `cit-${keyIndex++}`));
			} else tokens.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
				className: "rounded bg-muted/80 px-1.5 py-0.5 font-mono text-[12px] text-primary font-medium border border-border/50 mx-0.5",
				children: codeContent
			}, `code-${keyIndex++}`));
		} else if (token.startsWith("**") && token.endsWith("**")) tokens.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
			className: "font-semibold text-foreground",
			children: token.slice(2, -2)
		}, `bold-${keyIndex++}`));
		else if (token.startsWith("*") && token.endsWith("*")) tokens.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
			className: "italic text-foreground/90",
			children: token.slice(1, -1)
		}, `em-${keyIndex++}`));
		else {
			const fileMatch = token.match(/^([\w.\-/\\\\]+\.(?:ts|tsx|js|jsx|json|py|go|rs|sql|md|css|html))(?::(\d+(?:-\d+)?))?$/i);
			if (fileMatch && onCitationClick) {
				const file = fileMatch[1];
				const lines = fileMatch[2] || "1";
				tokens.push(/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => onCitationClick(file, lines),
					className: "inline-flex items-center gap-1 rounded-md bg-primary/10 hover:bg-primary/20 text-primary px-1.5 py-0.5 font-mono text-[11px] font-medium border border-primary/20 transition-colors cursor-pointer mx-0.5 align-baseline",
					title: `View code: ${file}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCodeCorner, { className: "h-3 w-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: token })]
				}, `cit-${keyIndex++}`));
			} else tokens.push(token);
		}
		lastIndex = match.index + token.length;
	}
	if (lastIndex < text.length) tokens.push(text.substring(lastIndex));
	return tokens.length > 0 ? tokens : text;
}
function CodeBlock({ code, lang, filePath }) {
	const [copied, setCopied] = (0, import_react.useState)(false);
	const handleCopy = () => {
		navigator.clipboard.writeText(code);
		setCopied(true);
		setTimeout(() => setCopied(false), 2e3);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "overflow-hidden rounded-xl border border-border/80 bg-zinc-950/90 shadow-md my-3 font-mono",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between border-b border-border/60 bg-zinc-900/90 px-3.5 py-2 text-xs",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 mr-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2.5 w-2.5 rounded-full bg-rose-500/80" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2.5 w-2.5 rounded-full bg-amber-500/80" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2.5 w-2.5 rounded-full bg-emerald-500/80" })
					]
				}), filePath ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 text-zinc-300 font-medium",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCodeCorner, { className: "h-3.5 w-3.5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: filePath })]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 text-zinc-400",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, { className: "h-3.5 w-3.5 text-primary/80" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang || "code" })]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [lang && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded bg-zinc-800 px-2 py-0.5 text-[10px] uppercase font-semibold text-zinc-400 tracking-wider",
					children: lang
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: handleCopy,
					className: "flex items-center gap-1 rounded bg-zinc-800/80 px-2 py-1 text-[11px] text-zinc-300 hover:bg-zinc-700 transition-colors cursor-pointer",
					title: "Copy code to clipboard",
					children: copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-emerald-400",
						children: "Copied!"
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5 text-zinc-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy" })] })
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
			className: "overflow-x-auto p-4 text-[12px] leading-relaxed text-zinc-200 selection:bg-primary/30",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: code })
		})]
	});
}
function ArchitectureDiagramBlock({ code }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "overflow-hidden rounded-xl border border-primary/30 bg-gradient-to-br from-primary/5 via-card/80 to-background p-4 my-3 shadow-glow-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 mb-2 pb-2 border-b border-border/60 text-xs font-semibold text-primary",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Architecture & Execution Flow Diagram" })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
			className: "overflow-x-auto font-mono text-[11px] leading-relaxed text-foreground/90 bg-background/80 p-3 rounded-lg border border-border/60",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: code })
		})]
	});
}
var Sheet = Dialog$1;
var SheetPortal = DialogPortal$1;
var SheetOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
SheetOverlay.displayName = DialogOverlay$1.displayName;
var sheetVariants = cva("fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out", {
	variants: { side: {
		top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
		bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
		left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
		right: "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
	} },
	defaultVariants: { side: "right" }
});
var SheetContent = import_react.forwardRef(({ side = "right", className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn(sheetVariants({ side }), className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	}), children]
})] }));
SheetContent.displayName = DialogContent$1.displayName;
var SheetHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
SheetHeader.displayName = "SheetHeader";
var SheetFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
SheetFooter.displayName = "SheetFooter";
var SheetTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold text-foreground", className),
	...props
}));
SheetTitle.displayName = DialogTitle$1.displayName;
var SheetDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
SheetDescription.displayName = DialogDescription$1.displayName;
//#endregion
export { Printer as a, SheetDescription as c, MarkdownRenderer as i, SheetHeader as l, Download as n, Sheet as o, Eye as r, SheetContent as s, Copy as t, SheetTitle as u };
