import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { BrandMark } from './BrandMark';
import { LanguageSwitcher } from './LanguageSwitcher';

export function PublicHeader() {
  const { isAuthenticated } = useAuth();
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-lg font-display font-bold tracking-tight text-emerald-950 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 rounded-md"
        >
          <BrandMark className="w-7 h-7 text-emerald-900 shrink-0" />
          <span>{t.common.appName}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <a
            href="/#alur"
            className="hover:text-emerald-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.header.workflow}
          </a>
          <a
            href="/#peran"
            className="hover:text-emerald-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.header.roles}
          </a>
          <Link
            to="/passport/BATCH-2026-001"
            className="hover:text-emerald-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.header.checkPassport}
          </Link>
          <Link
            to="/login"
            className="hover:text-emerald-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.header.login}
          </Link>
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div className="hidden sm:block">
            <LanguageSwitcher variant="light" />
          </div>

          {isAuthenticated ? (
            <Link
              to="/dashboard"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2"
            >
              {t.header.dashboard}
            </Link>
          ) : (
            <Link
              to="/register"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2"
            >
              {t.header.registerAccount}
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
            aria-label={mobileOpen ? t.header.closeNav : t.header.openNav}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <nav className="px-4 py-4 flex flex-col gap-1 text-sm font-medium text-slate-700">
            <div className="pb-3 mb-2 border-b border-slate-100 sm:hidden">
              <LanguageSwitcher variant="light" fullWidth />
            </div>
            <a
              href="/#alur"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg hover:bg-slate-50"
            >
              {t.header.workflow}
            </a>
            <a
              href="/#peran"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg hover:bg-slate-50"
            >
              {t.header.roles}
            </a>
            <Link
              to="/passport/BATCH-2026-001"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg hover:bg-slate-50"
            >
              {t.header.checkPassport}
            </Link>
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg hover:bg-slate-50"
            >
              {t.header.login}
            </Link>
            <div className="pt-2 mt-2 border-t border-slate-100">
              <Link
                to={isAuthenticated ? '/dashboard' : '/register'}
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 transition-colors"
              >
                {isAuthenticated ? t.common.openDashboard : t.header.registerAccount}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
