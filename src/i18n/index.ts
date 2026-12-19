import { en } from "./en";

export type Lang = "es" | "en";

const normalize = (s: string) => s.replace(/\s+/g, " ").trim();
const dictionary = new Map(Object.entries(en).map(([es, text]) => [normalize(es), text]));

/**
 * El texto fuente del sitio es español y es la clave del diccionario inglés
 * (`en.ts`). En español devuelve el texto tal cual; en inglés lo busca y, si
 * falta, deja una marca ⟦…⟧ que `scripts/check-i18n.mjs` detecta después del
 * build: una traducción olvidada nunca llega a publicarse.
 */
export function useT(lang: Lang) {
	return (source: string): string => {
		if (lang === "es") return source;
		return dictionary.get(normalize(source)) ?? `⟦${normalize(source)}⟧`;
	};
}

/** `**x**` → negrita. Para frases con una palabra clave resaltada. */
export const rich = (s: string) => s.replace(/\*\*(.+?)\*\*/g, '<strong class="text-ink font-semibold">$1</strong>');

export const homePath = (lang: Lang, basePath: string) => (lang === "en" ? `${basePath}/en/` : `${basePath}/`);
export const otherLang = (lang: Lang): Lang => (lang === "es" ? "en" : "es");
