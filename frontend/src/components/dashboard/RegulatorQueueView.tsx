import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckSquare,
  ExternalLink,
  Loader2,
  QrCode,
  ShieldCheck,
  Square,
  XCircle,
} from 'lucide-react';
import { BatchStatusBadge } from '../StatusBadge';
import { useLanguage } from '../../context/LanguageContext';
import { api, ApiError } from '../../services/api';
import type { Passport } from '../../types';

interface RegulatorQueueViewProps {
  token: string;
  passports: Passport[];
  onSuccess: (message: string) => void;
}

interface BatchReviewDraft {
  selectedIds: string[];
  certificationNumber: string;
  notes: string;
}

export function RegulatorQueueView({ token, passports, onSuccess }: RegulatorQueueViewProps) {
  const { t, fmt, formatDate } = useLanguage();
  const [drafts, setDrafts] = useState<Record<string, BatchReviewDraft>>({});
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [errorMap, setErrorMap] = useState<Record<string, string>>({});

  const queuedBatches = useMemo(() => {
    return passports
      .map((batch) => {
        const submittedSeeds = (batch.seeds ?? []).filter(
          (s) => s.status?.toUpperCase() === 'SUBMITTED'
        );
        return { batch, submittedSeeds };
      })
      .filter(({ submittedSeeds }) => submittedSeeds.length > 0);
  }, [passports]);

  const getDraft = (batchId: string): BatchReviewDraft =>
    drafts[batchId] ?? { selectedIds: [], certificationNumber: '', notes: '' };

  const updateDraft = (batchId: string, patch: Partial<BatchReviewDraft>) => {
    setDrafts((prev) => ({
      ...prev,
      [batchId]: {
        ...getDraft(batchId),
        ...patch,
      },
    }));
  };

  const handleToggleSeed = (batchId: string, seedId: string) => {
    const current = getDraft(batchId);
    const nextIds = current.selectedIds.includes(seedId)
      ? current.selectedIds.filter((id) => id !== seedId)
      : [...current.selectedIds, seedId];
    updateDraft(batchId, { selectedIds: nextIds });
  };

  const handleToggleAll = (batchId: string, seedIds: string[]) => {
    const current = getDraft(batchId);
    const allSelected =
      seedIds.length > 0 && seedIds.every((id) => current.selectedIds.includes(id));
    updateDraft(batchId, { selectedIds: allSelected ? [] : seedIds });
  };

  const handleDecision = async (batchId: string, decision: 'CERTIFIED' | 'REJECTED') => {
    const current = getDraft(batchId);
    setErrorMap((prev) => ({ ...prev, [batchId]: '' }));

    if (current.selectedIds.length === 0) {
      setErrorMap((prev) => ({ ...prev, [batchId]: t.regulatorQueue.errSelectSeed }));
      return;
    }

    if (decision === 'CERTIFIED' && !current.certificationNumber.trim()) {
      setErrorMap((prev) => ({ ...prev, [batchId]: t.regulatorQueue.errCertNoRequired }));
      return;
    }

    setBusyKey(`${batchId}:${decision}`);
    try {
      await api.certifyPassport(token, batchId, {
        seedIds: current.selectedIds,
        certificationNumber: current.certificationNumber.trim(),
        decision,
        notes: current.notes.trim(),
      });
      const count = current.selectedIds.length;
      const certNo = current.certificationNumber.trim();
      updateDraft(batchId, { selectedIds: [], certificationNumber: '', notes: '' });
      onSuccess(
        decision === 'CERTIFIED'
          ? fmt(t.regulatorQueue.successCertified, { count, batchId, certNo })
          : fmt(t.regulatorQueue.successRejected, { count, batchId })
      );
    } catch (err) {
      setErrorMap((prev) => ({
        ...prev,
        [batchId]: err instanceof ApiError ? err.message : t.regulatorQueue.errDecision,
      }));
    } finally {
      setBusyKey(null);
    }
  };

  if (queuedBatches.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
        <ShieldCheck className="w-8 h-8 text-slate-300 mx-auto mb-3" aria-hidden="true" />
        <p className="text-sm font-semibold text-slate-700">{t.regulatorQueue.emptyTitle}</p>
        <p className="mt-1 text-xs text-slate-500 max-w-md mx-auto">
          {t.regulatorQueue.emptySubtitle}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {queuedBatches.map(({ batch, submittedSeeds }) => {
        const draft = getDraft(batch.batchId);
        const allIds = submittedSeeds.map((s) => s.seedId);
        const allSelected =
          allIds.length > 0 && allIds.every((id) => draft.selectedIds.includes(id));
        const isCertifying = busyKey === `${batch.batchId}:CERTIFIED`;
        const isRejecting = busyKey === `${batch.batchId}:REJECTED`;
        const isBusy = isCertifying || isRejecting;
        const batchError = errorMap[batch.batchId];

        return (
          <section
            key={batch.batchId}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    to={`/passport/${encodeURIComponent(batch.batchId)}`}
                    className="font-mono text-base font-bold text-emerald-900 hover:underline"
                  >
                    {batch.batchId}
                  </Link>
                  <span className="text-xs font-mono font-semibold px-2 py-0.5 bg-sky-50 text-sky-900 border border-sky-200 rounded tabular-nums">
                    {fmt(t.regulatorQueue.submittedBadge, { count: submittedSeeds.length })}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  {batch.seedVariety} · {t.regulatorQueue.producerPrefix}:{' '}
                  <span className="font-semibold text-slate-800">{batch.currentOwner}</span> ·{' '}
                  {t.regulatorQueue.seededPrefix} {formatDate(batch.nurseryDate)}
                </p>
              </div>

              <Link
                to={`/passport/${encodeURIComponent(batch.batchId)}`}
                className="h-8 px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-100 w-fit shrink-0"
              >
                <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.regulatorQueue.batchPassportBtn}</span>
                <ExternalLink className="w-3 h-3 opacity-60" aria-hidden="true" />
              </Link>
            </div>

            <div className="p-6 space-y-5">
              {batchError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3 text-sm text-rose-800 bg-rose-50 border border-rose-200 rounded-lg"
                >
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{batchError}</span>
                </div>
              )}

              {/* Seed Checklist */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => handleToggleAll(batch.batchId, allIds)}
                    className="h-8 px-3 inline-flex items-center gap-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-md hover:bg-slate-50 disabled:opacity-50"
                  >
                    {allSelected ? (
                      <CheckSquare className="w-4 h-4 text-emerald-800" aria-hidden="true" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400" aria-hidden="true" />
                    )}
                    <span>
                      {fmt(t.regulatorQueue.selectAllSubmitted, { count: submittedSeeds.length })}
                    </span>
                  </button>
                  <span className="text-xs font-mono text-slate-600 tabular-nums">
                    {fmt(t.regulatorQueue.selectedSeeds, { count: draft.selectedIds.length })}
                  </span>
                </div>

                <div className="border border-slate-200 rounded-lg overflow-x-auto max-h-60 overflow-y-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <tr>
                        <th className="py-2.5 px-4 w-10">{t.regulatorQueue.colSelect}</th>
                        <th className="py-2.5 px-4">{t.regulatorQueue.colSeedId}</th>
                        <th className="py-2.5 px-4">{t.regulatorQueue.colStatus}</th>
                        <th className="py-2.5 px-4">{t.regulatorQueue.colPrevNotes}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {submittedSeeds.map((seed) => {
                        const checked = draft.selectedIds.includes(seed.seedId);
                        return (
                          <tr
                            key={seed.seedId}
                            className={checked ? 'bg-emerald-50/70' : 'hover:bg-slate-50/70'}
                          >
                            <td className="py-2.5 px-4">
                              <input
                                type="checkbox"
                                checked={checked}
                                disabled={isBusy}
                                onChange={() => handleToggleSeed(batch.batchId, seed.seedId)}
                                aria-label={seed.seedId}
                                className="w-4 h-4 rounded accent-emerald-900 cursor-pointer"
                              />
                            </td>
                            <td className="py-2.5 px-4 font-mono font-semibold text-slate-900 whitespace-nowrap">
                              {seed.seedId}
                            </td>
                            <td className="py-2.5 px-4 whitespace-nowrap">
                              <BatchStatusBadge status={seed.status} />
                            </td>
                            <td className="py-2.5 px-4 text-slate-600">
                              {seed.notes || batch.qualityNotes || '-'}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Certificate Number & Review Notes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                <div>
                  <label
                    htmlFor={`cert-no-${batch.batchId}`}
                    className="block text-xs font-semibold text-slate-800"
                  >
                    {t.regulatorQueue.certNoLabel} <span className="text-rose-600">*</span>{' '}
                    {t.regulatorQueue.certNoRequiredNote}
                  </label>
                  <input
                    id={`cert-no-${batch.batchId}`}
                    type="text"
                    disabled={isBusy}
                    value={draft.certificationNumber}
                    onChange={(e) =>
                      updateDraft(batch.batchId, { certificationNumber: e.target.value })
                    }
                    placeholder={t.regulatorQueue.certNoPlaceholder}
                    className="mt-1.5 w-full h-10 px-3 text-sm font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 disabled:bg-slate-50"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`cert-notes-${batch.batchId}`}
                    className="block text-xs font-semibold text-slate-800"
                  >
                    {t.regulatorQueue.reviewNotesLabel}
                  </label>
                  <input
                    id={`cert-notes-${batch.batchId}`}
                    type="text"
                    disabled={isBusy}
                    value={draft.notes}
                    onChange={(e) => updateDraft(batch.batchId, { notes: e.target.value })}
                    placeholder={t.regulatorQueue.reviewNotesPlaceholder}
                    className="mt-1.5 w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 disabled:bg-slate-50"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2.5">
                <button
                  type="button"
                  disabled={isBusy || draft.selectedIds.length === 0}
                  onClick={() => void handleDecision(batch.batchId, 'REJECTED')}
                  className="h-10 px-4 inline-flex items-center gap-2 text-xs font-semibold text-rose-800 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
                >
                  {isRejecting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>{t.regulatorQueue.rejectingBtn}</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4" aria-hidden="true" />
                      <span>{t.regulatorQueue.rejectBtn}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={isBusy || draft.selectedIds.length === 0}
                  onClick={() => void handleDecision(batch.batchId, 'CERTIFIED')}
                  className="h-10 px-5 inline-flex items-center gap-2 text-xs font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
                >
                  {isCertifying ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>{t.regulatorQueue.certifyingBtn}</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {t.regulatorQueue.certifyBtn}
                        {draft.selectedIds.length > 0 ? ` (${draft.selectedIds.length})` : ''}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
