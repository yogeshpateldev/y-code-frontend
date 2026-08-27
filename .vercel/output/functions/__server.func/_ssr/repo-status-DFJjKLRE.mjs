import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { n as cn } from "./button-Dw0VHwRC.mjs";
import { V as LoaderCircle, gt as CircleX, mt as Clock, vt as CircleCheck } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/repo-status-DFJjKLRE.js
var import_jsx_runtime = require_jsx_runtime();
function RepoStatusBadge({ status }) {
	const s = {
		indexed: {
			label: "Indexed",
			icon: CircleCheck,
			cls: "text-success bg-success/10 border-success/20"
		},
		indexing: {
			label: "Indexing",
			icon: LoaderCircle,
			cls: "text-primary bg-primary/10 border-primary/20 animate-pulse",
			spin: true
		},
		cloning: {
			label: "Cloning Repo",
			icon: LoaderCircle,
			cls: "text-amber-500 bg-amber-500/10 border-amber-500/20 animate-pulse",
			spin: true
		},
		parsing: {
			label: "Parsing AST",
			icon: LoaderCircle,
			cls: "text-sky-500 bg-sky-500/10 border-sky-500/20 animate-pulse",
			spin: true
		},
		db: {
			label: "DB Writing",
			icon: LoaderCircle,
			cls: "text-indigo-500 bg-indigo-500/10 border-indigo-500/20 animate-pulse",
			spin: true
		},
		embeddings: {
			label: "Embeddings",
			icon: LoaderCircle,
			cls: "text-fuchsia-500 bg-fuchsia-500/10 border-fuchsia-500/20 animate-pulse",
			spin: true
		},
		queued: {
			label: "Queued",
			icon: Clock,
			cls: "text-muted-foreground bg-muted/50 border-border"
		},
		failed: {
			label: "Failed",
			icon: CircleX,
			cls: "text-destructive bg-destructive/10 border-destructive/30"
		}
	}[status] || {
		label: status,
		icon: LoaderCircle,
		cls: "text-primary bg-primary/10 border-primary/20",
		spin: true
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium", s.cls),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, { className: cn("h-3 w-3", s.spin && "animate-spin") }),
			" ",
			s.label
		]
	});
}
//#endregion
export { RepoStatusBadge as t };
