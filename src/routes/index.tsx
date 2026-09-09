import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download } from "lucide-react";
import { toast } from "sonner";
import { Mark } from "@/components/mark";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SAMPLE_CSV } from "@/lib/mod/generate";
import { downloadModZip, zipFilename } from "@/lib/mod/download";
import { MOD_NAME, MOD_VERSION_LABEL, WORKSHOP_ID } from "@/lib/mod/types";

export const Route = createFileRoute("/")({ component: Home });

async function handleDownload() {
  await downloadModZip();
  toast("Archive ready", {
    description: zipFilename() + " — drop atlas_ship_log into your extensions folder.",
  });
}

function Home() {
  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-bg">
      <div className="pointer-events-none absolute inset-0 ledger-rule opacity-40" />
      <div className="relative z-10 flex min-h-dvh flex-col">
        <SiteHeader current="/" />

        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-10 md:px-8 md:py-16">
          <section className="stagger-in max-w-3xl">
            <p className="mb-4 font-mono text-xs tracking-[0.22em] text-accent uppercase">
              Extension // X4 Foundations // v{MOD_VERSION_LABEL}
            </p>
            <h1 className="font-display text-5xl font-semibold tracking-tight text-fg md:text-7xl">
              {MOD_NAME}
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted md:text-lg">
              No HUD. When a player-owned ship docks at a station or leaves one,
              Atlas Ship Log appends a row to a CSV in the game logs folder. One file
              per play session.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" onClick={handleDownload}>
                <Download />
                Download {zipFilename()}
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/install">
                  Install steps
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </section>

          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-border shadow-[var(--shadow-border)] md:grid-cols-4">
            {[
              ["Mod ID", WORKSHOP_ID],
              ["Game", "X4 7.00+ / 9.00"],
              ["Dependency", "None"],
              ["Save flag", "save=0, removable"],
            ].map(([k, v]) => (
              <div key={k} className="bg-surface px-4 py-4">
                <dt className="text-[0.6875rem] tracking-wide text-subtle uppercase">{k}</dt>
                <dd className="mt-1 font-mono text-sm text-fg">{v}</dd>
              </div>
            ))}
          </dl>

          <section className="mt-16 grid gap-4 md:grid-cols-3">
            {[
              {
                t: "Session file",
                d: "On load, creates AtlasShipLog_YYYY-MM-DD_HH-MM-SS.csv under logs\\AtlasShipLog\\.",
              },
              {
                t: "Dock and leave",
                d: "A row when a player-owned S/M/L/XL ship docks at a station, and another when it leaves. Drones are skipped.",
              },
              {
                t: "Always on",
                d: "No in-game toggle. Enable or disable the extension in the Extension Manager.",
              },
            ].map((c) => (
              <article key={c.t} className="rounded-lg bg-surface p-5 shadow-[var(--shadow-border)]">
                <h2 className="font-display text-xl font-semibold text-fg">{c.t}</h2>
                <p className="mt-2 text-sm text-muted">{c.d}</p>
              </article>
            ))}
          </section>

          <section className="mt-16">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <h2 className="font-display text-3xl font-semibold">What a row looks like</h2>
              <Badge variant="accent">CSV</Badge>
            </div>
            <pre className="max-w-full overflow-x-auto rounded-lg bg-elevated p-4 font-mono text-xs leading-relaxed text-fg shadow-[var(--shadow-border)] md:text-sm">
              {SAMPLE_CSV}
            </pre>
            <p className="mt-3 text-sm text-muted">
              datetime is the real-world clock. IDs are in-game idcodes. action is dock or leave.
              Cargo is used volume over total volume, all ware types, as a percent.
            </p>
          </section>

          <section className="mt-16 rounded-lg bg-surface p-5 shadow-[var(--shadow-border)] md:p-8">
            <div className="flex items-start gap-3">
              <Mark className="mt-0.5 size-6 shrink-0" />
              <div>
                <h2 className="font-display text-2xl font-semibold">Required launch flag</h2>
                <p className="mt-2 max-w-2xl text-sm text-muted">
                  X4 will not write a named file unless the game is started with{" "}
                  <code className="font-mono text-fg">-scriptlogfiles</code>. Steam → X4 →
                  Properties → Launch Options.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Button asChild variant="ghost" size="sm">
                    <Link to="/workshop">Read the MD source</Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
