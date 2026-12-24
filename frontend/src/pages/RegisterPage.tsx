import { useState, type FormEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, CheckCircle2, Eye, EyeOff, Loader2 } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { SafeImage } from '../components/SafeImage';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { api, ApiError } from '../services/api';
import type { RegisterableRole } from '../types';

const SIDE_IMAGE = '/src/assets/images/stage_seedling_inspection_1798033528340.jpg';
const ROLE_OPTIONS: RegisterableRole[] = ['PRODUSEN', 'REGULATOR', 'DISTRIBUTOR', 'FARMER'];

export function RegisterPage() {
  const { isAuthenticated } = useAuth();
  const { t, getRoleLabel, getRoleDescription } = useLanguage();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<RegisterableRole>('PRODUSEN');
  const [organization, setOrganization] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !password || !organization.trim()) {
      setError(t.register.errRequired);
      return;
    }

    if (password.length < 6) {
      setError(t.register.errPasswordMin);
      return;
    }

    setLoading(true);
    try {
      const response = await api.register({
        name: name.trim(),
        email: email.trim(),
        password,
        role,
        organization: organization.trim(),
      });
      setSubmittedMessage(response?.message || t.register.successDefaultMsg);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError(t.register.errGeneric);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-white">
      {/* Left Form Panel */}
      <div className="lg:col-span-6 flex flex-col justify-between px-6 sm:px-10 lg:px-16 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-lg font-display font-bold tracking-tight text-emerald-950"
          >
            <BrandMark className="w-7 h-7 text-emerald-900" />
            <span>{t.common.appName}</span>
          </Link>
          <div className="flex items-center gap-3">
            <LanguageSwitcher variant="light" />
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-emerald-900 transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">{t.common.home}</span>
            </Link>
          </div>
        </div>

        <div className="w-full max-w-md mx-auto py-10">
          {submittedMessage ? (
            <div className="border border-emerald-200 bg-emerald-50/70 rounded-xl p-6 sm:p-8 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-900 text-white mb-4">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <h1 className="font-display font-bold text-2xl text-slate-900">
                {t.register.successTitle}
              </h1>
              <p className="mt-3 text-sm text-slate-700 leading-relaxed">{submittedMessage}</p>
              <div className="mt-5 p-3.5 bg-white border border-emerald-200 rounded-lg text-left text-xs text-slate-600 space-y-1">
                <p>
                  {t.register.summaryName}:{' '}
                  <span className="font-semibold text-slate-900">{name}</span>
                </p>
                <p>
                  {t.register.summaryEmail}:{' '}
                  <span className="font-mono text-slate-900">{email}</span>
                </p>
                <p>
                  {t.register.summaryRole}:{' '}
                  <span className="font-mono font-semibold text-emerald-900">
                    {role} ({getRoleLabel(role)})
                  </span>
                </p>
                <p>
                  {t.register.summaryOrg}:{' '}
                  <span className="font-semibold text-slate-900">{organization}</span>
                </p>
              </div>
              <p className="mt-4 text-xs text-slate-600">{t.register.successHint}</p>
              <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
                <Link
                  to="/login"
                  className="flex-1 h-10 inline-flex items-center justify-center text-sm font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 transition-colors"
                >
                  {t.register.goLogin}
                </Link>
                <Link
                  to="/"
                  className="flex-1 h-10 inline-flex items-center justify-center text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  {t.register.backHome}
                </Link>
              </div>
            </div>
          ) : (
            <>
              <h1 className="font-display font-bold text-3xl tracking-tight text-slate-900">
                {t.register.title}
              </h1>
              <p className="mt-2 text-sm text-slate-600">{t.register.subtitle}</p>

              {error && (
                <div
                  role="alert"
                  className="mt-6 flex items-start gap-2.5 p-3.5 text-sm text-rose-800 bg-rose-50 border border-rose-200 rounded-lg"
                >
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="reg-name" className="block text-sm font-semibold text-slate-800">
                    {t.register.nameLabel}
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.register.namePlaceholder}
                    className="mt-1.5 w-full h-11 px-3.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20"
                  />
                </div>

                <div>
                  <label htmlFor="reg-org" className="block text-sm font-semibold text-slate-800">
                    {t.register.orgLabel}
                  </label>
                  <input
                    id="reg-org"
                    type="text"
                    required
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder={t.register.orgPlaceholder}
                    className="mt-1.5 w-full h-11 px-3.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20"
                  />
                </div>

                <div>
                  <label htmlFor="reg-role" className="block text-sm font-semibold text-slate-800">
                    {t.register.roleLabel}
                  </label>
                  <select
                    id="reg-role"
                    value={role}
                    onChange={(e) => setRole(e.target.value as RegisterableRole)}
                    className="mt-1.5 w-full h-11 px-3.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20"
                  >
                    {ROLE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt} — {getRoleLabel(opt)}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1.5 text-xs text-slate-500">{getRoleDescription(role)}</p>
                </div>

                <div>
                  <label htmlFor="reg-email" className="block text-sm font-semibold text-slate-800">
                    {t.register.emailLabel}
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.register.emailPlaceholder}
                    className="mt-1.5 w-full h-11 px-3.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reg-password"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    {t.register.passwordLabel}
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="reg-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={t.register.passwordPlaceholder}
                      className="w-full h-11 pl-3.5 pr-11 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-slate-800 rounded"
                      aria-label={showPassword ? t.register.hidePassword : t.register.showPassword}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 w-full h-11 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 disabled:opacity-65 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>{t.register.submitting}</span>
                    </>
                  ) : (
                    <span>{t.register.submit}</span>
                  )}
                </button>
              </form>

              <p className="mt-6 text-sm text-slate-600 text-center">
                {t.register.hasAccount}{' '}
                <Link
                  to="/login"
                  className="font-semibold text-emerald-900 hover:underline underline-offset-4"
                >
                  {t.register.loginHere}
                </Link>
              </p>
            </>
          )}
        </div>

        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} {t.common.appName}
        </p>
      </div>

      {/* Right Visual Panel */}
      <div className="hidden lg:block lg:col-span-6 relative bg-emerald-950 overflow-hidden">
        <SafeImage
          src={SIDE_IMAGE}
          alt={t.register.sideImageAlt}
          className="w-full h-full object-cover opacity-80"
          fallbackLabel={t.common.appName}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/50 to-emerald-950/20 flex flex-col justify-end p-12 text-white">
          <h2 className="font-display font-bold text-3xl tracking-tight max-w-md [text-wrap:balance]">
            {t.register.sideTitle}
          </h2>
          <p className="mt-3 text-sm text-emerald-100 max-w-md leading-relaxed">
            {t.register.sideSubtitle}
          </p>
        </div>
      </div>
    </div>
  );
}
