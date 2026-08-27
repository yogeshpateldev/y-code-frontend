import { t as apiFetch } from "./auth-CIrDDvH1.mjs";
import { h as notFound, l as lazyRouteComponent, u as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.repositories._id-CKNSTB4v.js
var $$splitComponentImporter = () => import("./app.repositories._id-Bvu1nwLz.mjs");
var Route = createFileRoute("/app/repositories/$id")({
	head: ({ params }) => ({ meta: [{ title: `Repository — YCode` }, {
		name: "description",
		content: `Explore repository ${params.id}`
	}] }),
	loader: async ({ params }) => {
		try {
			const res = await apiFetch(`/repositories/${params.id}`);
			if (!res.ok) throw notFound();
			return { repo: (await res.json()).repository };
		} catch (err) {
			throw notFound();
		}
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
