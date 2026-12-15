import { createHash } from "node:crypto";

/** Hash of an English source text, stored as `ptFrom` or `esFrom` next to its translation. */
export function textHash(en: string): string {
  const normalized = en.trim().replace(/\s+/g, " ");
  return createHash("sha256").update(normalized).digest("hex").slice(0, 8);
}

/** The languages the English is translated into. */
export const TRANSLATIONS = ["pt", "es"] as const;
export type Translation = (typeof TRANSLATIONS)[number];
export const LANGUAGE_NAME: Record<Translation, string> = { pt: "Portuguese", es: "Spanish" };

export type LocalizedTextNode = { en: string; pt?: unknown; ptFrom?: unknown; es?: unknown; esFrom?: unknown };

const LOCALIZED_KEYS = new Set(["en", "pt", "ptFrom", "es", "esFrom"]);

function isLocalizedText(value: unknown): value is LocalizedTextNode {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const keys = Object.keys(value);
  return (
    typeof (value as { en?: unknown }).en === "string" && keys.every((key) => LOCALIZED_KEYS.has(key))
  );
}

/** Every `{ en, pt?, ptFrom? }` object in a JSON value, with its path. */
export function* localizedTexts(
  value: unknown,
  path = "",
): Generator<{ path: string; text: LocalizedTextNode }> {
  if (isLocalizedText(value)) {
    yield { path, text: value };
    return;
  }
  if (Array.isArray(value)) {
    for (const [index, item] of value.entries()) yield* localizedTexts(item, `${path}[${index}]`);
  } else if (typeof value === "object" && value !== null) {
    for (const [key, item] of Object.entries(value)) {
      yield* localizedTexts(item, path ? `${path}.${key}` : key);
    }
  }
}
