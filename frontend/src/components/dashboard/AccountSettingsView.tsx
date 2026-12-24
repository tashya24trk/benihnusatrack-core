import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Save,
  UserCog,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { api, ApiError } from '../../services/api';

export function AccountSettingsView() {
  const { token, user, setSession } = useAuth();
  const { t, getRoleLabel } = useLanguage();

  // Profile form state
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [organization, setOrganization] = useState(user?.organization || '');
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileSuccess, setProfileSuccess] = useState<string | null>(null);

  // Password form state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordSuccess, setPasswordSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
      setOrganization(user.organization || '');
    }
  }, [user]);

  const handleProfileSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!token || !user) return;
    setProfileError(null);
    setProfileSuccess(null);

    if (!name.trim() || !email.trim() || !organization.trim()) {
      setProfileError(t.accountSettings.errProfileRequired);
      return;
    }

    setProfileLoading(true);
    try {
      const response = await api.updateProfile(token, {
        name: name.trim(),
        email: email.trim(),
        organization: organization.trim(),
      });

      const updatedUser = response?.user ?? {
        ...user,
        name: name.trim(),
        email: email.trim(),
        organization: organization.trim(),
      };
      const updatedToken = response?.token || token;
      setSession(updatedToken, updatedUser);

      setProfileSuccess(response?.message || t.accountSettings.successProfileSave);
    } catch (err) {
      setProfileError(err instanceof ApiError ? err.message : t.accountSettings.errProfileSave);
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!token) return;
    setPasswordError(null);
    setPasswordSuccess(null);

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError(t.accountSettings.errPwRequired);
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError(t.accountSettings.errPwMin);
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError(t.accountSettings.errPwMismatch);
      return;
    }

    setPasswordLoading(true);
    try {
      const response = await api.updatePassword(token, {
        currentPassword,
        newPassword,
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPasswordSuccess(response?.message || t.accountSettings.successPwSave);
    } catch (err) {
      setPasswordError(err instanceof ApiError ? err.message : t.accountSettings.errPwSave);
    } finally {
      setPasswordLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
      {/* Form 1: Profile */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200 flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-900 flex items-center justify-center shrink-0">
            <UserCog className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              {t.accountSettings.profileTitle}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {t.accountSettings.activeRoleLabel}:{' '}
              <span className="font-mono font-semibold text-emerald-900">{user.role}</span> (
              {getRoleLabel(user.role)})
            </p>
          </div>
        </div>

        <form onSubmit={handleProfileSubmit} className="p-6 space-y-4">
          {profileError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3 text-sm text-rose-800 bg-rose-50 border border-rose-200 rounded-lg"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
              <span>{profileError}</span>
            </div>
          )}

          {profileSuccess && (
            <div
              role="status"
              className="flex items-start gap-2.5 p-3 text-sm text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg"
            >
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
              <span>{profileSuccess}</span>
            </div>
          )}

          <div>
            <label htmlFor="prof-name" className="block text-sm font-semibold text-slate-800">
              {t.accountSettings.nameLabel}
            </label>
            <input
              id="prof-name"
              type="text"
              required
              disabled={profileLoading}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 w-full h-11 px-3.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 disabled:bg-slate-50"
            />
          </div>

          <div>
            <label htmlFor="prof-email" className="block text-sm font-semibold text-slate-800">
              {t.accountSettings.emailLabel}
            </label>
            <input
              id="prof-email"
              type="email"
              required
              disabled={profileLoading}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full h-11 px-3.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 disabled:bg-slate-50"
            />
          </div>

          <div>
            <label htmlFor="prof-org" className="block text-sm font-semibold text-slate-800">
              {t.accountSettings.orgLabel}
            </label>
            <input
              id="prof-org"
              type="text"
              required
              disabled={profileLoading}
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              className="mt-1.5 w-full h-11 px-3.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 disabled:bg-slate-50"
            />
          </div>

          <div className="pt-3 border-t border-slate-200 flex justify-end">
            <button
              type="submit"
              disabled={profileLoading}
              className="h-10 px-5 inline-flex items-center gap-2 text-sm font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 disabled:opacity-65 disabled:cursor-not-allowed transition-colors"
            >
              {profileLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>{t.accountSettings.savingProfileBtn}</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" aria-hidden="true" />
                  <span>{t.accountSettings.saveProfileBtn}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </section>

      {/* Form 2: Password */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200 flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-900 flex items-center justify-center shrink-0">
            <KeyRound className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              {t.accountSettings.passwordTitle}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">{t.accountSettings.passwordSubtitle}</p>
          </div>
        </div>

        <form onSubmit={handlePasswordSubmit} className="p-6 space-y-4">
          {passwordError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3 text-sm text-rose-800 bg-rose-50 border border-rose-200 rounded-lg"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
              <span>{passwordError}</span>
            </div>
          )}

          {passwordSuccess && (
            <div
              role="status"
              className="flex items-start gap-2.5 p-3 text-sm text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg"
            >
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
              <span>{passwordSuccess}</span>
            </div>
          )}

          <div>
            <label htmlFor="pw-current" className="block text-sm font-semibold text-slate-800">
              {t.accountSettings.currentPwLabel}
            </label>
            <div className="relative mt-1.5">
              <input
                id="pw-current"
                type={showCurrent ? 'text' : 'password'}
                required
                disabled={passwordLoading}
                autoComplete="current-password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder={t.accountSettings.currentPwPlaceholder}
                className="w-full h-11 pl-3.5 pr-11 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 disabled:bg-slate-50"
              />
              <button
                type="button"
                onClick={() => setShowCurrent((prev) => !prev)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-slate-800 rounded"
                aria-label={showCurrent ? t.accountSettings.hidePw : t.accountSettings.showPw}
              >
                {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="pw-new" className="block text-sm font-semibold text-slate-800">
              {t.accountSettings.newPwLabel}
            </label>
            <div className="relative mt-1.5">
              <input
                id="pw-new"
                type={showNew ? 'text' : 'password'}
                required
                minLength={6}
                disabled={passwordLoading}
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder={t.accountSettings.newPwPlaceholder}
                className="w-full h-11 pl-3.5 pr-11 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 disabled:bg-slate-50"
              />
              <button
                type="button"
                onClick={() => setShowNew((prev) => !prev)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-slate-800 rounded"
                aria-label={showNew ? t.accountSettings.hidePw : t.accountSettings.showPw}
              >
                {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="pw-confirm" className="block text-sm font-semibold text-slate-800">
              {t.accountSettings.confirmPwLabel}
            </label>
            <div className="relative mt-1.5">
              <input
                id="pw-confirm"
                type={showConfirm ? 'text' : 'password'}
                required
                minLength={6}
                disabled={passwordLoading}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder={t.accountSettings.confirmPwPlaceholder}
                className="w-full h-11 pl-3.5 pr-11 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 disabled:bg-slate-50"
              />
              <button
                type="button"
                onClick={() => setShowConfirm((prev) => !prev)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-slate-800 rounded"
                aria-label={showConfirm ? t.accountSettings.hidePw : t.accountSettings.showPw}
              >
                {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 flex justify-end">
            <button
              type="submit"
              disabled={passwordLoading}
              className="h-10 px-5 inline-flex items-center gap-2 text-sm font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 disabled:opacity-65 disabled:cursor-not-allowed transition-colors"
            >
              {passwordLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>{t.accountSettings.updatingPwBtn}</span>
                </>
              ) : (
                <>
                  <KeyRound className="w-4 h-4" aria-hidden="true" />
                  <span>{t.accountSettings.updatePwBtn}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
