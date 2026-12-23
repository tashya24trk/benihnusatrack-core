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
import { api, ApiError } from '../../services/api';
import { getRoleLabel } from '../../utils/format';

export function AccountSettingsView() {
  const { token, user, setSession } = useAuth();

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
      setProfileError('Nama lengkap, email, dan nama organisasi/lahan wajib diisi.');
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

      setProfileSuccess(
        response?.message || 'Profil akun berhasil diperbarui dan disimpan.'
      );
    } catch (err) {
      setProfileError(
        err instanceof ApiError ? err.message : 'Gagal memperbarui profil akun.'
      );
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
      setPasswordError('Seluruh kolom password wajib diisi.');
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError('Password baru minimal 6 karakter.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('Konfirmasi password baru tidak cocok.');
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
      setPasswordSuccess(
        response?.message || 'Password akun berhasil diperbarui.'
      );
    } catch (err) {
      setPasswordError(
        err instanceof ApiError ? err.message : 'Gagal mengganti password akun.'
      );
    } finally {
      setPasswordLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
      {/* Form 1: Ubah Profil */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200 flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-900 flex items-center justify-center shrink-0">
            <UserCog className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Ubah Profil Akun</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Peran aktif: <span className="font-mono font-semibold text-emerald-900">{user.role}</span>{' '}
              ({getRoleLabel(user.role)})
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
              Nama Lengkap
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
              Email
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
              Nama Organisasi / Lahan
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
                  <span>Menyimpan profil...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" aria-hidden="true" />
                  <span>Simpan Profil</span>
                </>
              )}
            </button>
          </div>
        </form>
      </section>

      {/* Form 2: Ganti Password */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200 flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-900 flex items-center justify-center shrink-0">
            <KeyRound className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Ganti Password</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Gunakan kombinasi kata sandi yang kuat dan minimal 6 karakter.
            </p>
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
              Password Saat Ini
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
                placeholder="Masukkan password saat ini"
                className="w-full h-11 pl-3.5 pr-11 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 disabled:bg-slate-50"
              />
              <button
                type="button"
                onClick={() => setShowCurrent((prev) => !prev)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-slate-800 rounded"
                aria-label={showCurrent ? 'Sembunyikan password' : 'Tampilkan password'}
              >
                {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="pw-new" className="block text-sm font-semibold text-slate-800">
              Password Baru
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
                placeholder="Minimal 6 karakter"
                className="w-full h-11 pl-3.5 pr-11 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 disabled:bg-slate-50"
              />
              <button
                type="button"
                onClick={() => setShowNew((prev) => !prev)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-slate-800 rounded"
                aria-label={showNew ? 'Sembunyikan password' : 'Tampilkan password'}
              >
                {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="pw-confirm" className="block text-sm font-semibold text-slate-800">
              Konfirmasi Password Baru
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
                placeholder="Ulangi password baru"
                className="w-full h-11 pl-3.5 pr-11 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 disabled:bg-slate-50"
              />
              <button
                type="button"
                onClick={() => setShowConfirm((prev) => !prev)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-slate-800 rounded"
                aria-label={showConfirm ? 'Sembunyikan password' : 'Tampilkan password'}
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
                  <span>Memperbarui password...</span>
                </>
              ) : (
                <>
                  <KeyRound className="w-4 h-4" aria-hidden="true" />
                  <span>Perbarui Password</span>
                </>
              )}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
