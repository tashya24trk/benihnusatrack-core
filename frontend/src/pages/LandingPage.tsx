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

const HERO_IMAGE = '/src/assets/images/hero_oil_palm_nursery_1798033525298.jpg';
const INSPECTION_IMAGE = '/src/assets/images/stage_seedling_inspection_1798033528340.jpg';
const PLANTATION_IMAGE = '/src/assets/images/stage_plantation_aerial_1798033527269.jpg';

const LIFECYCLE_STEPS = [
  {
    number: '01',
    title: 'Registrasi Pembibitan',
    status: 'REGISTERED',
    description:
      'Produsen mendaftarkan batch bibit unggul lengkap dengan varietas, tanggal pembibitan, nomor sertifikat awal, jumlah bibit, dan catatan mutu.',
    Icon: Sprout,
  },
  {
    number: '02',
    title: 'Verifikasi Sertifikat',
    status: 'CERTIFIED',
    description:
      'Regulator memeriksa kesesuaian dokumen dan mutu lapangan lalu mengesahkan sertifikasi batch langsung ke jaringan Hyperledger Fabric.',
    Icon: ShieldCheck,
  },
  {
    number: '03',
    title: 'Distribusi Berantai',
    status: 'DISTRIBUTED',
    description:
      'Produsen dan distributor mencatat setiap perpindahan kepemilikan beserta kuantitas bibit sehingga rantai pasok tetap utuh dan dapat diaudit.',
    Icon: Truck,
  },
  {
    number: '04',
    title: 'Penanaman Geo-Tagged',
    status: 'PLANTED',
    description:
      'Petani menutup siklus penelusuran dengan mencatat ID lahan dan koordinat GPS otomatis langsung di lokasi penanaman aktual.',
    Icon: MapPin,
  },
];

const ROLES = [
  {
    role: 'PRODUSEN',
    title: 'Produsen Benih',
    summary:
      'Membuat batch bibit baru dari pembibitan resmi dan mengalihkan kepemilikan ke distributor atau pekebun setelah tersertifikasi.',
  },
  {
    role: 'REGULATOR',
    title: 'Regulator',
    summary:
      'Memeriksa batch berstatus REGISTERED, menambahkan catatan audit lapangan, dan memvalidasi status menjadi CERTIFIED.',
  },
  {
    role: 'DISTRIBUTOR',
    title: 'Distributor',
    summary:
      'Mengelola perpindahan kepemilikan dan volume pengiriman untuk batch berstatus CERTIFIED maupun DISTRIBUTED.',
  },
  {
    role: 'FARMER',
    title: 'Petani / Pekebun',
    summary:
      'Mencatat realisasi tanam pada blok lahan dengan koordinat GPS perangkat untuk melengkapi paspor digital bibit.',
  },
];

