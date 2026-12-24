import { useState, type FormEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, CheckCircle2, Eye, EyeOff, Loader2 } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { SafeImage } from '../components/SafeImage';
import { useAuth } from '../context/AuthContext';
import { api, ApiError } from '../services/api';
import type { RegisterableRole } from '../types';
import { ROLE_DESCRIPTIONS, ROLE_LABELS } from '../utils/format';

const SIDE_IMAGE = '/src/assets/images/stage_seedling_inspection_1798033528340.jpg';
const ROLE_OPTIONS: RegisterableRole[] = ['PRODUSEN', 'REGULATOR', 'DISTRIBUTOR', 'FARMER'];

export function RegisterPage() {
  const { isAuthenticated } = useAuth();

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
      setError('Mohon lengkapi seluruh kolom pendaftaran.');
      return;
    }

    if (password.length < 6) {
      setError('Kata sandi minimal 6 karakter.');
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
      setSubmittedMessage(
        response?.message ||
          'Pendaftaran berhasil dikirim. Akun Anda saat ini berstatus menunggu persetujuan Admin sebelum dapat digunakan untuk masuk.'
      );
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Gagal mengirim pendaftaran. Silakan coba kembali.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-white">
      {/* Left Form Panel */}
      <div className="lg:col-span-6 flex flex-col justify-between px-6 sm:px-10 lg:px-16 py-8">
        <div className="flex items-center justify-between">
          <Link
            to={localStorage.getItem("token") ? "/dashboard" : "/"}
            className="inline-flex items-center gap-2.5 text-lg font-display font-bold tracking-tight text-emerald-950"
          >
            <BrandMark className="w-7 h-7 text-emerald-900" />
            <span>BenihNusa Track</span>
          </Link>
          <Link
            to={localStorage.getItem("token") ? "/dashboard" : "/"}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-emerald-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Beranda</span>
          </Link>
        </div>

        <div className="w-full max-w-md mx-auto py-10">
          {submittedMessage ? (
            <div className="border border-emerald-200 bg-emerald-50/70 rounded-xl p-6 sm:p-8 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-900 text-white mb-4">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <h1 className="font-display font-bold text-2xl text-slate-900">
                Pendaftaran Berhasil Dikirim
              </h1>
              <p className="mt-3 text-sm text-slate-700 leading-relaxed">{submittedMessage}</p>
              <div className="mt-5 p-3.5 bg-white border border-emerald-200 rounded-lg text-left text-xs text-slate-600 space-y-1">
                <p>
                  Nama: <span className="font-semibold text-slate-900">{name}</span>
                </p>
                <p>
                  Email: <span className="font-mono text-slate-900">{email}</span>
                </p>
                <p>
                  Peran: <span className="font-mono font-semibold text-emerald-900">{role}</span>
                </p>
                <p>
                  Organisasi: <span className="font-semibold text-slate-900">{organization}</span>
                </p>
              </div>
              <p className="mt-4 text-xs text-slate-600">
                Setelah Admin menyetujui akun Anda, silakan masuk melalui halaman login.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
                <Link
                  to="/login"
                  className="flex-1 h-10 inline-flex items-center justify-center text-sm font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 transition-colors"
                >
                  Ke Halaman Login
                </Link>
                <Link
                  to={localStorage.getItem("token") ? "/dashboard" : "/"}
                  className="flex-1 h-10 inline-flex items-center justify-center text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  {localStorage.getItem("token") ? "Kembali ke Dashboard" : "Kembali ke Beranda"}
                </Link>
              </div>
            </div>
          ) : (
            <>
              <h1 className="font-display font-bold text-3xl tracking-tight text-slate-900">
                Daftar Akun Organisasi
              </h1>
              <p className="mt-2 text-sm text-slate-600">
                Pilih peran rantai pasok Anda. Setiap akun baru akan diverifikasi oleh Admin sistem.
              </p>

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
                    Nama Lengkap
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="mt-1.5 w-full h-11 px-3.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20"
                  />
                </div>

                <div>
                  <label htmlFor="reg-org" className="block text-sm font-semibold text-slate-800">
                    Nama Organisasi / Kebun
                  </label>
                  <input
                    id="reg-org"
                    type="text"
                    required
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Contoh: PT Sawit Unggul Riau"
                    className="mt-1.5 w-full h-11 px-3.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20"
                  />
                </div>

                <div>
                  <label htmlFor="reg-role" className="block text-sm font-semibold text-slate-800">
                    Peran dalam Rantai Pasok
                  </label>
                  <select
                    id="reg-role"
                    value={role}
                    onChange={(e) => setRole(e.target.value as RegisterableRole)}
                    className="mt-1.5 w-full h-11 px-3.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20"
                  >
                    {ROLE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt} — {ROLE_LABELS[opt]}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1.5 text-xs text-slate-500">{ROLE_DESCRIPTIONS[role]}</p>
                </div>

                <div>
                  <label htmlFor="reg-email" className="block text-sm font-semibold text-slate-800">
                    Alamat Email
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@organisasi.id"
                    className="mt-1.5 w-full h-11 px-3.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reg-password"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Kata Sandi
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
                      placeholder="Minimal 6 karakter"
                      className="w-full h-11 pl-3.5 pr-11 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-slate-800 rounded"
                      aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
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
                      <span>Mengirim pendaftaran...</span>
                    </>
                  ) : (
                    <span>Daftar Akun</span>
                  )}
                </button>
              </form>

              <p className="mt-6 text-sm text-slate-600 text-center">
                Sudah punya akun yang disetujui?{' '}
                <Link
                  to="/login"
                  className="font-semibold text-emerald-900 hover:underline underline-offset-4"
                >
                  Masuk di sini
                </Link>
              </p>
            </>
          )}
        </div>

        <p className="text-xs text-slate-400">© {new Date().getFullYear()} BenihNusa Track</p>
      </div>

      {/* Right Visual Panel */}
      <div className="hidden lg:block lg:col-span-6 relative bg-emerald-950 overflow-hidden">
        <SafeImage
          src={SIDE_IMAGE}
          alt="Pemeriksaan kualitas bibit kelapa sawit muda oleh agronom"
          className="w-full h-full object-cover opacity-80"
          fallbackLabel="Sertifikasi Bibit"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/50 to-emerald-950/20 flex flex-col justify-end p-12 text-white">
          <h2 className="font-display font-bold text-3xl tracking-tight max-w-md [text-wrap:balance]">
            Terverifikasi oleh Admin sebelum masuk ke jaringan blockchain.
          </h2>
          <p className="mt-3 text-sm text-emerald-100 max-w-md leading-relaxed">
            Setiap identitas organisasi diperiksa untuk menjaga integritas data sertifikasi,
            distribusi, dan pelaporan lokasi tanam.
          </p>
        </div>
      </div>
    </div>
  );
}
