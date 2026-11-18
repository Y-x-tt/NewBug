import { ar } from "./ar";
import { en } from "./en";
import type { Translation } from "./en";

export type Language = "ar" | "en";

export const translations: Record<Language, Translation> = {
  ar,
  en,
};

export type { Translation };
export { ar, en };