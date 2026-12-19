// Falla el build si quedó una traducción sin hacer en la página en inglés.
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../dist/en/index.html", import.meta.url), "utf8");
const missing = [...new Set([...html.matchAll(/⟦([^⟧]+)⟧/g)].map((m) => m[1]))];
if (missing.length) {
	console.error(`\nFaltan ${missing.length} traducciones en src/i18n/en.ts:\n` + missing.map((m) => `  - ${m}`).join("\n"));
	process.exit(1);
}
console.log("i18n: la página en inglés está completa.");
