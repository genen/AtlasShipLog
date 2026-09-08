import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { _ as Link, f as createRouter, g as createRootRoute, h as createFileRoute, l as Scripts, m as lazyRouteComponent, p as Outlet, u as HeadContent, v as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Slot, s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as Folder, r as Download, t as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { n as Portal, r as Provider, t as Content2 } from "../_libs/@radix-ui/react-tooltip+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as toast, t as Toaster } from "../_libs/sonner.mjs";
import { t as require_lib } from "../_libs/jszip+[...].mjs";
import { i as Trigger, n as List, r as Root2, t as Content } from "../_libs/radix-ui__react-tabs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-CgVY_y98.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_lib = /* @__PURE__ */ __toESM(require_lib());
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: error.message || "An unexpected error occurred. Try reloading the page."
			})
		]
	});
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	if (typeof window === "undefined") return () => {};
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	const parentOrigin = resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		if (envelope.data.type === "hello") {
			if (!HelloSchema.safeParse(event.data).success) return;
			announce();
			return;
		}
		if (envelope.data.type === "navigate") {
			const parsed = NavigateSchema.safeParse(event.data);
			if (!parsed.success) return;
			navigate(parsed.data.path);
			queueMicrotask(reportLocation);
			return;
		}
		if (envelope.data.type === "history") {
			const parsed = HistorySchema.safeParse(event.data);
			if (!parsed.success) return;
			if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
			window.history.go(parsed.data.delta);
		}
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var TooltipProvider = Provider;
var TooltipContent = import_react.forwardRef(({ className, sideOffset = 6, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	sideOffset,
	className: cn("z-50 max-w-xs rounded-md bg-elevated px-3 py-2 text-xs text-fg shadow-[var(--shadow-border)]", "origin-[var(--radix-tooltip-content-transform-origin)]", className),
	...props
}) }));
TooltipContent.displayName = Content2.displayName;
var styles_default = "/assets/styles-fwgXvpo2.css";
var APP_NAME = "Atlas Ship Log";
var Route$3 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "Atlas Ship Log — an X4: Foundations extension that writes a CSV every time a player-owned ship docks at a station."
			},
			{
				name: "theme-color",
				content: "#0a0c0e"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans+Condensed:wght@500;600;700&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			className: "bg-bg text-fg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TooltipProvider, {
					delayDuration: 200,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
						theme: "dark",
						position: "bottom-right"
					})]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
			]
		})]
	})
});
var $$splitComponentImporter = () => import("./routes-CnKN09Lt.mjs");
var Route$2 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
function Mark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 32 32",
		className: cn("text-accent", className),
		fill: "none",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "7.5",
			y: "5.5",
			width: "17",
			height: "21",
			rx: "1.5",
			stroke: "currentColor",
			strokeWidth: "1.4"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M11 11h10M11 15.5h10M11 20h7",
			stroke: "currentColor",
			strokeWidth: "1.4",
			strokeLinecap: "square"
		})]
	});
}
var links = [
	{
		to: "/",
		label: "Manifest"
	},
	{
		to: "/workshop",
		label: "Source"
	},
	{
		to: "/install",
		label: "Install"
	}
];
function SiteHeader({ current }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "relative z-20 flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-3 md:px-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/",
			className: "flex min-w-0 items-center gap-2 text-fg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-6 shrink-0 md:size-7" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-display text-base font-semibold tracking-wide uppercase md:text-lg",
				children: "Atlas Ship Log"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			className: "flex items-center",
			children: links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: l.to,
				className: cn("rounded-sm px-2.5 py-2 text-sm transition-colors duration-[var(--motion-quick)] md:px-3", current === l.to ? "text-fg" : "text-muted hover:text-fg"),
				children: l.label
			}, l.to))
		})]
	});
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[color,background-color,box-shadow,opacity,transform] duration-[var(--motion-quick)] ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 disabled:pointer-events-none disabled:opacity-40 active:not-disabled:scale-[0.96] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-accent text-accent-fg hover:bg-accent/90",
			secondary: "bg-elevated text-fg shadow-[var(--shadow-border)] hover:shadow-[var(--shadow-border-hover)]",
			outline: "bg-transparent text-fg shadow-[var(--shadow-border)] hover:bg-elevated",
			ghost: "bg-transparent text-muted hover:bg-elevated hover:text-fg",
			link: "bg-transparent text-accent underline-offset-4 hover:underline"
		},
		size: {
			default: "h-11 rounded-md px-4 text-sm",
			sm: "h-9 rounded-sm px-3 text-sm",
			lg: "h-12 rounded-md px-5 text-base",
			icon: "size-11 rounded-md"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var MOD_ID = "atlas_ship_log";
var MOD_NAME = "Atlas Ship Log";
var MOD_VERSION_LABEL = "1.32";
var MOD_AUTHOR = "Atlas Rand Gaming";
var LOG_DIR = "AtlasShipLog";
var LOG_FILE_PREFIX = "AtlasShipLog";
function esc(value) {
	return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
var SAMPLE_CSV = ["2026-09-06 03:05:00"].join("\n");
function contentXml() {
	const description = [
		"Logs player-owned ship dock and undock events to a CSV file.",
		"Created and copyright Atlas Rand Gaming. First working version.",
		"Requires Steam launch option -scriptlogfiles."
	].join("&#10;");
	return [
		"<?xml version=\"1.0\" encoding=\"utf-8\"?>",
		"<!--",
		"  Atlas Ship Log",
		"  Created by Atlas Rand Gaming",
		"  Copyright (c) 2026 Atlas Rand Gaming. All rights reserved.",
		"  First working version.",
		"-->",
		"<content",
		"  id=\"" + MOD_ID + "\"",
		"  name=\"" + esc(MOD_NAME) + "\"",
		"  author=\"" + esc(MOD_AUTHOR) + "\"",
		"  version=\"" + String(132) + "\"",
		"  date=\"2026-09-06\"",
		"  save=\"0\"",
		"  enabled=\"1\"",
		"  description=\"" + description + "\">",
		"  <dependency version=\"700\"/>",
		"  <text language=\"44\" name=\"" + esc(MOD_NAME) + "\" description=\"" + description + "\" author=\"" + esc(MOD_AUTHOR) + "\"/>",
		"</content>",
		""
	].join("\n");
}
function mdXml() {
	const q = "&quot;";
	const line = "$clock + ',' + $code + ',' + '" + q + "' + $shipname + '" + q + ",' + '" + q + "' + $stopname + '" + q + ",' + $stopcode + ',' + $vol + ',' + $kind + ',' + if $kind == 'dock' then 1 else 0";
	return [
		"<?xml version=\"1.0\" encoding=\"utf-8\"?>",
		"<!--",
		"  Atlas Ship Log",
		"  Created by Atlas Rand Gaming",
		"  Copyright (c) 2026 Atlas Rand Gaming. All rights reserved.",
		"  First working version.",
		"  Player-owned S/M/L/XL ships: dock and leave rows in logs/" + LOG_DIR + "/*.csv",
		"-->",
		"<mdscript name=\"" + MOD_ID + "\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:noNamespaceSchemaLocation=\"md.xsd\">",
		"  <cues>",
		"    <library name=\"PickStop\" purpose=\"run_actions\">",
		"      <params>",
		"        <param name=\"node\"/>",
		"      </params>",
		"      <actions>",
		"        <set_value name=\"$result\" exact=\"null\"/>",
		"        <set_value name=\"$cur\" exact=\"$node\"/>",
		"        <do_all exact=\"12\" counter=\"$i\">",
		"          <do_if value=\"$result or (not $cur)\">",
		"            <break/>",
		"          </do_if>",
		"          <do_if value=\"@$cur.isclass.station\">",
		"            <set_value name=\"$result\" exact=\"$cur\"/>",
		"            <break/>",
		"          </do_if>",
		"          <do_elseif value=\"@$cur.isclass.buildstorage and @$cur.base\">",
		"            <set_value name=\"$cur\" exact=\"$cur.base\"/>",
		"          </do_elseif>",
		"          <do_elseif value=\"@$cur.idcode and (not @$cur.isclass.ship)\">",
		"            <set_value name=\"$result\" exact=\"$cur\"/>",
		"            <break/>",
		"          </do_elseif>",
		"          <do_elseif value=\"@$cur.station\">",
		"            <set_value name=\"$cur\" exact=\"$cur.station\"/>",
		"          </do_elseif>",
		"          <do_elseif value=\"@$cur.container\">",
		"            <set_value name=\"$cur\" exact=\"$cur.container\"/>",
		"          </do_elseif>",
		"          <do_elseif value=\"@$cur.parent\">",
		"            <set_value name=\"$cur\" exact=\"$cur.parent\"/>",
		"          </do_elseif>",
		"          <do_elseif value=\"@$cur.base\">",
		"            <set_value name=\"$cur\" exact=\"$cur.base\"/>",
		"          </do_elseif>",
		"          <do_elseif value=\"@$cur.buyer.isclass.station\">",
		"            <set_value name=\"$cur\" exact=\"$cur.buyer\"/>",
		"          </do_elseif>",
		"          <do_elseif value=\"@$cur.seller.isclass.station\">",
		"            <set_value name=\"$cur\" exact=\"$cur.seller\"/>",
		"          </do_elseif>",
		"          <do_else>",
		"            <break/>",
		"          </do_else>",
		"        </do_all>",
		"      </actions>",
		"    </library>",
		"",
		"    <cue name=\"Boot\" instantiate=\"true\" namespace=\"this\">",
		"      <conditions>",
		"        <event_cue_signalled cue=\"md.Setup.Start\"/>",
		"      </conditions>",
		"      <actions>",
		"        <set_value name=\"$file\" exact=\"'" + LOG_FILE_PREFIX + "_' + player.systemtime.{'%Y%m%d_%H%M%S'} + '.csv'\"/>",
		"        <set_value name=\"$at\" exact=\"table[]\"/>",
		"        <set_value name=\"$label\" exact=\"table[]\"/>",
		"        <create_group groupname=\"$stops\"/>",
		"        <find_object class=\"class.station\" groupname=\"$stops\" space=\"player.galaxy\" multiple=\"true\" recursive=\"true\" checkoperational=\"true\"/>",
		"        <debug_to_file name=\"$file\" directory=\"'" + LOG_DIR + "'\" text=\"'datetime,ship_id,ship_name,station_name,station_id,cargo_volume,action,docked'\" output=\"true\" append=\"true\" chance=\"100\"/>",
		"      </actions>",
		"      <cues>",
		"        <cue name=\"OnDocked\" instantiate=\"true\">",
		"          <conditions>",
		"            <event_object_docked_at group=\"parent.$stops\"/>",
		"          </conditions>",
		"          <actions>",
		"            <set_value name=\"$boat\" exact=\"null\"/>",
		"            <do_if value=\"@event.param.isclass.ship and @event.param.isplayerowned\">",
		"              <set_value name=\"$boat\" exact=\"event.param\"/>",
		"            </do_if>",
		"            <do_elseif value=\"@event.object.isclass.ship and @event.object.isplayerowned\">",
		"              <set_value name=\"$boat\" exact=\"event.object\"/>",
		"            </do_elseif>",
		"            <do_elseif value=\"@event.param2.isclass.ship and @event.param2.isplayerowned\">",
		"              <set_value name=\"$boat\" exact=\"event.param2\"/>",
		"            </do_elseif>",
		"            <do_if value=\"$boat and @$boat.idcode and (not @$boat.isclass.ship_xs)\">",
		"            <set_value name=\"$clock\" exact=\"player.systemtime.{'%Y-%m-%d %H:%M:%S'}\"/>",
		"            <set_value name=\"$code\" exact=\"if @$boat.idcode then $boat.idcode else 'unknown'\"/>",
		"            <set_value name=\"$shipname\" exact=\"if @$boat.knownname then $boat.knownname else if @$boat.name then $boat.name else 'unknown'\"/>",
		"            <set_value name=\"$hold\" exact=\"if @$boat.cargo.capacity.all then $boat.cargo.capacity.all else 0\"/>",
		"            <set_value name=\"$open\" exact=\"if @$boat.cargo.free.all then $boat.cargo.free.all else 0\"/>",
		"            <set_value name=\"$vol\" exact=\"if $hold gt 0 then $hold - $open else 0\"/>",
		"            <set_value name=\"$stop\" exact=\"null\"/>",
		"            <do_if value=\"@event.object\">",
		"              <run_actions ref=\"PickStop\" result=\"$stop\">",
		"                <param name=\"node\" value=\"event.object\"/>",
		"              </run_actions>",
		"            </do_if>",
		"            <do_if value=\"(not $stop) and @event.param\">",
		"              <run_actions ref=\"PickStop\" result=\"$stop\">",
		"                <param name=\"node\" value=\"event.param\"/>",
		"              </run_actions>",
		"            </do_if>",
		"            <do_if value=\"(not $stop) and @event.param2\">",
		"              <run_actions ref=\"PickStop\" result=\"$stop\">",
		"                <param name=\"node\" value=\"event.param2\"/>",
		"              </run_actions>",
		"            </do_if>",
		"            <do_if value=\"(not $stop) and @$boat.parkedat\">",
		"              <run_actions ref=\"PickStop\" result=\"$stop\">",
		"                <param name=\"node\" value=\"$boat.parkedat\"/>",
		"              </run_actions>",
		"            </do_if>",
		"            <do_if value=\"(not $stop) and @$boat.dock\">",
		"              <run_actions ref=\"PickStop\" result=\"$stop\">",
		"                <param name=\"node\" value=\"$boat.dock\"/>",
		"              </run_actions>",
		"            </do_if>",
		"            <do_if value=\"(not $stop) and @$boat.container\">",
		"              <run_actions ref=\"PickStop\" result=\"$stop\">",
		"                <param name=\"node\" value=\"$boat.container\"/>",
		"              </run_actions>",
		"            </do_if>",
		"            <set_value name=\"$stopcode\" exact=\"if @$stop.idcode then $stop.idcode else 'unknown'\"/>",
		"            <set_value name=\"$stopname\" exact=\"if @$stop.knownname then $stop.knownname else if @$stop.debugname then $stop.debugname else 'unknown'\"/>",
		"            <do_if value=\"$stopcode == 'unknown'\">",
		"              <do_if value=\"@event.object.idcode and (event.object.idcode != $code)\">",
		"                <set_value name=\"$stopcode\" exact=\"event.object.idcode\"/>",
		"                <set_value name=\"$stopname\" exact=\"if @event.object.knownname then event.object.knownname else if @event.object.debugname then event.object.debugname else if @event.object.name then event.object.name else 'unknown'\"/>",
		"              </do_if>",
		"              <do_elseif value=\"@event.param.idcode and (event.param.idcode != $code)\">",
		"                <set_value name=\"$stopcode\" exact=\"event.param.idcode\"/>",
		"                <set_value name=\"$stopname\" exact=\"if @event.param.knownname then event.param.knownname else if @event.param.debugname then event.param.debugname else if @event.param.name then event.param.name else 'unknown'\"/>",
		"              </do_elseif>",
		"              <do_else>",
		"                <set_value name=\"$stopname\" exact=\"if @event.object.debugname then event.object.debugname else if @event.object.name then event.object.name else 'unknown'\"/>",
		"              </do_else>",
		"            </do_if>",
		"            <set_value name=\"$kind\" exact=\"'dock'\"/>",
		"            <set_value name=\"parent.$at.{$code}\" exact=\"$stopcode\"/>",
		"            <set_value name=\"parent.$label.{$code}\" exact=\"$stopname\"/>",
		"            <set_value name=\"$blob\" exact=\"" + line + "\"/>",
		"            <debug_to_file name=\"parent.$file\" directory=\"'" + LOG_DIR + "'\" text=\"$blob\" output=\"true\" append=\"true\" chance=\"100\"/>",
		"            </do_if>",
		"          </actions>",
		"        </cue>",
		"        <cue name=\"OnUndocked\" instantiate=\"true\">",
		"          <conditions>",
		"            <event_object_undocked_from group=\"parent.$stops\"/>",
		"          </conditions>",
		"          <actions>",
		"            <set_value name=\"$boat\" exact=\"null\"/>",
		"            <do_if value=\"@event.param.isclass.ship and @event.param.isplayerowned\">",
		"              <set_value name=\"$boat\" exact=\"event.param\"/>",
		"            </do_if>",
		"            <do_elseif value=\"@event.object.isclass.ship and @event.object.isplayerowned\">",
		"              <set_value name=\"$boat\" exact=\"event.object\"/>",
		"            </do_elseif>",
		"            <do_elseif value=\"@event.param2.isclass.ship and @event.param2.isplayerowned\">",
		"              <set_value name=\"$boat\" exact=\"event.param2\"/>",
		"            </do_elseif>",
		"            <do_if value=\"$boat and @$boat.idcode and (not @$boat.isclass.ship_xs)\">",
		"            <set_value name=\"$clock\" exact=\"player.systemtime.{'%Y-%m-%d %H:%M:%S'}\"/>",
		"            <set_value name=\"$code\" exact=\"if @$boat.idcode then $boat.idcode else 'unknown'\"/>",
		"            <set_value name=\"$shipname\" exact=\"if @$boat.knownname then $boat.knownname else if @$boat.name then $boat.name else 'unknown'\"/>",
		"            <set_value name=\"$hold\" exact=\"if @$boat.cargo.capacity.all then $boat.cargo.capacity.all else 0\"/>",
		"            <set_value name=\"$open\" exact=\"if @$boat.cargo.free.all then $boat.cargo.free.all else 0\"/>",
		"            <set_value name=\"$vol\" exact=\"if $hold gt 0 then $hold - $open else 0\"/>",
		"            <set_value name=\"$stop\" exact=\"null\"/>",
		"            <do_if value=\"@event.object\">",
		"              <run_actions ref=\"PickStop\" result=\"$stop\">",
		"                <param name=\"node\" value=\"event.object\"/>",
		"              </run_actions>",
		"            </do_if>",
		"            <do_if value=\"(not $stop) and @event.param\">",
		"              <run_actions ref=\"PickStop\" result=\"$stop\">",
		"                <param name=\"node\" value=\"event.param\"/>",
		"              </run_actions>",
		"            </do_if>",
		"            <set_value name=\"$stopcode\" exact=\"if @$stop.idcode then $stop.idcode else 'unknown'\"/>",
		"            <set_value name=\"$stopname\" exact=\"if @$stop.knownname then $stop.knownname else if @$stop.debugname then $stop.debugname else 'unknown'\"/>",
		"            <do_if value=\"(not $stop) and parent.$at.{$code}?\">",
		"              <set_value name=\"$stopcode\" exact=\"parent.$at.{$code}\"/>",
		"              <set_value name=\"$stopname\" exact=\"parent.$label.{$code}\"/>",
		"            </do_if>",
		"            <do_if value=\"$stopcode == 'unknown'\">",
		"              <do_if value=\"@event.object.idcode and (event.object.idcode != $code)\">",
		"                <set_value name=\"$stopcode\" exact=\"event.object.idcode\"/>",
		"                <set_value name=\"$stopname\" exact=\"if @event.object.knownname then event.object.knownname else if @event.object.debugname then event.object.debugname else if @event.object.name then event.object.name else 'unknown'\"/>",
		"              </do_if>",
		"              <do_elseif value=\"@event.param.idcode and (event.param.idcode != $code)\">",
		"                <set_value name=\"$stopcode\" exact=\"event.param.idcode\"/>",
		"                <set_value name=\"$stopname\" exact=\"if @event.param.knownname then event.param.knownname else if @event.param.debugname then event.param.debugname else if @event.param.name then event.param.name else 'unknown'\"/>",
		"              </do_elseif>",
		"              <do_else>",
		"                <set_value name=\"$stopname\" exact=\"if @event.object.debugname then event.object.debugname else if @event.object.name then event.object.name else 'unknown'\"/>",
		"              </do_else>",
		"            </do_if>",
		"            <set_value name=\"$kind\" exact=\"'leave'\"/>",
		"            <remove_value name=\"parent.$at.{$code}\"/>",
		"            <remove_value name=\"parent.$label.{$code}\"/>",
		"            <set_value name=\"$blob\" exact=\"" + line + "\"/>",
		"            <debug_to_file name=\"parent.$file\" directory=\"'" + LOG_DIR + "'\" text=\"$blob\" output=\"true\" append=\"true\" chance=\"100\"/>",
		"            </do_if>",
		"          </actions>",
		"        </cue>",
		"      </cues>",
		"    </cue>",
		"  </cues>",
		"</mdscript>",
		""
	].join("\n");
}
function readme() {
	return [
		"Atlas Ship Log 1.32",
		"===================",
		"",
		"Created by Atlas Rand Gaming",
		"Copyright (c) 2026 Atlas Rand Gaming. All rights reserved.",
		"First working version, renamed Atlas Ship Log.",
		"",
		"CSV: logs\\" + LOG_DIR + "\\" + LOG_FILE_PREFIX + "_YYYYMMDD_HHMMSS.csv",
		"datetime,ship_id,ship_name,station_name,station_id,cargo_volume,action,docked",
		"docked is 1 on dock, 0 on leave.",
		"",
		"Tracks player-owned S/M/L/XL ships only.",
		"Requires Steam launch option -scriptlogfiles.",
		""
	].join("\n");
}
function generateMod() {
	return [
		{
			path: "content.xml",
			contents: contentXml(),
			kind: "xml"
		},
		{
			path: "md/" + MOD_ID + ".xml",
			contents: mdXml(),
			kind: "xml"
		},
		{
			path: "readme.txt",
			contents: readme(),
			kind: "text"
		}
	];
}
function fileTree(files = generateMod()) {
	return [MOD_ID + "/", ...files.map((f) => "  " + f.path)].join("\n");
}
function zipFilename() {
	return `${MOD_ID}_v${MOD_VERSION_LABEL}.zip`;
}
function zipHref() {
	return `/${zipFilename()}`;
}
async function downloadModZip() {
	try {
		const zip = new import_lib.default();
		const root = zip.folder(MOD_ID);
		if (!root) throw new Error("Could not create zip folder");
		for (const file of generateMod()) root.file(file.path, file.contents);
		const blob = await zip.generateAsync({ type: "blob" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = zipFilename();
		document.body.appendChild(a);
		a.click();
		a.remove();
		window.setTimeout(() => URL.revokeObjectURL(url), 1500);
	} catch {
		const a = document.createElement("a");
		a.href = zipHref();
		a.download = zipFilename();
		document.body.appendChild(a);
		a.click();
		a.remove();
	}
}
var Route$1 = createFileRoute("/install")({ component: Install });
var STEPS = [
	{
		n: "01",
		title: "Add the launch flag",
		body: "Steam → X4: Foundations → Properties → Launch Options → -scriptlogfiles. This is an engine switch. The mod cannot turn it on from inside the game."
	},
	{
		n: "02",
		title: "Download and extract Atlas Ship Log",
		body: "The zip contains one folder named atlas_ship_log. Extract so content.xml sits directly inside extensions/atlas_ship_log/ — not nested one level deeper. Delete any old ship_log folder first."
	},
	{
		n: "03",
		title: "Enable the extension",
		body: "Launch X4, open the Extension Manager, tick Atlas Ship Log. Load a save or start a game."
	},
	{
		n: "04",
		title: "Confirm the CSV",
		body: "After the universe loads, logs/AtlasShipLog/ should contain an AtlasShipLog_YYYYMMDD_HHMMSS.csv file with a header row. The engine may add its own timestamp to the name. Dock a player ship at a station; a data row appears within a second or two."
	}
];
function Install() {
	const tree = fileTree();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-dvh flex-col overflow-x-hidden bg-bg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, { current: "/install" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto w-full max-w-3xl flex-1 px-4 py-10 md:px-8 md:py-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs tracking-[0.2em] text-accent uppercase",
					children: "Install"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 font-display text-4xl font-semibold md:text-5xl",
					children: "From zip to log file"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-muted",
					children: "This is a normal Egosoft extension. If you can install any Nexus or Workshop mod, you can install this — plus one Steam launch option the engine requires for named log files."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "lg",
						onClick: async () => {
							await downloadModZip();
							toast("Archive ready", { description: zipFilename() });
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}),
							"Download ",
							zipFilename()
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-10 space-y-6",
					children: STEPS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "grid grid-cols-[auto_1fr] gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-sm text-accent",
							children: s.n
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl font-semibold",
							children: s.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: s.body
						})] })]
					}, s.n))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-12 rounded-xl bg-surface p-5 shadow-[var(--shadow-border)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-fg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Folder, { className: "size-4 text-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl font-semibold",
							children: "Paths"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-4 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs tracking-wide text-subtle uppercase",
								children: "Windows extension"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 break-all font-mono text-sm text-fg",
								children: "Documents\\Egosoft\\X4\\extensions\\atlas_ship_log\\"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs tracking-wide text-subtle uppercase",
								children: "Linux extension"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 break-all font-mono text-sm text-fg",
								children: "~/.config/EgoSoft/X4/extensions/atlas_ship_log/"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs tracking-wide text-subtle uppercase",
								children: "CSV output"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 break-all font-mono text-sm text-fg",
								children: "Documents\\Egosoft\\X4\\<id>\\logs\\AtlasShipLog\\"
							})] })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-8 rounded-xl bg-surface p-5 shadow-[var(--shadow-border)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl font-semibold",
						children: "Zip contents"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "mt-3 overflow-x-auto font-mono text-sm text-muted",
						children: tree
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-8 text-sm text-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/workshop",
						className: "text-accent underline-offset-4 hover:underline",
						children: "MD source"
					})
				})
			]
		})]
	});
}
var Tabs = Root2;
var TabsList = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
	ref,
	className: cn("inline-flex h-10 items-center gap-1 rounded-md bg-elevated p-1", className),
	...props
}));
TabsList.displayName = List.displayName;
var TabsTrigger = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trigger, {
	ref,
	className: cn("inline-flex h-8 items-center justify-center rounded-sm px-3 text-sm text-muted", "transition-[color,background-color] duration-[var(--motion-quick)] ease-[var(--ease-out)]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50", "data-[state=active]:bg-surface data-[state=active]:text-fg", className),
	...props
}));
TabsTrigger.displayName = Trigger.displayName;
var TabsContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content, {
	ref,
	className: cn("mt-3 focus-visible:outline-none", className),
	...props
}));
TabsContent.displayName = Content.displayName;
function XmlPreview() {
	const files = (0, import_react.useMemo)(() => generateMod(), []);
	const [tab, setTab] = (0, import_react.useState)(files[0]?.path ?? "content.xml");
	const active = files.find((f) => f.path === tab) ?? files[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
		value: active?.path,
		onValueChange: setTab,
		className: "min-w-0 max-w-full",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsList, {
			className: "h-auto w-full max-w-full flex-wrap justify-start",
			children: files.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
				value: f.path,
				className: "max-w-full font-mono text-xs normal-case",
				children: f.path
			}, f.path))
		}), files.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
			value: f.path,
			className: "min-w-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "max-h-80 overflow-auto rounded-md bg-elevated p-4 font-mono text-xs leading-relaxed break-all whitespace-pre-wrap text-muted shadow-[var(--shadow-border)]",
				children: f.contents
			})
		}, f.path))]
	});
}
var Route = createFileRoute("/workshop")({ component: Source });
function Source() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-dvh flex-col overflow-x-hidden bg-bg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, { current: "/workshop" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto w-full max-w-5xl flex-1 px-4 py-10 md:px-8 md:py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs tracking-[0.2em] text-accent uppercase",
						children: "Source"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-display text-4xl font-semibold md:text-5xl",
						children: "What's in the zip"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-muted",
						children: "Mission Director only. No Lua, no Sir Nukes. Opens the CSV the same way the hello-world test did, then polls player S/M/L/XL ships for dock and leave."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: async () => {
						await downloadModZip();
						toast("Archive ready", { description: zipFilename() });
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), "Download"]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 min-w-0 max-w-full",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(XmlPreview, {})
			})]
		})]
	});
}
var rootRouteChildren = {
	IndexRoute: Route$2.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$3
	}),
	InstallRoute: Route$1.update({
		id: "/install",
		path: "/install",
		getParentRoute: () => Route$3
	}),
	WorkshopRoute: Route.update({
		id: "/workshop",
		path: "/workshop",
		getParentRoute: () => Route$3
	})
};
var routeTree = Route$3._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { MOD_ID as a, Button as c, cn as d, SAMPLE_CSV as i, SiteHeader as l, downloadModZip as n, MOD_NAME as o, zipFilename as r, MOD_VERSION_LABEL as s, router_exports as t, Mark as u };