export function LandingPage() {
  const navigate = useNavigate();
  const [batchId, setBatchId] = useState('BATCH-2026-001');
  const [searchError, setSearchError] = useState('');

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = batchId.trim();
    if (!cleaned) {
      setSearchError('Masukkan ID batch bibit terlebih dahulu.');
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
                  Hyperledger Fabric Traceability
                </p>
                <h1 className="mt-3 font-display font-bold text-slate-900 tracking-tight text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] [text-wrap:balance]">
                  Sertifikasi dan jejak bibit kelapa sawit yang dapat diverifikasi.
                </h1>
                <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  BenihNusa Track merekam seluruh perjalanan bibit dari pembibitan, verifikasi
                  regulator, distribusi, hingga koordinat lahan tanam dalam satu paspor digital
                  yang terbuka untuk publik.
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
                    Cek Paspor Digital Bibit
                  </label>
                  <p className="mt-1 text-xs text-slate-600">
                    Masukkan kode batch tanpa perlu login untuk memverifikasi keaslian dan riwayat.
                  </p>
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
                        placeholder="Contoh: BATCH-2026-001"
                        className="w-full h-11 pl-10 pr-3.5 text-sm font-mono bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20"
                      />
                    </div>
                    <button
                      type="submit"
                      className="h-11 px-5 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2"
                    >
                      <QrCode className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Lihat Paspor</span>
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
                    <span>Masuk ke Dashboard</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <Link
                    to="/register"
                    className="font-medium text-slate-700 hover:text-emerald-900 underline underline-offset-4 transition-colors whitespace-nowrap"
                  >
                    Ajukan Pendaftaran Akun Baru
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 flex">
                <div className="relative w-full min-h-[300px] lg:min-h-[480px] rounded-xl overflow-hidden border border-slate-200 bg-emerald-950">
                  <SafeImage
                    src={HERO_IMAGE}
                    alt="Pembibitan bibit kelapa sawit tersertifikasi di pagi hari"
                    className="w-full h-full object-cover"
                    fallbackLabel="Pembibitan Kelapa Sawit"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-6 sm:p-7">
                    <p className="text-xs font-mono text-emerald-200 tracking-wide">
                      Registrasi · Sertifikasi · Distribusi · Penanaman
                    </p>
                    <p className="mt-1.5 text-sm sm:text-base font-medium text-white max-w-md">
                      Setiap batch bibit memiliki kode QR paspor digital yang terhubung langsung ke
                      catatan ledger Hyperledger Fabric.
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
                Empat tahap tercatat sejak benih disemai hingga ditanam di lahan.
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Setiap perubahan status disimpan secara kronologis bersama identitas aktor, peran,
                jumlah bibit, lokasi, serta catatan verifikasi.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {LIFECYCLE_STEPS.map(({ number, title, status, description, Icon }) => (
                <div
                  key={number}
                  className="pt-6 border-t border-slate-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-emerald-900 tabular-nums">
                        {number}
                      </span>
                      <span className="font-mono tracking-wide">{status}</span>
                    </div>
                    <div className="mt-5 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-emerald-900/5 text-emerald-900">
                      <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900 tracking-tight">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Asymmetric Visual Narrative */}
            <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 bg-white flex flex-col">
                <div className="aspect-[4/3] w-full overflow-hidden bg-emerald-950">
                  <SafeImage
                    src={INSPECTION_IMAGE}
                    alt="Agronom memeriksa kualitas pelepah bibit kelapa sawit muda di pembibitan"
                    className="w-full h-full object-cover"
                    fallbackLabel="Inspeksi Mutu Bibit"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                      Audit mutu transparan sebelum distribusi
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      Regulator memverifikasi nomor sertifikat dan catatan teknis sebelum bibit
                      diizinkan berpindah tangan ke distributor atau kebun plasma.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 rounded-xl overflow-hidden border border-slate-200 bg-white flex flex-col">
                <div className="aspect-[16/9] lg:aspect-auto lg:flex-1 min-h-[260px] w-full overflow-hidden bg-emerald-950">
                  <SafeImage
                    src={PLANTATION_IMAGE}
                    alt="Tampak udara blok perkebunan kelapa sawit tertata rapi"
                    className="w-full h-full object-cover"
                    fallbackLabel="Blok Perkebunan Sawit"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                    Terhubung ke koordinat lahan penanaman aktual
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Saat penanaman berlangsung, petani merekam ID blok lahan serta titik lintang
                    dan bujur GPS agar asal-usul setiap hamparan kebun dapat dibuktikan kapan saja.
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
                  Hak akses terpisah untuk setiap pelaku rantai pasok.
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  Setiap akun baru diverifikasi oleh Admin sistem sebelum dapat mengirim transaksi
                  pencatatan ke jaringan blockchain.
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
                {ROLES.map((item) => (
                  <div
                    key={item.role}
                    className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                  >
                    <div className="sm:col-span-4">
                      <p className="text-base font-bold text-slate-900">{item.title}</p>
                      <p className="mt-0.5 text-xs font-mono text-emerald-800">{item.role}</p>
                    </div>
                    <p className="sm:col-span-8 text-sm text-slate-600 leading-relaxed">
                      {item.summary}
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
                Kelola sertifikasi dan distribusi bibit dalam satu dashboard.
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-emerald-100 leading-relaxed">
                Masuk dengan akun terdaftar atau ajukan registrasi organisasi Anda untuk mulai
                mencatat transaksi batch bibit.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/login"
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-emerald-950 bg-white rounded-lg hover:bg-emerald-50 transition-colors whitespace-nowrap shrink-0"
              >
                Masuk
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white border border-emerald-400/60 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0"
              >
                Daftar Akun
              </Link>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
