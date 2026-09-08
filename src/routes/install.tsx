import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, Folder } from "lucide-react";
import { toast } from "sonner";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { downloadModZip, zipFilename } from "@/lib/mod/download";
import { fileTree } from "@/lib/mod/generate";

export const Route = createFileRoute("/install")({ component: Install });

const STEPS = [
  {
    n: "01",
    title: "Add the launch flag",
    body: "Steam → X4: Foundations → Properties → Launch Options → -scriptlogfiles. This is an engine switch. The mod cannot turn it on from inside the game.",
  },
  {
    n: "02",
    title: "Download and extract Atlas Ship Log",
    body: "The zip contains one folder named atlas_ship_log. Extract so content.xml sits directly inside extensions/atlas_ship_log/ — not nested one level deeper. Delete any old ship_log folder first.",
  },
  {
    n: "03",
    title: "Enable the extension",
    body: "Launch X4, open the Extension Manager, tick Atlas Ship Log. Load a save or start a game.",
  },
  {
    n: "04",
    title: "Confirm the CSV",
    body: "After the universe loads, logs/AtlasShipLog/ should contain an AtlasShipLog_YYYY-MM-DD_HH-MM-SS.csv file with a header row. Dock a player ship at a station; a data row appears within a second or two.",
  },
];

export function Install() {
  const tree = fileTree();

  return (
    <div className="flex min-h-dvh flex-col overflow-x-hidden bg-bg">
      <SiteHeader current="/install" />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 md:px-8 md:py-16">
        <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">Install</p>
        <h1 className="mt-2 font-display text-4xl font-semibold md:text-5xl">From zip to log file</h1>
        <p className="mt-4 text-muted">
          This is a normal Egosoft extension. If you can install any Nexus or Workshop mod, you
          can install this — plus one Steam launch option the engine requires for named log files.
        </p>

        <div className="mt-8">
          <Button
            size="lg"
            onClick={async () => {
              await downloadModZip();
              toast("Archive ready", { description: zipFilename() });
            }}
          >
            <Download />
            Download {zipFilename()}
          </Button>
        </div>

        <ol className="mt-10 space-y-6">
          {STEPS.map((s) => (
            <li key={s.n} className="grid grid-cols-[auto_1fr] gap-4">
              <span className="font-mono text-sm text-accent">{s.n}</span>
              <div>
                <h2 className="font-display text-xl font-semibold">{s.title}</h2>
                <p className="mt-1 text-sm text-muted">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <section className="mt-12 rounded-xl bg-surface p-5 shadow-[var(--shadow-border)]">
          <div className="flex items-center gap-2 text-fg">
            <Folder className="size-4 text-accent" />
            <h2 className="font-display text-xl font-semibold">Paths</h2>
          </div>
          <dl className="mt-4 space-y-4">
            <div>
              <dt className="text-xs tracking-wide text-subtle uppercase">Windows extension</dt>
              <dd className="mt-1 break-all font-mono text-sm text-fg">
                Documents\Egosoft\X4\extensions\atlas_ship_log\
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-wide text-subtle uppercase">Linux extension</dt>
              <dd className="mt-1 break-all font-mono text-sm text-fg">
                ~/.config/EgoSoft/X4/extensions/atlas_ship_log/
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-wide text-subtle uppercase">CSV output</dt>
              <dd className="mt-1 break-all font-mono text-sm text-fg">
                {"Documents\\Egosoft\\X4\\<id>\\logs\\AtlasShipLog\\"}
              </dd>
            </div>
          </dl>
        </section>

        <section className="mt-8 rounded-xl bg-surface p-5 shadow-[var(--shadow-border)]">
          <h2 className="font-display text-xl font-semibold">Zip contents</h2>
          <pre className="mt-3 overflow-x-auto font-mono text-sm text-muted">{tree}</pre>
        </section>

        <p className="mt-8 text-sm text-muted">
          <Link to="/workshop" className="text-accent underline-offset-4 hover:underline">
            MD source
          </Link>
        </p>
      </main>
    </div>
  );
}
