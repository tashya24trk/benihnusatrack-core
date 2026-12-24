import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  MapPin,
  QrCode,
  Search,
  ShieldCheck,
  Sprout,
  Truck,
} from 'lucide-react';
import { PublicHeader } from '../components/PublicHeader';
import { PublicFooter } from '../components/PublicFooter';
import { SafeImage } from '../components/SafeImage';
import { useLanguage } from '../context/LanguageContext';
import type { RegisterableRole } from '../types';

const HERO_IMAGE = '/src/assets/images/hero_oil_palm_nursery_1798033525298.jpg';
const INSPECTION_IMAGE = '/src/assets/images/stage_seedling_inspection_1798033528340.jpg';
const PLANTATION_IMAGE = '/src/assets/images/stage_plantation_aerial_1798033527269.jpg';

const STEP_ICONS = [Sprout, ShieldCheck, Truck, MapPin];
const ROLE_KEYS: RegisterableRole[] = ['PRODUSEN', 'REGULATOR', 'DISTRIBUTOR', 'FARMER'];

export function LandingPage() {
  const navigate = useNavigate();
  const { t, getRoleLabel, getRoleDescription, getStatusLabel } = useLanguage();
  const [batchId, setBatchId] = useState('BATCH-2026-001');
  const [searchError, setSearchError] = useState('');

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = batchId.trim();
    if (!cleaned) {
      setSearchError(t.landing.searchError);
      return;
    }
    setSearchError('');
    navigate(`/passport/${encodeURIComponent(cleaned)}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <PublicHeader />

      <main className="flex-1">
        {/* Hero Split Section */}
        <section className="border-b border-slate-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-sm font-semibold text-emerald-800 tracking-wide">
                  {t.landing.eyebrow}
                </p>
                <h1 className="mt-3 font-display font-bold text-slate-900 tracking-tight text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] [text-wrap:balance]">
                  {t.landing.heroTitle}
                </h1>
                <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  {t.landing.heroSubtitle}
                </p>

                {/* Form Pencarian Cepat Batch ID */}
                <form
                  onSubmit={handleSearch}
                  className="mt-8 bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 max-w-xl"
                >
                  <label
                    htmlFor="batch-search-input"
                    className="block text-sm font-semibold text-slate-900"
                  >
                    {t.landing.searchTitle}
                  </label>
                  <p className="mt-1 text-xs text-slate-600">{t.landing.searchHint}</p>
                  <div className="mt-3 flex flex-col sm:flex-row gap-2.5">
                    <div className="relative flex-1">
                      <Search
                        className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="batch-search-input"
                        type="text"
                        value={batchId}
                        onChange={(e) => {
                          setBatchId(e.target.value);
                          if (searchError) setSearchError('');
                        }}
                        placeholder={t.landing.searchPlaceholder}
                        className="w-full h-11 pl-10 pr-3.5 text-sm font-mono bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20"
                      />
                    </div>
                    <button
                      type="submit"
                      className="h-11 px-5 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2"
                    >
                      <QrCode className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.landing.searchBtn}</span>
                    </button>
                  </div>
                  {searchError && (
                    <p className="mt-2 text-xs font-medium text-rose-700" role="alert">
                      {searchError}
                    </p>
                  )}
                </form>

                {/* Tautan Autentikasi */}
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-1.5 font-semibold text-emerald-900 hover:text-emerald-700 transition-colors whitespace-nowrap"
                  >
                    <span>{t.landing.goDashboard}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <Link
                    to="/register"
                    className="font-medium text-slate-700 hover:text-emerald-900 underline underline-offset-4 transition-colors whitespace-nowrap"
                  >
                    {t.landing.requestNewAccount}
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 flex">
                <div className="relative w-full min-h-[300px] lg:min-h-[480px] rounded-xl overflow-hidden border border-slate-200 bg-emerald-950">
                  <SafeImage
                    src={HERO_IMAGE}
                    alt={t.landing.heroImageAlt}
                    className="w-full h-full object-cover"
                    fallbackLabel={t.landing.heroFallback}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-6 sm:p-7">
                    <p className="text-xs font-mono text-emerald-200 tracking-wide">
                      {t.landing.heroCaptionTag}
                    </p>
                    <p className="mt-1.5 text-sm sm:text-base font-medium text-white max-w-md">
                      {t.landing.heroCaptionText}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width Key Lifecycle Strip */}
        <section id="alur" className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="max-w-2xl">
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-slate-900 [text-wrap:balance]">
                {t.landing.lifecycleTitle}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {t.landing.lifecycleSubtitle}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {t.landing.steps.map((step, index) => {
                const Icon = STEP_ICONS[index] ?? Sprout;
                return (
                  <div
                    key={step.number}
                    className="pt-6 border-t border-slate-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="font-mono font-semibold text-emerald-900 tabular-nums">
                          {step.number}
                        </span>
                        <span className="font-mono tracking-wide">
                          {getStatusLabel(step.statusKey)}
                        </span>
                      </div>
                      <div className="mt-5 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-emerald-900/5 text-emerald-900">
                        <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 text-lg font-bold text-slate-900 tracking-tight">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Asymmetric Visual Narrative */}
            <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 bg-white flex flex-col">
                <div className="aspect-[4/3] w-full overflow-hidden bg-emerald-950">
                  <SafeImage
                    src={INSPECTION_IMAGE}
                    alt={t.landing.auditImageAlt}
                    className="w-full h-full object-cover"
                    fallbackLabel={t.landing.auditFallback}
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                      {t.landing.auditCardTitle}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {t.landing.auditCardDesc}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 rounded-xl overflow-hidden border border-slate-200 bg-white flex flex-col">
                <div className="aspect-[16/9] lg:aspect-auto lg:flex-1 min-h-[260px] w-full overflow-hidden bg-emerald-950">
                  <SafeImage
                    src={PLANTATION_IMAGE}
                    alt={t.landing.geoImageAlt}
                    className="w-full h-full object-cover"
                    fallbackLabel={t.landing.geoFallback}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                    {t.landing.geoCardTitle}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {t.landing.geoCardDesc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Roles Overview */}
        <section id="peran" className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
              <div className="lg:col-span-4">
                <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-slate-900 [text-wrap:balance]">
                  {t.landing.rolesTitle}
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  {t.landing.rolesSubtitle}
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
                {ROLE_KEYS.map((roleKey) => (
                  <div
                    key={roleKey}
                    className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                  >
                    <div className="sm:col-span-4">
                      <p className="text-base font-bold text-slate-900">
                        {getRoleLabel(roleKey)}
                      </p>
                      <p className="mt-0.5 text-xs font-mono text-emerald-800">{roleKey}</p>
                    </div>
                    <p className="sm:col-span-8 text-sm text-slate-600 leading-relaxed">
                      {getRoleDescription(roleKey)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Closing Action Band */}
        <section className="bg-emerald-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight [text-wrap:balance]">
                {t.landing.ctaTitle}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-emerald-100 leading-relaxed">
                {t.landing.ctaSubtitle}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/login"
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-emerald-950 bg-white rounded-lg hover:bg-emerald-50 transition-colors whitespace-nowrap shrink-0"
              >
                {t.landing.ctaLogin}
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white border border-emerald-400/60 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0"
              >
                {t.landing.ctaRegister}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
