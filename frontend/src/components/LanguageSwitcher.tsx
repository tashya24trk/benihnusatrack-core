import { useLanguage } from '../context/LanguageContext';
import { LANGUAGE_OPTIONS } from '../i18n/translations';

interface LanguageSwitcherProps {
  variant?: 'light' | 'dark';
  fullWidth?: boolean;
}

export function LanguageSwitcher({ variant = 'light', fullWidth = false }: LanguageSwitcherProps) {
  const { lang, setLang, t } = useLanguage();

  const containerClass =
    variant === 'dark'
      ? 'bg-emerald-900/80 border border-emerald-800/90'
      : 'bg-slate-100 border border-slate-200';

  return (
    <div
      role="group"
      aria-label={t.common.languageLabel}
      className={`inline-flex items-center p-0.5 rounded-lg shrink-0 ${containerClass} ${
        fullWidth ? 'w-full' : ''
      }`}
    >
      {LANGUAGE_OPTIONS.map((option) => {
        const isActive = lang === option.code;
        const activeClass =
          variant === 'dark'
            ? 'bg-emerald-50 text-emerald-950 shadow-sm'
            : 'bg-emerald-900 text-white shadow-sm';
        const inactiveClass =
          variant === 'dark'
            ? 'text-emerald-100/90 hover:text-white hover:bg-emerald-800/70'
            : 'text-slate-600 hover:text-emerald-950 hover:bg-white/70';

        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLang(option.code)}
            aria-pressed={isActive}
            title={option.fullName}
            className={`inline-flex items-center justify-center gap-1 h-7 px-2 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap ${
              fullWidth ? 'flex-1' : ''
            } ${isActive ? activeClass : inactiveClass}`}
          >
            <span aria-hidden="true" className="text-xs leading-none">
              {option.flag}
            </span>
            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
