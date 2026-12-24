import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckSquare,
  Crosshair,
  Loader2,
  MapPin,
  Sprout,
  Square,
} from 'lucide-react';
import { BatchStatusBadge } from '../StatusBadge';
import { useLanguage } from '../../context/LanguageContext';
import { api, ApiError } from '../../services/api';
import type { Passport, User } from '../../types';
import { formatReceiverIdentity, isOwnedByUser } from '../../utils/ownership';

interface PlantingFormViewProps {
  token: string;
  user: User;
  passports: Passport[];
  onSuccess: (message: string) => void;
}

export function PlantingFormView({ token, user, passports, onSuccess }: PlantingFormViewProps) {
  const { t, fmt } = useLanguage();

  const eligibleBatches = useMemo(() => {
    return passports.filter((batch) => {
      const seeds = batch.seeds ?? [];
      if (seeds.length > 0) {
        return seeds.some((s) => {
          const st = s.status?.toUpperCase();
          return (
            (st === 'DISTRIBUTED' || st === 'CERTIFIED') &&
            isOwnedByUser(s.currentOwner, user)
          );
        });
      }
      return (
        (batch.currentStatus === 'DISTRIBUTED' || batch.currentStatus === 'CERTIFIED') &&
        isOwnedByUser(batch.currentOwner, user)
      );
    });
  }, [passports, user]);

  const [selectedBatchId, setSelectedBatchId] = useState('');
  const [selectedSeedIds, setSelectedSeedIds] = useState<string[]>([]);
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [landId, setLandId] = useState('');
  const [locating, setLocating] = useState(false);
  const [gpsMessage, setGpsMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (eligibleBatches.length === 0) {
      setSelectedBatchId('');
      setSelectedSeedIds([]);
      return;
    }
    const stillValid = eligibleBatches.some((b) => b.batchId === selectedBatchId);
    if (!stillValid) {
      setSelectedBatchId(eligibleBatches[0].batchId);
      setSelectedSeedIds([]);
    }
  }, [eligibleBatches, selectedBatchId]);

  const selectedBatch = eligibleBatches.find((b) => b.batchId === selectedBatchId);

  const eligibleSeeds = useMemo(() => {
    if (!selectedBatch) return [];
    return (selectedBatch.seeds ?? []).filter((s) => {
      const st = s.status?.toUpperCase();
      return (
        (st === 'DISTRIBUTED' || st === 'CERTIFIED') &&
        isOwnedByUser(s.currentOwner, user)
      );
    });
  }, [selectedBatch, user]);

  const allSeedsSelected =
    eligibleSeeds.length > 0 && eligibleSeeds.every((s) => selectedSeedIds.includes(s.seedId));

  const toggleSeed = (seedId: string) => {
    setSelectedSeedIds((prev) =>
      prev.includes(seedId) ? prev.filter((id) => id !== seedId) : [...prev, seedId]
    );
  };

  const toggleAllSeeds = () => {
    setSelectedSeedIds(allSeedsSelected ? [] : eligibleSeeds.map((s) => s.seedId));
  };

  const handleGetGps = () => {
    setError(null);
    setGpsMessage(null);
    if (!navigator.geolocation) {
      setError(t.plantingForm.errNoGeo);
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude.toFixed(6));
        setLongitude(position.coords.longitude.toFixed(6));
        setGpsMessage(
          fmt(t.plantingForm.gpsCaptured, { accuracy: Math.round(position.coords.accuracy) })
        );
        setLocating(false);
      },
      (geoError) => {
        setLocating(false);
        if (geoError.code === geoError.PERMISSION_DENIED) {
          setError(t.plantingForm.errGeoDenied);
        } else if (geoError.code === geoError.POSITION_UNAVAILABLE) {
          setError(t.plantingForm.errGeoUnavailable);
        } else if (geoError.code === geoError.TIMEOUT) {
          setError(t.plantingForm.errGeoTimeout);
        } else {
          setError(t.plantingForm.errGeoGeneric);
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 0,
      }
    );
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    if (!selectedBatchId) {
      setError(t.plantingForm.errBatchRequired);
      return;
    }
    if (selectedSeedIds.length === 0) {
      setError(t.plantingForm.errSeedsRequired);
      return;
    }
    const parsedLat = Number(latitude);
    const parsedLng = Number(longitude);
    if (!Number.isFinite(parsedLat) || parsedLat < -90 || parsedLat > 90) {
      setError(t.plantingForm.errLatRange);
      return;
    }
    if (!Number.isFinite(parsedLng) || parsedLng < -180 || parsedLng > 180) {
      setError(t.plantingForm.errLngRange);
      return;
    }
    if (!landId.trim()) {
      setError(t.plantingForm.errLandRequired);
      return;
    }

    setLoading(true);
    try {
      await api.plantPassport(token, selectedBatchId, {
        seedIds: selectedSeedIds,
        latitude: parsedLat,
        longitude: parsedLng,
        landId: landId.trim(),
      });
      const count = selectedSeedIds.length;
      const plantedBatch = selectedBatchId;
      const recordedLand = landId.trim();
      setSelectedSeedIds([]);
      setLatitude('');
      setLongitude('');
      setLandId('');
      setGpsMessage(null);
      onSuccess(
        fmt(t.plantingForm.successMsg, {
          count,
          batchId: plantedBatch,
          landId: recordedLand,
        })
      );
    } catch (err) {
      setError(err instanceof ApiError ? err.message : t.plantingForm.errSubmit);
    } finally {
      setLoading(false);
    }
  };

  const parsedPreviewCoords = useMemo(() => {
    const latStr = latitude.trim();
    const lngStr = longitude.trim();
    if (!latStr || !lngStr) return null;

    const lat = Number(latStr);
    const lng = Number(lngStr);
    if (!Number.isFinite(lat) || lat < -90 || lat > 90) return null;
    if (!Number.isFinite(lng) || lng < -180 || lng > 180) return null;

    const delta = 0.005;
    const minLon = Math.max(-180, lng - delta).toFixed(6);
    const minLat = Math.max(-90, lat - delta).toFixed(6);
    const maxLon = Math.min(180, lng + delta).toFixed(6);
    const maxLat = Math.min(90, lat + delta).toFixed(6);

    return {
      lat,
      lng,
      embedUrl: `https://www.openstreetmap.org/export/embed.html?bbox=${minLon},${minLat},${maxLon},${maxLat}&layer=mapnik&marker=${lat},${lng}`,
      viewUrl: `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=16/${lat}/${lng}`,
    };
  }, [latitude, longitude]);

  if (eligibleBatches.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
        <Sprout className="w-8 h-8 text-slate-300 mx-auto mb-3" aria-hidden="true" />
        <p className="text-sm font-semibold text-slate-700">{t.plantingForm.emptyTitle}</p>
        <p className="mt-1 text-xs text-slate-500 max-w-md mx-auto">
          {t.plantingForm.emptySubtitlePrefix}{' '}
          <span className="font-semibold text-slate-700">{formatReceiverIdentity(user)}</span>
          {t.plantingForm.emptySubtitleSuffix}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <section className="lg:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200">
          <h2 className="text-base font-bold text-slate-900">{t.plantingForm.title}</h2>
          <p className="mt-1 text-xs text-slate-500">
            {t.plantingForm.subtitlePrefix}{' '}
            <span className="font-semibold text-emerald-900">{formatReceiverIdentity(user)}</span>{' '}
            {t.plantingForm.subtitleSuffix}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 text-sm text-rose-800 bg-rose-50 border border-rose-200 rounded-lg"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label htmlFor="pf-batch" className="block text-sm font-semibold text-slate-800">
              {t.plantingForm.batchLabel}
            </label>
            <select
              id="pf-batch"
              required
              disabled={loading}
              value={selectedBatchId}
              onChange={(e) => {
                setSelectedBatchId(e.target.value);
                setSelectedSeedIds([]);
              }}
              className="mt-1.5 w-full h-11 px-3.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 disabled:bg-slate-50"
            >
              {eligibleBatches.map((item) => (
                <option key={item.batchId} value={item.batchId}>
                  {item.batchId} — {item.seedVariety}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <button
                type="button"
                disabled={eligibleSeeds.length === 0 || loading}
                onClick={toggleAllSeeds}
                className="h-8 px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-md hover:bg-slate-50 disabled:opacity-45"
              >
                {allSeedsSelected ? (
                  <CheckSquare className="w-4 h-4 text-emerald-800" aria-hidden="true" />
                ) : (
                  <Square className="w-4 h-4 text-slate-400" aria-hidden="true" />
                )}
                <span>
                  {fmt(t.plantingForm.selectAllSeeds, { count: eligibleSeeds.length })}
                </span>
              </button>
              <span className="text-xs font-mono font-semibold text-emerald-900 tabular-nums">
                {fmt(t.plantingForm.selectedSeeds, { count: selectedSeedIds.length })}
              </span>
            </div>

            {eligibleSeeds.length === 0 ? (
              <p className="p-4 text-xs text-slate-500 border border-dashed border-slate-300 rounded-lg text-center">
                {t.plantingForm.noEligibleInBatch}
              </p>
            ) : (
              <div className="border border-slate-200 rounded-lg overflow-x-auto max-h-56 overflow-y-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <tr>
                      <th className="py-2.5 px-3 w-10">{t.plantingForm.colSelect}</th>
                      <th className="py-2.5 px-3">{t.plantingForm.colSeedId}</th>
                      <th className="py-2.5 px-3">{t.plantingForm.colStatus}</th>
                      <th className="py-2.5 px-3">{t.plantingForm.colCertNo}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {eligibleSeeds.map((seed) => {
                      const checked = selectedSeedIds.includes(seed.seedId);
                      return (
                        <tr
                          key={seed.seedId}
                          className={checked ? 'bg-emerald-50/70' : 'hover:bg-slate-50/70'}
                        >
                          <td className="py-2.5 px-3">
                            <input
                              type="checkbox"
                              checked={checked}
                              disabled={loading}
                              onChange={() => toggleSeed(seed.seedId)}
                              aria-label={seed.seedId}
                              className="w-4 h-4 rounded accent-emerald-900 cursor-pointer"
                            />
                          </td>
                          <td className="py-2.5 px-3 font-mono font-semibold text-slate-900 whitespace-nowrap">
                            {seed.seedId}
                          </td>
                          <td className="py-2.5 px-3 whitespace-nowrap">
                            <BatchStatusBadge status={seed.status} />
                          </td>
                          <td className="py-2.5 px-3 font-mono text-slate-600 whitespace-nowrap">
                            {seed.certificationNumber || '-'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="p-4 sm:p-5 bg-emerald-50/70 border border-emerald-200 rounded-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-950">
                <MapPin className="w-4 h-4 text-emerald-800" aria-hidden="true" />
                <span>{t.plantingForm.gpsCardTitle}</span>
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {gpsMessage || t.plantingForm.gpsCardHint}
              </p>
            </div>

            <button
              type="button"
              onClick={handleGetGps}
              disabled={locating || loading}
              className="h-10 px-4 inline-flex items-center justify-center gap-2 text-xs font-semibold text-emerald-900 bg-white border border-emerald-300 rounded-lg hover:bg-emerald-100/70 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
            >
              {locating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>{t.plantingForm.gpsLocatingBtn}</span>
                </>
              ) : (
                <>
                  <Crosshair className="w-4 h-4" aria-hidden="true" />
                  <span>{t.plantingForm.gpsBtn}</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="pf-lat" className="block text-sm font-semibold text-slate-800">
                {t.plantingForm.latLabel}
              </label>
              <input
                id="pf-lat"
                type="number"
                step="any"
                required
                disabled={loading}
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
                placeholder={t.plantingForm.latPlaceholder}
                className="mt-1.5 w-full h-11 px-3.5 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 disabled:bg-slate-50"
              />
            </div>

            <div>
              <label htmlFor="pf-lng" className="block text-sm font-semibold text-slate-800">
                {t.plantingForm.lngLabel}
              </label>
              <input
                id="pf-lng"
                type="number"
                step="any"
                required
                disabled={loading}
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
                placeholder={t.plantingForm.lngPlaceholder}
                className="mt-1.5 w-full h-11 px-3.5 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 disabled:bg-slate-50"
              />
            </div>
          </div>

          {parsedPreviewCoords && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-emerald-900">
                  {t.plantingForm.previewLabel}
                </p>
                <a
                  href={parsedPreviewCoords.viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-emerald-800 hover:underline font-mono tabular-nums"
                >
                  {parsedPreviewCoords.lat.toFixed(6)}, {parsedPreviewCoords.lng.toFixed(6)}
                </a>
              </div>
              <div className="rounded-xl border border-emerald-200 overflow-hidden bg-slate-100 h-[220px]">
                <iframe
                  key={parsedPreviewCoords.embedUrl}
                  title={t.plantingForm.previewLabel}
                  src={parsedPreviewCoords.embedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>
          )}

          <div>
            <label htmlFor="pf-landId" className="block text-sm font-semibold text-slate-800">
              {t.plantingForm.landIdLabel}
            </label>
            <input
              id="pf-landId"
              type="text"
              required
              disabled={loading}
              value={landId}
              onChange={(e) => setLandId(e.target.value)}
              placeholder={t.plantingForm.landIdPlaceholder}
              className="mt-1.5 w-full h-11 px-3.5 text-sm font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 disabled:bg-slate-50"
            />
          </div>

          <div className="pt-4 border-t border-slate-200 flex justify-end">
            <button
              type="submit"
              disabled={loading || selectedSeedIds.length === 0}
              className="h-11 px-5 inline-flex items-center gap-2 text-sm font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>{t.plantingForm.submittingBtn}</span>
                </>
              ) : (
                <>
                  <Sprout className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {t.plantingForm.submitBtn}
                    {selectedSeedIds.length > 0 ? ` (${selectedSeedIds.length})` : ''}
                  </span>
                </>
              )}
            </button>
          </div>
        </form>
      </section>

      {selectedBatch && (
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs text-slate-500">{t.plantingForm.summaryTitle}</p>
              <p className="mt-0.5 font-mono text-base font-bold text-slate-900">
                {selectedBatch.batchId}
              </p>
            </div>
            <BatchStatusBadge status={selectedBatch.currentStatus} />
          </div>

          <dl className="space-y-3 text-xs border-t border-slate-200 pt-4">
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">{t.plantingForm.summaryVariety}</dt>
              <dd className="font-semibold text-slate-900 text-right">
                {selectedBatch.seedVariety}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">{t.plantingForm.summaryOwned}</dt>
              <dd className="font-mono font-semibold text-emerald-900 tabular-nums">
                {eligibleSeeds.length} {t.common.units}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">{t.plantingForm.summaryTotal}</dt>
              <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                {(selectedBatch.seeds ?? []).length || selectedBatch.initialQuantity}{' '}
                {t.common.units}
              </dd>
            </div>
          </dl>
        </aside>
      )}
    </div>
  );
}
