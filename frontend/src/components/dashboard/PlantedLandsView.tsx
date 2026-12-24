import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, MapPin, QrCode, Sprout } from 'lucide-react';
import { BatchStatusBadge } from '../StatusBadge';
import { InteractiveMap, type MapMarkerItem } from '../InteractiveMap';
import { useLanguage } from '../../context/LanguageContext';
import type { GeoTaggedLocation, Passport, User } from '../../types';
import { formatReceiverIdentity, isOwnedByUser } from '../../utils/ownership';

interface PlantedLandsViewProps {
  user: User;
  passports: Passport[];
}

interface PlantedRecord {
  id: string;
  batchId: string;
  seedId?: string;
  seedVariety: string;
  certificationNumber?: string;
  nurseryDate: string;
  currentOwner?: string;
  geo?: GeoTaggedLocation;
  labelCount: string;
}

export function PlantedLandsView({ user, passports }: PlantedLandsViewProps) {
  const { t, fmt, formatDate } = useLanguage();
  const [focusedId, setFocusedId] = useState<string | null>(null);

  const records = useMemo<PlantedRecord[]>(() => {
    const items: PlantedRecord[] = [];
    for (const batch of passports) {
      const plantedSeeds = (batch.seeds ?? []).filter((s) => {
        const owner = s.currentOwner || batch.currentOwner;
        return s.status?.toUpperCase() === 'PLANTED' && isOwnedByUser(owner, user);
      });

      if (plantedSeeds.length > 0) {
        for (const seed of plantedSeeds) {
          items.push({
            id: seed.seedId,
            batchId: batch.batchId,
            seedId: seed.seedId,
            seedVariety: batch.seedVariety,
            certificationNumber: seed.certificationNumber || batch.certificationNumber,
            nurseryDate: batch.nurseryDate,
            currentOwner: seed.currentOwner || batch.currentOwner,
            geo: seed.geoTaggedLocation || batch.geoTaggedLocation,
            labelCount: t.plantedLands.oneUnit,
          });
        }
      } else if (batch.currentStatus === 'PLANTED' && isOwnedByUser(batch.currentOwner, user)) {
        items.push({
          id: batch.batchId,
          batchId: batch.batchId,
          seedVariety: batch.seedVariety,
          certificationNumber: batch.certificationNumber,
          nurseryDate: batch.nurseryDate,
          currentOwner: batch.currentOwner,
          geo: batch.geoTaggedLocation,
          labelCount: `${batch.currentQuantity || batch.initialQuantity} ${t.common.seedlings}`,
        });
      }
    }
    return items;
  }, [passports, user, t.plantedLands.oneUnit, t.common.seedlings]);

  const mapMarkers = useMemo<MapMarkerItem[]>(() => {
    return records
      .filter((item) => item.geo)
      .map((item) => ({
        id: item.id,
        latitude: Number(item.geo!.latitude),
        longitude: Number(item.geo!.longitude),
        title: item.seedId || item.batchId,
        subtitle: `${item.seedVariety} · ${item.labelCount}`,
        landId: item.geo!.landId,
        href: `/passport/${encodeURIComponent(item.seedId || item.batchId)}`,
      }));
  }, [records]);

  if (records.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
        <Sprout className="w-8 h-8 text-slate-300 mx-auto mb-3" aria-hidden="true" />
        <p className="text-sm font-semibold text-slate-700">{t.plantedLands.emptyTitle}</p>
        <p className="mt-1 text-xs text-slate-500 max-w-md mx-auto">
          {t.plantedLands.emptySubtitlePrefix}{' '}
          <span className="font-semibold text-slate-700">{formatReceiverIdentity(user)}</span>.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">{t.plantedLands.mapTitle}</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {t.plantedLands.mapSubtitlePrefix}{' '}
              <span className="font-semibold text-emerald-900">{formatReceiverIdentity(user)}</span>
              {t.plantedLands.mapSubtitleSuffix}
            </p>
          </div>
          <span className="text-xs font-mono text-emerald-900 font-semibold tabular-nums">
            {fmt(t.plantedLands.activeGpsCount, { count: mapMarkers.length })}
          </span>
        </div>

        <InteractiveMap
          markers={mapMarkers}
          heightClass="h-[380px]"
          focusedId={focusedId}
          emptyMessage={t.plantedLands.mapEmpty}
        />
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {records.map((item) => {
          const isFocused = focusedId === item.id;
          const mapUrl = item.geo
            ? `https://www.openstreetmap.org/?mlat=${encodeURIComponent(
                String(item.geo.latitude)
              )}&mlon=${encodeURIComponent(
                String(item.geo.longitude)
              )}#map=16/${encodeURIComponent(String(item.geo.latitude))}/${encodeURIComponent(
                String(item.geo.longitude)
              )}`
            : null;
          const linkTarget = `/passport/${encodeURIComponent(item.seedId || item.batchId)}`;

          return (
            <article
              key={item.id}
              className={`bg-white border rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors ${
                isFocused ? 'border-emerald-800 ring-1 ring-emerald-800/20' : 'border-slate-200'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link
                      to={linkTarget}
                      className="font-mono text-base font-bold text-emerald-900 hover:underline truncate block"
                    >
                      {item.seedId || item.batchId}
                    </Link>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {item.seedVariety}
                      {item.seedId ? ` · ${t.common.batchId} ${item.batchId}` : ''}
                    </p>
                  </div>
                  <BatchStatusBadge status="PLANTED" />
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs pt-3 border-t border-slate-100">
                  <div>
                    <p className="text-slate-500">{t.plantedLands.certNoLabel}</p>
                    <p className="mt-0.5 font-mono font-semibold text-slate-900 break-all">
                      {item.certificationNumber || '-'}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">{t.plantedLands.nurseryDateLabel}</p>
                    <p className="mt-0.5 font-semibold text-slate-900 tabular-nums">
                      {formatDate(item.nurseryDate)}
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-emerald-50/70 border border-emerald-200 text-xs space-y-1">
                  <p className="inline-flex items-center gap-1.5 font-semibold text-emerald-900">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.plantedLands.geoBoxTitle}</span>
                  </p>
                  {item.geo ? (
                    <>
                      <p className="text-slate-700">
                        {t.plantedLands.landIdLabel}:{' '}
                        <span className="font-mono font-semibold text-slate-900">
                          {item.geo.landId}
                        </span>
                      </p>
                      <p className="text-slate-700 tabular-nums">
                        {t.plantedLands.gpsLabel}:{' '}
                        <span className="font-mono font-semibold text-slate-900">
                          {item.geo.latitude}, {item.geo.longitude}
                        </span>
                      </p>
                    </>
                  ) : (
                    <p className="text-slate-500">{t.plantedLands.noGeoText}</p>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  {item.geo && (
                    <button
                      type="button"
                      onClick={() => {
                        setFocusedId(item.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="h-8 px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-emerald-900 rounded-md hover:bg-emerald-800 transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.plantedLands.focusMapBtn}</span>
                    </button>
                  )}

                  {mapUrl && (
                    <a
                      href={mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-8 px-2.5 inline-flex items-center gap-1 text-xs font-semibold text-emerald-900 bg-white border border-emerald-300 rounded-md hover:bg-emerald-50 transition-colors"
                    >
                      <span>OpenStreetMap</span>
                      <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <Link
                  to={linkTarget}
                  className="h-8 px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors"
                >
                  <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.plantedLands.passportBtn}</span>
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
