import { _ as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { i as ArrowRight, r as Download } from "../_libs/lucide-react.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as MOD_ID, c as Button, d as cn, i as SAMPLE_CSV, l as SiteHeader, n as downloadModZip, o as MOD_NAME, r as zipFilename, s as MOD_VERSION_LABEL, u as Mark } from "./router-CgVY_y98.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CnKN09Lt.js
var import_jsx_runtime = require_jsx_runtime();
var badgeVariants = cva("inline-flex items-center rounded-sm px-2 py-0.5 text-[0.6875rem] font-medium tracking-wide uppercase", {
	variants: { variant: {
		default: "bg-elevated text-muted shadow-[var(--shadow-border)]",
		accent: "bg-accent/15 text-accent",
		xenon: "bg-xenon/15 text-xenon",
		ok: "bg-ok/15 text-ok"
	} },
	defaultVariants: { variant: "default" }
});
function Badge({ className, variant, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn(badgeVariants({ variant }), className),
		...props
	});
}
async function handleDownload() {
	await downloadModZip();
	toast("Archive ready", { description: zipFilename() + " — drop atlas_ship_log into your extensions folder." });
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-dvh overflow-x-hidden bg-bg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 ledger-rule opacity-40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 flex min-h-dvh flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, { current: "/" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-10 md:px-8 md:py-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "stagger-in max-w-3xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mb-4 font-mono text-xs tracking-[0.22em] text-accent uppercase",
								children: ["Extension // X4 Foundations // v", MOD_VERSION_LABEL]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-5xl font-semibold tracking-tight text-fg md:text-7xl",
								children: MOD_NAME
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 max-w-xl text-base text-muted md:text-lg",
								children: "No HUD. When a player-owned ship docks at a station or leaves one, Atlas Ship Log appends a row to a CSV in the game logs folder. One file per play session."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex flex-wrap gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "lg",
									onClick: handleDownload,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}),
										"Download ",
										zipFilename()
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "lg",
									variant: "outline",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/install",
										children: ["Install steps", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
									})
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
						className: "mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-border shadow-[var(--shadow-border)] md:grid-cols-4",
						children: [
							["Mod ID", MOD_ID],
							["Game", "X4 7.00+ / 9.00"],
							["Dependency", "None"],
							["Save flag", "save=0, removable"]
						].map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-surface px-4 py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-[0.6875rem] tracking-wide text-subtle uppercase",
								children: k
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 font-mono text-sm text-fg",
								children: v
							})]
						}, k))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "mt-16 grid gap-4 md:grid-cols-3",
						children: [
							{
								t: "Session file",
								d: "On load, creates AtlasShipLog_YYYYMMDD_HHMMSS.csv under logs\\AtlasShipLog\\. Header first, then rows."
							},
							{
								t: "Dock and leave",
								d: "A row when a player-owned S/M/L/XL ship docks at a station, and another when it leaves. Drones are skipped."
							},
							{
								t: "Always on",
								d: "No in-game toggle. Enable or disable the extension in the Extension Manager."
							}
						].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-lg bg-surface p-5 shadow-[var(--shadow-border)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl font-semibold text-fg",
								children: c.t
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted",
								children: c.d
							})]
						}, c.t))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-16",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-4 flex flex-wrap items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-3xl font-semibold",
									children: "What a row looks like"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									variant: "accent",
									children: "CSV"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
								className: "max-w-full overflow-x-auto rounded-lg bg-elevated p-4 font-mono text-xs leading-relaxed text-fg shadow-[var(--shadow-border)] md:text-sm",
								children: SAMPLE_CSV
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-muted",
								children: "datetime is the real-world clock. IDs are in-game idcodes. action is dock or leave. Cargo is used volume over total volume, all ware types, as a percent."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "mt-16 rounded-lg bg-surface p-5 shadow-[var(--shadow-border)] md:p-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "mt-0.5 size-6 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl font-semibold",
									children: "Required launch flag"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 max-w-2xl text-sm text-muted",
									children: [
										"X4 will not write a named file unless the game is started with",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
											className: "font-mono text-fg",
											children: "-scriptlogfiles"
										}),
										". Steam → X4 → Properties → Launch Options."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-4 flex flex-wrap gap-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "ghost",
										size: "sm",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/workshop",
											children: "Read the MD source"
										})
									})
								})
							] })]
						})
					})
				]
			})]
		})]
	});
}
//#endregion
export { Home as component };
