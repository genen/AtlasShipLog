import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createJiti } from "jiti";
import JSZip from "jszip";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const jiti = createJiti(join(root, "scripts/pack-mod.mjs"), {
  interopDefault: true,
});

const { generateMod } = await jiti.import(join(root, "src/lib/mod/generate.ts"));
const { MOD_ID, MOD_VERSION_LABEL } = await jiti.import(
  join(root, "src/lib/mod/types.ts"),
);

const files = generateMod();
const extDir = join(root, "extensions", MOD_ID);

for (const file of files) {
  const dest = join(extDir, file.path);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, file.contents);
}

const zip = new JSZip();
const folder = zip.folder(MOD_ID);
if (!folder) throw new Error("zip folder");
for (const file of files) {
  folder.file(file.path, file.contents);
}
const buf = await zip.generateAsync({
  type: "nodebuffer",
  compression: "DEFLATE",
});

const name = `${MOD_ID}_v${MOD_VERSION_LABEL}.zip`;
mkdirSync(join(root, "public"), { recursive: true });
mkdirSync(join(root, "artifacts"), { recursive: true });
writeFileSync(join(root, "public", name), buf);
writeFileSync(join(root, "artifacts", name), buf);
console.log("packed", name, files.map((f) => f.path).join(", "));
