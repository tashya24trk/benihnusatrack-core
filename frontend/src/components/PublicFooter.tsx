import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { BrandMark } from './BrandMark';

export function PublicFooter() {
  const { t, fmt } = useLanguage();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="space-y-2 max-w-md">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-base font-display font-bold text-emerald-950"
            >
              <BrandMark className="w-6 h-6 text-emerald-900" />
              <span>{t.common.appName}</span>
            </Link>
            <p className="text-sm text-slate-600 leading-relaxed">{t.footer.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-medium text-slate-600">
            <a href="/#alur" className="hover:text-emerald-900 transition-colors whitespace-nowrap">
              {t.footer.workflow}
            </a>
            <a href="/#peran" className="hover:text-emerald-900 transition-colors whitespace-nowrap">
              {t.footer.userRoles}
            </a>
            <Link
              to="/passport/BATCH-2026-001"
              className="hover:text-emerald-900 transition-colors whitespace-nowrap"
            >
              {t.footer.publicPassport}
            </Link>
            <Link to="/login" className="hover:text-emerald-900 transition-colors whitespace-nowrap">
              {t.footer.login}
            </Link>
            <Link
              to="/register"
              className="hover:text-emerald-900 transition-colors whitespace-nowrap"
            >
              {t.footer.register}
            </Link>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">
          <p>{fmt(t.footer.rights, { year: new Date().getFullYear() })}</p>
          <p>{t.footer.networkNote}</p>
        </div>
      </div>
    </footer>
  );
}
