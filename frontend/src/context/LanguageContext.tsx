import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  ACCOUNT_STATUS_LABELS,
  BATCH_STATUS_LABELS,
  LANGUAGE_OPTIONS,
  ROLE_DESCRIPTIONS_MAP,
  ROLE_LABELS_MAP,
  translations,
  type Language,
  type Translations,
} from '../i18n/translations';
import type { AccountStatus, RegisterableRole, UserRole } from '../types';

const LANG_STORAGE_KEY = 'benihnusa_lang';

function readInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'ID';
  const stored = window.localStorage.getItem(LANG_STORAGE_KEY)?.toUpperCase();
  if (stored === 'ID' || stored === 'EN' || stored === 'ZH') {
    return stored;
  }
  return 'ID';
}

export function interpolate(
  template: string,
  vars?: Record<string, string | number | undefined>
): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    vars[key] !== undefined ? String(vars[key]) : match
  );
}

interface LanguageContextValue {
  lang: Language;
  setLang: (next: Language) => void;
  t: Translations;
  locale: string;
  fmt: typeof interpolate;
  formatDate: (value?: string) => string;
  formatDateTime: (value?: string) => string;
  formatNumber: (value?: number) => string;
  getRoleLabel: (role?: string) => string;
  getRoleDescription: (role: RegisterableRole) => string;
  getStatusLabel: (status?: string) => string;
  getAccountStatusLabel: (status?: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(readInitialLanguage);

  const option = useMemo(
    () => LANGUAGE_OPTIONS.find((item) => item.code === lang) ?? LANGUAGE_OPTIONS[0],
    [lang]
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage quota / privacy mode errors
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = option.htmlLang;
    }
  }, [lang, option.htmlLang]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
  }, []);

  const formatDate = useCallback(
    (value?: string): string => {
      if (!value) return '-';
      const parsed = new Date(value);
      if (Number.isNaN(parsed.getTime())) return value;
      return new Intl.DateTimeFormat(option.locale, {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }).format(parsed);
    },
    [option.locale]
  );

  const formatDateTime = useCallback(
    (value?: string): string => {
      if (!value) return '-';
      const parsed = new Date(value);
      if (Number.isNaN(parsed.getTime())) return value;
      return new Intl.DateTimeFormat(option.locale, {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(parsed);
    },
    [option.locale]
  );

  const formatNumber = useCallback(
    (value?: number): string => {
      if (typeof value !== 'number' || Number.isNaN(value)) return '0';
      return new Intl.NumberFormat(option.locale).format(value);
    },
    [option.locale]
  );

  const getRoleLabel = useCallback(
    (role?: string): string => {
      if (!role) return '-';
      return ROLE_LABELS_MAP[lang][role as UserRole] ?? role;
    },
    [lang]
  );

  const getRoleDescription = useCallback(
    (role: RegisterableRole): string => ROLE_DESCRIPTIONS_MAP[lang][role],
    [lang]
  );

  const getStatusLabel = useCallback(
    (status?: string): string => {
      const key = status?.toUpperCase() || 'DRAFT';
      return BATCH_STATUS_LABELS[lang][key] ?? key;
    },
    [lang]
  );

  const getAccountStatusLabel = useCallback(
    (status?: string): string => {
      const key = (status?.toUpperCase() || 'PENDING') as AccountStatus;
      return ACCOUNT_STATUS_LABELS[lang][key] ?? ACCOUNT_STATUS_LABELS[lang].PENDING;
    },
    [lang]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      t: translations[lang],
      locale: option.locale,
      fmt: interpolate,
      formatDate,
      formatDateTime,
      formatNumber,
      getRoleLabel,
      getRoleDescription,
      getStatusLabel,
      getAccountStatusLabel,
    }),
    [
      lang,
      setLang,
      option.locale,
      formatDate,
      formatDateTime,
      formatNumber,
      getRoleLabel,
      getRoleDescription,
      getStatusLabel,
      getAccountStatusLabel,
    ]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
