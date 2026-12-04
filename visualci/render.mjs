// Renders every document in visualci/documents to a PDF, for VisualCI to compare.
// Usage: node visualci/render.mjs <out-dir>   (after `yarn build`)
import { renderToBuffer, Font } from "@react-pdf/renderer";
import { mkdirSync, readdirSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.argv[2] || "visualci-out";
mkdirSync(out, { recursive: true });

const font = (name) => `${here}fonts/${name}`;
Font.register({
  family: "Roboto",
  fonts: [
    { src: font("Roboto-Regular.ttf") },
    { src: font("Roboto-Bold.ttf"), fontWeight: "bold" },
  ],
});
// Per-script subsets, as Google Fonts and Fontsource serve them: the Arabic
// subset has no Latin letters, digits or punctuation, so those fall back.
Font.register({
  family: "Noto Sans Arabic",
  fonts: [
    { src: font("NotoSansArabic-arabic-400.ttf") },
    { src: font("NotoSansArabic-arabic-700.ttf"), fontWeight: "bold" },
  ],
});
Font.register({
  family: "Noto Sans",
  fonts: [
    { src: font("NotoSans-latin-400.ttf") },
    { src: font("NotoSans-latin-700.ttf"), fontWeight: "bold" },
  ],
});

let failed = 0;
for (const file of readdirSync(`${here}documents`).filter((f) => f.endsWith(".mjs")).sort()) {
  const name = file.replace(/\.mjs$/, "");
  try {
    const { default: document } = await import(`${here}documents/${file}`);
    writeFileSync(`${out}/${name}.pdf`, await renderToBuffer(document()));
    console.log(`rendered ${name}.pdf`);
  } catch (error) {
    failed += 1;
    writeFileSync(`${out}/${name}.error.txt`, `${name} failed to render:\n${error.stack}\n`);
    console.error(`${name} failed: ${error.message}`);
  }
}
if (failed) console.error(`${failed} document(s) failed to render`);
