import JSZip from "jszip";
import { generateMod } from "./generate";
import { MOD_ID, MOD_VERSION_LABEL } from "./types";

export function zipFilename() {
  return `${MOD_ID}_v${MOD_VERSION_LABEL}.zip`;
}

export function zipHref() {
  return `/${zipFilename()}`;
}

export async function downloadModZip() {
  try {
    const zip = new JSZip();
    const root = zip.folder(MOD_ID);
    if (!root) throw new Error("Could not create zip folder");
    for (const file of generateMod()) {
      root.file(file.path, file.contents);
    }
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
