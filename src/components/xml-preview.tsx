import { useMemo, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { generateMod } from "@/lib/mod/generate";

export function XmlPreview() {
  const files = useMemo(() => generateMod(), []);
  const [tab, setTab] = useState(files[0]?.path ?? "content.xml");
  const active = files.find((f) => f.path === tab) ?? files[0];

  return (
    <Tabs value={active?.path} onValueChange={setTab} className="min-w-0 max-w-full">
      <TabsList className="h-auto w-full max-w-full flex-wrap justify-start">
        {files.map((f) => (
          <TabsTrigger key={f.path} value={f.path} className="max-w-full font-mono text-xs normal-case">
            {f.path}
          </TabsTrigger>
        ))}
      </TabsList>
      {files.map((f) => (
        <TabsContent key={f.path} value={f.path} className="min-w-0">
          <pre className="max-h-80 overflow-auto rounded-md bg-elevated p-4 font-mono text-xs leading-relaxed break-all whitespace-pre-wrap text-muted shadow-[var(--shadow-border)]">
            {f.contents}
          </pre>
        </TabsContent>
      ))}
    </Tabs>
  );
}
