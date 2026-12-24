import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Download,
  ExternalLink,
  Loader2,
  Printer,
  QrCode,
  RefreshCw,
} from 'lucide-react';
import { BatchStatusBadge } from '../StatusBadge';
import { useLanguage } from '../../context/LanguageContext';
import { api, ApiError } from '../../services/api';
import type { Passport } from '../../types';

interface QrStickersViewProps {
  passports: Passport[];
}

interface QrEntry {
  loading: boolean;
  qrCode?: string;
  publicUrl?: string;
  error?: string;
}

export function QrStickersView({ passports }: QrStickersViewProps) {
  const { t, fmt, formatDate, formatNumber } = useLanguage();
  const [qrMap, setQrMap] = useState<Record<string, QrEntry>>({});

  const fetchQrForBatch = useCallback(
    async (batchId: string) => {
      setQrMap((prev) => ({
        ...prev,
        [batchId]: { loading: true },
      }));
      try {
        const response = await api.getPassportById(batchId);
        setQrMap((prev) => ({
          ...prev,
          [batchId]: {
            loading: false,
            qrCode: response.qrCode,
            publicUrl: response.publicUrl,
          },
        }));
      } catch (err) {
        setQrMap((prev) => ({
          ...prev,
          [batchId]: {
            loading: false,
            error: err instanceof ApiError ? err.message : t.qrStickers.failedQr,
          },
        }));
      }
    },
    [t.qrStickers.failedQr]
  );

  useEffect(() => {
    passports.forEach((batch) => {
      if (!qrMap[batch.batchId]) {
        void fetchQrForBatch(batch.batchId);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [passports]);

  const handleDownload = (batchId: string, qrCode?: string) => {
    if (!qrCode) return;
    const link = document.createElement('a');
    link.href = qrCode;
    link.download = `stiker-qr-${batchId}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (passports.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
        <QrCode className="w-8 h-8 text-slate-300 mx-auto mb-3" aria-hidden="true" />
        <p className="text-sm font-semibold text-slate-700">{t.qrStickers.emptyTitle}</p>
        <p className="mt-1 text-xs text-slate-500">{t.qrStickers.emptySubtitle}</p>
      </div>
    );
  }

  return (
    <div className="space-y-5 print-only-full">
      <div className="print-hide bg-white border border-slate-200 rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-slate-900">
            {fmt(t.qrStickers.sheetTitle, { count: passports.length })}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">{t.qrStickers.sheetSubtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="h-9 px-4 inline-flex items-center justify-center gap-2 text-xs font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0"
        >
          <Printer className="w-4 h-4" aria-hidden="true" />
          <span>{t.qrStickers.printAllBtn}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {passports.map((batch) => {
          const entry = qrMap[batch.batchId];
          return (
            <article
              key={batch.batchId}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col break-inside-avoid"
            >
              <div className="px-5 py-3.5 bg-emerald-900 text-white flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-emerald-200">{t.common.appName}</p>
                  <p className="font-mono text-sm font-bold truncate tabular-nums">
                    {batch.batchId}
                  </p>
                </div>
                <BatchStatusBadge status={batch.currentStatus} />
              </div>

              <div className="p-5 flex-1 flex flex-col items-center text-center">
                <div className="w-44 h-44 border border-slate-200 rounded-xl bg-white p-2.5 flex items-center justify-center">
                  {!entry || entry.loading ? (
                    <div className="flex flex-col items-center gap-2 text-slate-400">
                      <Loader2 className="w-6 h-6 animate-spin" aria-hidden="true" />
                      <span className="text-xs">{t.qrStickers.loadingQr}</span>
                    </div>
                  ) : entry.error ? (
                    <div className="flex flex-col items-center gap-2 px-2 text-rose-700">
                      <AlertCircle className="w-5 h-5" aria-hidden="true" />
                      <span className="text-[11px] leading-snug">{t.qrStickers.failedQr}</span>
                      <button
                        type="button"
                        onClick={() => void fetchQrForBatch(batch.batchId)}
                        className="mt-1 inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-slate-700 bg-slate-100 rounded hover:bg-slate-200"
                      >
                        <RefreshCw className="w-3 h-3" aria-hidden="true" />
                        <span>{t.qrStickers.retryBtn}</span>
                      </button>
                    </div>
                  ) : entry.qrCode ? (
                    <img
                      src={entry.qrCode}
                      alt={fmt(t.passport.qrAlt, { id: batch.batchId })}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <span className="text-xs text-slate-400">{t.qrStickers.unavailableQr}</span>
                  )}
                </div>

                <h3 className="mt-4 text-sm font-bold text-slate-900">{batch.seedVariety}</h3>
                <p className="mt-1 text-xs font-mono text-slate-600 break-all">
                  {batch.certificationNumber || '-'}
                </p>
                <div className="mt-2 flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                  <span>{formatDate(batch.nurseryDate)}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {formatNumber(batch.initialQuantity)} {t.common.seedlings}
                  </span>
                </div>
              </div>

              <div className="print-hide px-5 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={!entry?.qrCode}
                  onClick={() => handleDownload(batch.batchId, entry?.qrCode)}
                  className="h-8 px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-emerald-900 rounded-md hover:bg-emerald-800 disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.qrStickers.downloadPng}</span>
                </button>
                <Link
                  to={`/passport/${encodeURIComponent(batch.batchId)}`}
                  className="h-8 px-3 inline-flex items-center gap-1 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors"
                >
                  <span>{t.qrStickers.passportBtn}</span>
                  <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
