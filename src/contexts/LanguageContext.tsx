import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  translations,
  type Language,
  type Translation,
} from "@/translations";

const STORAGE_KEY = "newbug-lang";
const DEFAULT_LANG: Language = "en";

export interface LanguageContextValue {
  lang: Language;
  dir: "rtl" | "ltr";
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (key: string) => string;
  tArray: <T = unknown>(key: string) => T[];
  translations: Translation;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

function detectInitialLang(): Language {
  if (typeof window === "undefined") return DEFAULT_LANG;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "ar" || stored === "en") return stored;
  } catch {
    /* localStorage may throw in private mode; fall back silently */
  }
  const browser = window.navigator.language?.toLowerCase() ?? "";
  if (browser.startsWith("ar")) return "ar";
  return DEFAULT_LANG;
}

function resolve(obj: unknown, path: string): unknown {
  if (!path) return obj;
  return path.split(".").reduce<unknown>((acc, key) => {
    if (acc && typeof acc === "object" && key in (acc as object)) {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, obj);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => detectInitialLang());

  const dir: "rtl" | "ltr" = lang === "ar" ? "rtl" : "ltr";

  // Sync <html lang> and <html dir>
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore storage errors */
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "ar" ? "en" : "ar");
  }, [lang, setLang]);

  const t = useCallback(
    (key: string): string => {
      const value = resolve(translations[lang], key);
      if (typeof value === "string") return value;
      if (import.meta.env.DEV && value === undefined) {
        // eslint-disable-next-line no-console
        console.warn(`[i18n] Missing translation key: ${key} (${lang})`);
      }
      return key;
    },
    [lang]
  );

  const tArray = useCallback(
    <T = unknown,>(key: string): T[] => {
      const value = resolve(translations[lang], key);
      return Array.isArray(value) ? (value as T[]) : [];
    },
    [lang]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      dir,
      setLang,
      toggleLang,
      t,
      tArray,
      translations: translations[lang],
    }),
    [lang, dir, setLang, toggleLang, t, tArray]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}