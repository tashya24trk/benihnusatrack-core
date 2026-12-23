import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Eye, EyeOff, Loader2 } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { SafeImage } from '../components/SafeImage';
import { useAuth } from '../context/AuthContext';
import { api, ApiError } from '../services/api';

const SIDE_IMAGE = '/src/assets/images/hero_oil_palm_nursery_1798033525298.jpg';

export function LoginPage() {
  const navigate = useNavigate();
  const { isAuthenticated, setSession } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    if (!email.trim() || !password) {
      setError('Email dan kata sandi wajib diisi.');
      return;
    }

    setLoading(true);
    try {
      const response = await api.login({
        email: email.trim(),
        password,
      });
      if (!response?.token || !response?.user) {
        setError('Respons login dari server tidak lengkap.');
        return;
      }
      setSession(response.token, response.user);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Gagal masuk ke sistem. Silakan coba lagi.');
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
            to="/"
            className="inline-flex items-center gap-2.5 text-lg font-display font-bold tracking-tight text-emerald-950"
          >
            <BrandMark className="w-7 h-7 text-emerald-900" />
            <span>BenihNusa Track</span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-emerald-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Beranda</span>
          </Link>
        </div>

        <div className="w-full max-w-md mx-auto py-12">
          <h1 className="font-display font-bold text-3xl tracking-tight text-slate-900">
            Masuk ke Akun
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Gunakan email dan kata sandi organisasi yang telah disetujui oleh Admin.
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

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label htmlFor="login-email" className="block text-sm font-semibold text-slate-800">
                Alamat Email
              </label>
              <input
                id="login-email"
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
                htmlFor="login-password"
                className="block text-sm font-semibold text-slate-800"
              >
                Kata Sandi
              </label>
              <div className="relative mt-1.5">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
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
              className="w-full h-11 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 disabled:opacity-65 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Memverifikasi akun...</span>
                </>
              ) : (
                <span>Masuk ke Dashboard</span>
              )}
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-600 text-center">
            Belum memiliki akun?{' '}
            <Link
              to="/register"
              className="font-semibold text-emerald-900 hover:underline underline-offset-4"
            >
              Daftar sekarang
            </Link>
          </p>
        </div>

        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} BenihNusa Track
        </p>
      </div>

      {/* Right Visual Panel */}
      <div className="hidden lg:block lg:col-span-6 relative bg-emerald-950 overflow-hidden">
        <SafeImage
          src={SIDE_IMAGE}
          alt="Hamparan pembibitan kelapa sawit Indonesia"
          className="w-full h-full object-cover opacity-80"
          fallbackLabel="BenihNusa Track"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/50 to-emerald-950/20 flex flex-col justify-end p-12 text-white">
          <h2 className="font-display font-bold text-3xl tracking-tight max-w-md [text-wrap:balance]">
            Pencatatan sertifikasi dan distribusi bibit sawit berbasis Hyperledger Fabric.
          </h2>
          <p className="mt-3 text-sm text-emerald-100 max-w-md leading-relaxed">
            Akses dashboard sesuai peran Anda untuk mengelola batch, memverifikasi sertifikat,
            mentransfer kepemilikan, atau mencatat koordinat penanaman.
          </p>
        </div>
      </div>
    </div>
  );
}
