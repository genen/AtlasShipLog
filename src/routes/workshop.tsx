import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { toast } from "sonner";
import { SiteHeader } from "@/components/site-header";
import { XmlPreview } from "@/components/xml-preview";
import { Button } from "@/components/ui/button";
import { downloadModZip, zipFilename } from "@/lib/mod/download";

export const Route = createFileRoute("/workshop")({ component: Source });

export function Source() {
  return (
    <div className="flex min-h-dvh flex-col overflow-x-hidden bg-bg">
      <SiteHeader current="/workshop" />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 md:px-8 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">Source</p>
            <h1 className="mt-2 font-display text-4xl font-semibold md:text-5xl">What's in the zip</h1>
            <p className="mt-3 max-w-2xl text-muted">
              Mission Director only. No Lua, no Sir Nukes. Opens the CSV the same way the
              hello-world test did, then polls player S/M/L/XL ships for dock and leave.
            </p>
          </div>
          <Button
            onClick={async () => {
              await downloadModZip();
              toast("Archive ready", { description: zipFilename() });
            }}
          >
            <Download />
            Download
          </Button>
        </div>

        <div className="mt-10 min-w-0 max-w-full">
          <XmlPreview />
        </div>
      </main>
    </div>
  );
}
