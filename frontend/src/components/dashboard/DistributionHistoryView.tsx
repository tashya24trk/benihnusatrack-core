import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, QrCode, Truck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { Passport } from '../../types';

interface DistributionHistoryViewProps {
  passports: Passport[];
}

interface DistributionEvent {
  batchId: string;
  seedVariety: string;
  action: string;
  actorId: string;
  actorRole: string;
  quantity?: number;
  location?: string;
  timestamp: string;
  notes?: string;
}

export function DistributionHistoryView({ passports }: DistributionHistoryViewProps) {
  const { t, fmt, formatDateTime, formatNumber, getRoleLabel } = useLanguage();

  const events = useMemo<DistributionEvent[]>(() => {
    const rows: DistributionEvent[] = [];
    for (const batch of passports) {
      for (const entry of batch.history || []) {
        const actionLower = (entry.action || '').toLowerCase();
        const isDistributionEvent =
          entry.actorRole === 'DISTRIBUTOR' ||
          actionLower.includes('transfer') ||
          actionLower.includes('distribu') ||
          actionLower.includes('kirim') ||
          actionLower.includes('serah') ||
          actionLower.includes('pindah');

        if (isDistributionEvent) {
          rows.push({
            batchId: batch.batchId,
            seedVariety: batch.seedVariety,
            action: entry.action,
            actorId: entry.actorId,
            actorRole: entry.actorRole,
            quantity: entry.quantity,
            location: entry.location,
            timestamp: entry.timestamp,
            notes: entry.notes,
          });
        }
      }
    }
    return rows.sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }, [passports]);

  return (
    <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h2 className="text-base font-bold text-slate-900">{t.distributionHistory.title}</h2>
          <p className="text-xs text-slate-500 mt-0.5">{t.distributionHistory.subtitle}</p>
        </div>
        <span className="text-xs font-mono text-slate-500 tabular-nums">
          {fmt(t.distributionHistory.countLabel, { count: events.length })}
        </span>
      </div>

      {events.length === 0 ? (
        <div className="p-12 text-center">
          <Truck className="w-8 h-8 text-slate-300 mx-auto mb-3" aria-hidden="true" />
          <p className="text-sm font-semibold text-slate-700">
            {t.distributionHistory.emptyTitle}
          </p>
          <p className="mt-1 text-xs text-slate-500">{t.distributionHistory.emptySubtitle}</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-3 px-5">{t.distributionHistory.colTime}</th>
                <th className="py-3 px-4">{t.distributionHistory.colBatchId}</th>
                <th className="py-3 px-4">{t.distributionHistory.colActivity}</th>
                <th className="py-3 px-4">{t.distributionHistory.colActorRole}</th>
                <th className="py-3 px-4 text-right">{t.distributionHistory.colQty}</th>
                <th className="py-3 px-4">{t.distributionHistory.colNotesLoc}</th>
                <th className="py-3 px-5 text-right">{t.distributionHistory.colPassport}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {events.map((ev, index) => (
                <tr
                  key={`${ev.batchId}-${ev.timestamp}-${index}`}
                  className="hover:bg-slate-50/80 transition-colors"
                >
                  <td className="py-3.5 px-5 font-mono text-xs text-slate-600 whitespace-nowrap tabular-nums">
                    {formatDateTime(ev.timestamp)}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <Link
                      to={`/passport/${encodeURIComponent(ev.batchId)}`}
                      className="font-mono text-xs font-semibold text-emerald-900 hover:underline"
                    >
                      {ev.batchId}
                    </Link>
                    <p className="text-xs text-slate-500 mt-0.5">{ev.seedVariety}</p>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-900 whitespace-nowrap">
                    {ev.action}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <p className="text-xs font-semibold text-slate-800">{ev.actorId}</p>
                    <p className="text-[11px] font-mono text-emerald-800">
                      {getRoleLabel(ev.actorRole)}
                    </p>
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-xs font-semibold text-slate-900 whitespace-nowrap tabular-nums">
                    {typeof ev.quantity === 'number'
                      ? `${formatNumber(ev.quantity)} ${t.common.seedlings}`
                      : '-'}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-600 max-w-xs">
                    {ev.location && <p className="font-medium text-slate-800">{ev.location}</p>}
                    {ev.notes && <p className="truncate">{ev.notes}</p>}
                    {!ev.location && !ev.notes && '-'}
                  </td>
                  <td className="py-3.5 px-5 text-right whitespace-nowrap">
                    <Link
                      to={`/passport/${encodeURIComponent(ev.batchId)}`}
                      className="h-8 px-2.5 inline-flex items-center gap-1 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50"
                    >
                      <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                      <ExternalLink className="w-3 h-3 opacity-60" aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
