import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  MapPin,
  Package,
  RefreshCw,
  Search,
  Sprout,
  UserCheck,
} from 'lucide-react';
import { PublicHeader } from '../components/PublicHeader';
import { PublicFooter } from '../components/PublicFooter';
import { BatchStatusBadge } from '../components/StatusBadge';
import { InteractiveMap, type MapMarkerItem } from '../components/InteractiveMap';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { api, ApiError } from '../services/api';
import type { PassportDetailResponse, SeedUnit } from '../types';

export function PassportPage() {
  const { batchId = '' } = useParams<{ batchId: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { t, fmt, formatDate, formatDateTime, formatNumber, getRoleLabel } = useLanguage();

  const [lookupId, setLookupId] = useState(batchId);
  const [result, setResult] = useState<PassportDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const backTarget = isAuthenticated ? '/dashboard' : '/';
  const backLabel = isAuthenticated ? t.passport.backToDashboard : t.passport.backToHome;

  useEffect(() => {
    setLookupId(batchId);
  }, [batchId]);

  const fetchPassport = useCallback(
    async (id: string) => {
      if (!id.trim()) {
        setError(t.passport.errInvalidId);
        setLoading(false);
        return;
      }
      setLoading(true);
      setError(null);
      try {
        const response = await api.getPassportById(id);
        setResult(response);
      } catch (err) {
        setResult(null);
        if (err instanceof ApiError) {
          setError(err.message);
        } else {
          setError(t.passport.errFetch);
        }
      } finally {
        setLoading(false);
      }
    },
    [t.passport.errFetch, t.passport.errInvalidId]
  );

  useEffect(() => {
    void fetchPassport(batchId);
  }, [batchId, fetchPassport]);

  const handleLookupSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = lookupId.trim();
    if (!cleaned) return;
    navigate(`/passport/${encodeURIComponent(cleaned)}`);
  };

  const shareUrl = result?.publicUrl || (typeof window !== 'undefined' ? window.location.href : '');

  const handleCopyLink = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const handleDownloadQr = () => {
    if (!result?.qrCode || !batchId) return;
    const link = document.createElement('a');
    link.href = result.qrCode;
    link.download = `qr-${batchId}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const passport = result?.data;
  const seeds: SeedUnit[] = useMemo(() => passport?.seeds ?? [], [passport]);

  // Detect if URL param matches a specific serialized seedling (e.g. BATCH-2026-002-1)
  const highlightedSeed = useMemo<SeedUnit | null>(() => {
    if (!result) return null;
    if (result.highlightedSeed) return result.highlightedSeed;
    if (result.seed) return result.seed;
    const target = batchId.trim().toLowerCase();
    if (!target || !passport) return null;
    if (passport.batchId.toLowerCase() === target) return null;
    return seeds.find((s) => s.seedId.toLowerCase() === target) ?? null;
  }, [result, batchId, passport, seeds]);

  const qtyRatio =
    passport && passport.initialQuantity > 0
      ? Math.min(
          100,
          Math.max(0, Math.round((passport.currentQuantity / passport.initialQuantity) * 100))
        )
      : 0;

  // Map markers: prioritize highlighted seed GPS if viewing a specific seed
  const batchMapMarkers = useMemo<MapMarkerItem[]>(() => {
    if (!passport) return [];
    const items: MapMarkerItem[] = [];
    const seedWithGps = seeds.filter((s) => s.geoTaggedLocation);
    if (seedWithGps.length > 0) {
      for (const s of seedWithGps) {
        items.push({
          id: s.seedId,
          latitude: Number(s.geoTaggedLocation!.latitude),
          longitude: Number(s.geoTaggedLocation!.longitude),
          title: s.seedId,
          subtitle: passport.seedVariety,
          landId: s.geoTaggedLocation!.landId,
          href: `/passport/${encodeURIComponent(s.seedId)}`,
        });
      }
    } else if (passport.geoTaggedLocation) {
      items.push({
        id: passport.batchId,
        latitude: Number(passport.geoTaggedLocation.latitude),
        longitude: Number(passport.geoTaggedLocation.longitude),
        title: passport.batchId,
        subtitle: passport.seedVariety,
        landId: passport.geoTaggedLocation.landId,
      });
    }
    return items;
  }, [passport, seeds]);

  const activeSeedGeo = highlightedSeed?.geoTaggedLocation || null;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <PublicHeader />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Top Utility Row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <Link
            to={backTarget}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-emerald-900 transition-colors w-fit whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{backLabel}</span>
          </Link>

          <form onSubmit={handleLookupSubmit} className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-72">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={lookupId}
                onChange={(e) => setLookupId(e.target.value)}
                placeholder={t.passport.searchPlaceholder}
                aria-label={t.passport.searchAria}
                className="w-full h-10 pl-9 pr-3 text-sm font-mono bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20"
              />
            </div>
            <button
              type="submit"
              className="h-10 px-4 text-sm font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0"
            >
              {t.passport.searchBtn}
            </button>
          </form>
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6 animate-pulse">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-200">
              <div className="space-y-3">
                <div className="h-4 w-32 bg-slate-200 rounded" />
                <div className="h-8 w-64 bg-slate-200 rounded" />
              </div>
              <div className="h-7 w-28 bg-slate-200 rounded-md" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-4 flex flex-col items-center space-y-4">
                <div className="w-56 h-56 bg-slate-200 rounded-xl" />
                <div className="h-9 w-48 bg-slate-200 rounded-lg" />
              </div>
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                  <div key={item} className="space-y-2">
                    <div className="h-3.5 w-28 bg-slate-200 rounded" />
                    <div className="h-5 w-44 bg-slate-200 rounded" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="bg-white border border-rose-200 rounded-xl p-8 text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-rose-50 text-rose-700 mb-4">
              <AlertCircle className="w-6 h-6" aria-hidden="true" />
            </div>
            <h1 className="text-xl font-bold text-slate-900">{t.passport.errTitle}</h1>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {t.passport.codePrefix}{' '}
              <span className="font-mono font-semibold text-slate-900">{batchId}</span>: {error}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => void fetchPassport(batchId)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 transition-colors"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                <span>{t.common.retry}</span>
              </button>
              <Link
                to={backTarget}
                className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
              >
                {backLabel}
              </Link>
            </div>
          </div>
        )}

        {/* Loaded Passport Content */}
        {!loading && !error && passport && (
          <div className="space-y-8">
            {/* Highlighted Individual Seed Card */}
            {highlightedSeed && (
              <section className="bg-emerald-50 border border-emerald-300 rounded-xl p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-emerald-900 text-white flex items-center justify-center shrink-0">
                      <Sprout className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-emerald-900">
                        {t.passport.highlightedBadge}
                      </p>
                      <h2 className="mt-0.5 font-mono text-2xl font-bold text-slate-900 break-all">
                        {highlightedSeed.seedId}
                      </h2>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {t.passport.partOfBatch}{' '}
                        <Link
                          to={`/passport/${encodeURIComponent(passport.batchId)}`}
                          className="font-mono font-semibold text-emerald-900 hover:underline"
                        >
                          {passport.batchId}
                        </Link>{' '}
                        · {passport.seedVariety}
                      </p>
                    </div>
                  </div>
                  <BatchStatusBadge status={highlightedSeed.status} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-emerald-200 text-sm">
                  <div>
                    <p className="text-xs text-slate-600">{t.passport.seedCertLabel}</p>
                    <p className="mt-1 font-mono font-semibold text-slate-900 break-all">
                      {highlightedSeed.certificationNumber || t.passport.notIssuedYet}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600">{t.passport.currentOwnerLabel}</p>
                    <p className="mt-1 font-semibold text-slate-900">
                      {highlightedSeed.currentOwner || passport.currentOwner || '-'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600">{t.passport.gpsLabel}</p>
                    {activeSeedGeo ? (
                      <p className="mt-1 font-mono font-semibold text-emerald-900 tabular-nums">
                        {activeSeedGeo.landId} · {activeSeedGeo.latitude},{' '}
                        {activeSeedGeo.longitude}
                      </p>
                    ) : (
                      <p className="mt-1 text-slate-500">{t.passport.notPlantedYet}</p>
                    )}
                  </div>
                </div>

                {activeSeedGeo && (
                  <div className="pt-2">
                    <InteractiveMap
                      heightClass="h-56"
                      markers={[
                        {
                          id: highlightedSeed.seedId,
                          latitude: Number(activeSeedGeo.latitude),
                          longitude: Number(activeSeedGeo.longitude),
                          title: highlightedSeed.seedId,
                          subtitle: passport.seedVariety,
                          landId: activeSeedGeo.landId,
                        },
                      ]}
                    />
                  </div>
                )}
              </section>
            )}

            {/* Batch Identity Card */}
            <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="bg-emerald-900 text-white px-6 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-emerald-200 tracking-wide">
                    {t.passport.cardEyebrow}
                  </p>
                  <h1 className="mt-1 font-mono font-bold text-2xl sm:text-3xl tracking-tight tabular-nums break-all">
                    {passport.batchId}
                  </h1>
                  <p className="mt-1 text-sm text-emerald-100">{passport.seedVariety}</p>
                </div>
                <div className="shrink-0">
                  <BatchStatusBadge status={passport.currentStatus} />
                </div>
              </div>

              <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                {/* QR Code Panel */}
                <div className="lg:col-span-4 flex flex-col items-center lg:items-start lg:border-r lg:border-slate-200 lg:pr-8">
                  <div className="p-4 bg-white border border-slate-200 rounded-xl">
                    {result.qrCode ? (
                      <img
                        src={result.qrCode}
                        alt={fmt(t.passport.qrAlt, { id: batchId })}
                        className="w-52 h-52 object-contain"
                      />
                    ) : (
                      <div className="w-52 h-52 flex items-center justify-center bg-slate-50 text-slate-400 text-xs text-center p-4 rounded-lg">
                        {t.passport.qrUnavailable}
                      </div>
                    )}
                  </div>

                  <p className="mt-3 text-xs text-slate-500 text-center lg:text-left">
                    {t.passport.qrHint}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2 w-full justify-center lg:justify-start">
                    {result.qrCode && (
                      <button
                        type="button"
                        onClick={handleDownloadQr}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.passport.downloadQr}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => void handleCopyLink()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-800" aria-hidden="true" />
                          <span className="text-emerald-900">{t.passport.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.passport.copyLink}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Metadata Grid */}
                <div className="lg:col-span-8 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                    <div>
                      <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                        <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.passport.batchCertLabel}</span>
                      </dt>
                      <dd className="mt-1.5 font-mono text-sm font-semibold text-slate-900 break-words tabular-nums">
                        {passport.certificationNumber || t.passport.issuedPerSeed}
                      </dd>
                    </div>

                    <div>
                      <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.passport.nurseryDateLabel}</span>
                      </dt>
                      <dd className="mt-1.5 text-sm font-semibold text-slate-900 tabular-nums">
                        {formatDate(passport.nurseryDate)}
                      </dd>
                    </div>

                    <div>
                      <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                        <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.passport.ownerBatchLabel}</span>
                      </dt>
                      <dd className="mt-1.5 text-sm font-semibold text-slate-900 break-words">
                        {passport.currentOwner || '-'}
                      </dd>
                    </div>

                    <div>
                      <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                        <Package className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.passport.quantityLabel}</span>
                      </dt>
                      <dd className="mt-1.5 text-sm font-semibold text-slate-900 tabular-nums">
                        {formatNumber(passport.currentQuantity)}
                        <span className="text-slate-500 font-normal">
                          {' '}
                          / {formatNumber(passport.initialQuantity)} {t.passport.initialSeedlings}
                        </span>
                      </dd>
                      <div className="mt-2 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-800 rounded-full transition-all"
                          style={{ width: `${qtyRatio}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-slate-200">
                    <dt className="text-xs font-medium text-slate-500">
                      {t.passport.qualityNotesLabel}
                    </dt>
                    <dd className="mt-1.5 text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                      {passport.qualityNotes || t.passport.noQualityNotes}
                    </dd>
                  </div>

                  {/* Interactive Map of Batch Planted Coordinates */}
                  {batchMapMarkers.length > 0 && !highlightedSeed && (
                    <div className="pt-5 border-t border-slate-200 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-900">
                          <MapPin className="w-4 h-4" aria-hidden="true" />
                          <span>
                            {fmt(t.passport.mapTitle, { count: batchMapMarkers.length })}
                          </span>
                        </p>
                      </div>
                      <InteractiveMap heightClass="h-64" markers={batchMapMarkers} />
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Serialized Individual Seedlings Table */}
            {seeds.length > 0 && (
              <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-6 py-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                      {t.passport.seedsSectionTitle}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      {t.passport.seedsSectionSubtitle}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">
                    {fmt(t.passport.seedsUnitCount, { count: seeds.length })}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                        <th className="py-3 px-5">{t.passport.colSeedId}</th>
                        <th className="py-3 px-4">{t.passport.colStatus}</th>
                        <th className="py-3 px-4">{t.passport.colCertNo}</th>
                        <th className="py-3 px-4">{t.passport.colOwner}</th>
                        <th className="py-3 px-4">{t.passport.colGps}</th>
                        <th className="py-3 px-5 text-right">{t.passport.colDetail}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {seeds.map((seed) => {
                        const isHighlighted =
                          highlightedSeed?.seedId.toLowerCase() === seed.seedId.toLowerCase();
                        const geo = seed.geoTaggedLocation;
                        const osmUrl = geo
                          ? `https://www.openstreetmap.org/?mlat=${encodeURIComponent(
                              String(geo.latitude)
                            )}&mlon=${encodeURIComponent(
                              String(geo.longitude)
                            )}#map=16/${encodeURIComponent(
                              String(geo.latitude)
                            )}/${encodeURIComponent(String(geo.longitude))}`
                          : null;

                        return (
                          <tr
                            key={seed.seedId}
                            className={
                              isHighlighted
                                ? 'bg-emerald-50 ring-1 ring-inset ring-emerald-300'
                                : 'hover:bg-slate-50/80 transition-colors'
                            }
                          >
                            <td className="py-3.5 px-5 font-mono text-xs font-bold text-slate-900 whitespace-nowrap">
                              <Link
                                to={`/passport/${encodeURIComponent(seed.seedId)}`}
                                className="text-emerald-900 hover:underline"
                              >
                                {seed.seedId}
                              </Link>
                              {isHighlighted && (
                                <span className="ml-2 text-[10px] font-sans font-semibold text-emerald-900 bg-emerald-200/70 px-1.5 py-0.5 rounded">
                                  {t.passport.selectedBadge}
                                </span>
                              )}
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <BatchStatusBadge status={seed.status} />
                            </td>
                            <td className="py-3.5 px-4 font-mono text-xs text-slate-700 whitespace-nowrap">
                              {seed.certificationNumber || '-'}
                            </td>
                            <td className="py-3.5 px-4 text-xs text-slate-700 whitespace-nowrap">
                              {seed.currentOwner || passport.currentOwner || '-'}
                            </td>
                            <td className="py-3.5 px-4 text-xs whitespace-nowrap tabular-nums">
                              {geo ? (
                                <a
                                  href={osmUrl || '#'}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-mono text-emerald-900 hover:underline"
                                >
                                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  <span>
                                    {geo.landId} ({geo.latitude}, {geo.longitude})
                                  </span>
                                </a>
                              ) : (
                                <span className="text-slate-400">-</span>
                              )}
                            </td>
                            <td className="py-3.5 px-5 text-right whitespace-nowrap">
                              <Link
                                to={`/passport/${encodeURIComponent(seed.seedId)}`}
                                className="h-7 px-2.5 inline-flex items-center gap-1 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50"
                              >
                                <span>{t.passport.openSeed}</span>
                                <ExternalLink className="w-3 h-3 opacity-60" aria-hidden="true" />
                              </Link>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Vertical History Timeline */}
            <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 pb-6 border-b border-slate-200">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                    {t.passport.historyTitle}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">{t.passport.historySubtitle}</p>
                </div>
                <span className="text-xs font-mono text-slate-500 tabular-nums">
                  {fmt(t.passport.historyEntries, { count: passport.history?.length ?? 0 })}
                </span>
              </div>

              {!passport.history || passport.history.length === 0 ? (
                <p className="py-10 text-center text-sm text-slate-500">
                  {t.passport.historyEmpty}
                </p>
              ) : (
                <ol className="mt-6 relative">
                  {passport.history.map((entry, index) => {
                    const isLast = index === passport.history.length - 1;
                    return (
                      <li
                        key={`${entry.timestamp}-${entry.action}-${index}`}
                        className="relative flex gap-5"
                      >
                        <div className="flex flex-col items-center shrink-0">
                          <div className="w-3 h-3 rounded-full bg-emerald-800 ring-4 ring-emerald-50 mt-1.5" />
                          {!isLast && <div className="w-px flex-1 bg-slate-200 my-1" />}
                        </div>

                        <div className={`flex-1 ${isLast ? 'pb-1' : 'pb-8'}`}>
                          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                            <h3 className="text-sm sm:text-base font-bold text-slate-900">
                              {entry.action}
                            </h3>
                            <time className="text-xs font-mono text-slate-500 tabular-nums whitespace-nowrap">
                              {formatDateTime(entry.timestamp)}
                            </time>
                          </div>

                          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                            <span>
                              {t.passport.actorLabel}:{' '}
                              <span className="font-semibold text-slate-800">{entry.actorId}</span>
                            </span>
                            <span aria-hidden="true" className="text-slate-300">
                              ·
                            </span>
                            <span>
                              {t.passport.roleLabel}:{' '}
                              <span className="font-mono font-medium text-emerald-900">
                                {getRoleLabel(entry.actorRole)}
                              </span>
                            </span>
                            {typeof entry.quantity === 'number' && (
                              <>
                                <span aria-hidden="true" className="text-slate-300">
                                  ·
                                </span>
                                <span className="tabular-nums">
                                  {t.passport.quantityInline}:{' '}
                                  <span className="font-semibold text-slate-800">
                                    {formatNumber(entry.quantity)} {t.common.seedlings}
                                  </span>
                                </span>
                              </>
                            )}
                            {entry.location && (
                              <>
                                <span aria-hidden="true" className="text-slate-300">
                                  ·
                                </span>
                                <span>
                                  {t.passport.locationLabel}:{' '}
                                  <span className="font-medium text-slate-800">
                                    {entry.location}
                                  </span>
                                </span>
                              </>
                            )}
                          </div>

                          {entry.seedIds && entry.seedIds.length > 0 && (
                            <p className="mt-2 text-xs text-slate-600 font-mono">
                              {t.passport.seedUnitsLabel}: {entry.seedIds.join(', ')}
                            </p>
                          )}

                          {entry.notes && (
                            <p className="mt-2.5 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 leading-relaxed">
                              {entry.notes}
                            </p>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              )}
            </section>
          </div>
        )}
      </main>

      <PublicFooter />
    </div>
  );
}
