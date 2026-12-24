import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  CheckSquare,
  ExternalLink,
  Loader2,
  MapPin,
  QrCode,
  RefreshCw,
  Send,
  ShieldCheck,
  Square,
  Truck,
} from 'lucide-react';
import { Modal } from '../Modal';
import { BatchStatusBadge } from '../StatusBadge';
import { useLanguage } from '../../context/LanguageContext';
import { api, ApiError } from '../../services/api';
import type { Passport, SeedUnit, User } from '../../types';
import { formatRegulatorIdentity, isOwnedByUser } from '../../utils/ownership';

interface BatchSeedsModalProps {
  passport: Passport | null;
  token: string;
  user: User;
  mode: 'produsen' | 'readonly';
  onClose: () => void;
  onSuccess: (message: string) => void;
  onRequestTransfer?: (passport: Passport) => void;
}

export function BatchSeedsModal({
  passport,
  token,
  user,
  mode,
  onClose,
  onSuccess,
  onRequestTransfer,
}: BatchSeedsModalProps) {
  const { t, fmt, formatDate } = useLanguage();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [step, setStep] = useState<'select' | 'choose-regulator'>('select');

  // Regulator dropdown state
  const [regulators, setRegulators] = useState<User[]>([]);
  const [loadingRegulators, setLoadingRegulators] = useState(false);
  const [regulatorsError, setRegulatorsError] = useState<string | null>(null);
  const [selectedRegulatorId, setSelectedRegulatorId] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const seeds: SeedUnit[] = useMemo(() => passport?.seeds ?? [], [passport]);

  const submittableSeeds = useMemo(
    () =>
      seeds.filter((s) => {
        const st = s.status?.toUpperCase();
        return st === 'DRAFT' || st === 'REJECTED';
      }),
    [seeds]
  );

  const transferableSeedsCount = useMemo(
    () =>
      seeds.filter((s) => {
        const st = s.status?.toUpperCase();
        const owner = s.currentOwner || passport?.currentOwner;
        return st === 'CERTIFIED' && isOwnedByUser(owner, user);
      }).length,
    [seeds, passport?.currentOwner, user]
  );

  const fetchRegulators = useCallback(async () => {
    setLoadingRegulators(true);
    setRegulatorsError(null);
    try {
      const list = await api.getUsersByRole(token, 'REGULATOR');
      setRegulators(list);
      if (list.length > 0) {
        setSelectedRegulatorId(list[0].id);
      } else {
        setSelectedRegulatorId('');
      }
    } catch (err) {
      setRegulators([]);
      setSelectedRegulatorId('');
      setRegulatorsError(
        err instanceof ApiError ? err.message : t.batchSeedsModal.errLoadRegulators
      );
    } finally {
      setLoadingRegulators(false);
    }
  }, [token, t.batchSeedsModal.errLoadRegulators]);

  useEffect(() => {
    setSelectedIds([]);
    setStep('select');
    setError(null);
    setRegulatorsError(null);
  }, [passport?.batchId]);

  const allSubmittableSelected =
    submittableSeeds.length > 0 &&
    submittableSeeds.every((s) => selectedIds.includes(s.seedId));

  const toggleSeed = (seedId: string) => {
    setSelectedIds((prev) =>
      prev.includes(seedId) ? prev.filter((id) => id !== seedId) : [...prev, seedId]
    );
  };

  const handleToggleSelectAllDraft = () => {
    if (allSubmittableSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(submittableSeeds.map((s) => s.seedId));
    }
  };

  const handleOpenRegulatorStep = () => {
    if (selectedIds.length === 0) return;
    setError(null);
    setStep('choose-regulator');
    void fetchRegulators();
  };

  const handleSubmitCertification = async () => {
    if (!passport || selectedIds.length === 0) return;
    const chosenRegulator = regulators.find((r) => r.id === selectedRegulatorId);
    if (!chosenRegulator) {
      setError(t.batchSeedsModal.errPickRegulator);
      return;
    }

    const regulatorLabel = formatRegulatorIdentity(chosenRegulator);
    setError(null);
    setSubmitting(true);
    try {
      await api.submitSeedsForCertification(token, passport.batchId, {
        seedIds: selectedIds,
        regulatorId: chosenRegulator.id,
        regulatorName: regulatorLabel,
      });
      const count = selectedIds.length;
      const batchId = passport.batchId;
      setSelectedIds([]);
      setStep('select');
      onSuccess(
        fmt(t.batchSeedsModal.successSubmit, {
          count,
          batchId,
          regulator: regulatorLabel,
        })
      );
    } catch (err) {
      setError(err instanceof ApiError ? err.message : t.batchSeedsModal.errSubmit);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={Boolean(passport)}
      onClose={() => {
        if (!submitting) onClose();
      }}
      title={
        step === 'choose-regulator'
          ? t.batchSeedsModal.titleRegulator
          : passport
          ? fmt(t.batchSeedsModal.titleDetail, { batchId: passport.batchId })
          : t.batchSeedsModal.titleDetail
      }
      description={
        step === 'choose-regulator'
          ? fmt(t.batchSeedsModal.descRegulator, { count: selectedIds.length })
          : passport
          ? fmt(t.batchSeedsModal.descDetail, {
              variety: passport.seedVariety,
              date: formatDate(passport.nurseryDate),
              count: seeds.length,
            })
          : undefined
      }
      maxWidthClass={step === 'choose-regulator' ? 'max-w-lg' : 'max-w-4xl'}
    >
      {passport && (
        <div className="space-y-5">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3 text-sm text-rose-800 bg-rose-50 border border-rose-200 rounded-lg"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {step === 'choose-regulator' ? (
            <div className="space-y-5">
              <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-lg text-xs text-slate-700 space-y-1">
                <p className="inline-flex items-center gap-1.5 font-semibold text-emerald-950">
                  <ShieldCheck className="w-4 h-4 text-emerald-800" aria-hidden="true" />
                  <span>{fmt(t.batchSeedsModal.readyToSubmit, { count: selectedIds.length })}</span>
                </p>
                <p className="font-mono text-[11px] text-slate-600 break-words">
                  {selectedIds.join(', ')}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label
                    htmlFor="reg-target-select"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    {t.batchSeedsModal.regulatorLabel}
                  </label>
                  <button
                    type="button"
                    disabled={loadingRegulators || submitting}
                    onClick={() => void fetchRegulators()}
                    className="inline-flex items-center gap-1 text-xs font-medium text-emerald-900 hover:underline disabled:opacity-50"
                  >
                    <RefreshCw
                      className={`w-3 h-3 ${loadingRegulators ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{t.batchSeedsModal.reloadRegulators}</span>
                  </button>
                </div>

                {loadingRegulators ? (
                  <div className="h-11 px-3.5 flex items-center gap-2 text-sm text-slate-500 border border-slate-300 rounded-lg bg-slate-50">
                    <Loader2 className="w-4 h-4 animate-spin text-emerald-800" aria-hidden="true" />
                    <span>{t.batchSeedsModal.loadingRegulators}</span>
                  </div>
                ) : regulatorsError ? (
                  <div className="p-3 text-xs text-rose-800 bg-rose-50 border border-rose-200 rounded-lg">
                    {regulatorsError}
                  </div>
                ) : regulators.length === 0 ? (
                  <div className="p-3.5 text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg">
                    {t.batchSeedsModal.noRegulators}
                  </div>
                ) : (
                  <select
                    id="reg-target-select"
                    disabled={submitting}
                    value={selectedRegulatorId}
                    onChange={(e) => setSelectedRegulatorId(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 disabled:bg-slate-50"
                  >
                    {regulators.map((reg) => (
                      <option key={reg.id} value={reg.id}>
                        {formatRegulatorIdentity(reg)}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-2.5">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => {
                    setStep('select');
                    setError(null);
                  }}
                  className="h-10 px-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>{t.batchSeedsModal.backBtn}</span>
                </button>

                <button
                  type="button"
                  disabled={
                    submitting ||
                    loadingRegulators ||
                    regulators.length === 0 ||
                    !selectedRegulatorId
                  }
                  onClick={() => void handleSubmitCertification()}
                  className="h-10 px-5 inline-flex items-center gap-2 text-sm font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>{t.batchSeedsModal.sendingSubmitBtn}</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>{t.batchSeedsModal.sendSubmitBtn}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            <>
              {mode === 'produsen' && (
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      disabled={submittableSeeds.length === 0}
                      onClick={handleToggleSelectAllDraft}
                      className="h-9 px-3.5 inline-flex items-center gap-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
                    >
                      {allSubmittableSelected ? (
                        <CheckSquare className="w-4 h-4 text-emerald-800" aria-hidden="true" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400" aria-hidden="true" />
                      )}
                      <span>
                        {fmt(t.batchSeedsModal.selectAllDraft, {
                          count: submittableSeeds.length,
                        })}
                      </span>
                    </button>
                    <span className="text-xs font-mono text-slate-600 tabular-nums">
                      {fmt(t.batchSeedsModal.selectedCount, { count: selectedIds.length })}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {transferableSeedsCount > 0 && onRequestTransfer && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onRequestTransfer(passport);
                        }}
                        className="h-9 px-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-900 bg-emerald-50 border border-emerald-300 rounded-lg hover:bg-emerald-100 transition-colors"
                      >
                        <Truck className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {fmt(t.batchSeedsModal.transferToDist, {
                            count: transferableSeedsCount,
                          })}
                        </span>
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={selectedIds.length === 0}
                      onClick={handleOpenRegulatorStep}
                      className="h-9 px-4 inline-flex items-center gap-2 text-xs font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {t.batchSeedsModal.submitCertBtn}
                        {selectedIds.length > 0 ? ` (${selectedIds.length})` : ''}
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {seeds.length === 0 ? (
                <div className="p-10 text-center border border-dashed border-slate-300 rounded-xl">
                  <p className="text-sm font-semibold text-slate-700">
                    {t.batchSeedsModal.noSeedsTitle}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{t.batchSeedsModal.noSeedsHint}</p>
                </div>
              ) : (
                <div className="border border-slate-200 rounded-xl overflow-x-auto max-h-[55vh] overflow-y-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 z-10">
                      <tr>
                        {mode === 'produsen' && (
                          <th className="py-3 px-4 w-10">{t.batchSeedsModal.colSelect}</th>
                        )}
                        <th className="py-3 px-4">{t.batchSeedsModal.colSeedId}</th>
                        <th className="py-3 px-4">{t.batchSeedsModal.colStatus}</th>
                        <th className="py-3 px-4">{t.batchSeedsModal.colCertNo}</th>
                        <th className="py-3 px-4">{t.batchSeedsModal.colOwner}</th>
                        <th className="py-3 px-4">{t.batchSeedsModal.colGps}</th>
                        <th className="py-3 px-4 text-right">{t.batchSeedsModal.colPassport}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {seeds.map((seed) => {
                        const st = seed.status?.toUpperCase();
                        const isEligible = st === 'DRAFT' || st === 'REJECTED';
                        const isChecked = selectedIds.includes(seed.seedId);

                        return (
                          <tr
                            key={seed.seedId}
                            className={`transition-colors ${
                              isChecked ? 'bg-emerald-50/70' : 'hover:bg-slate-50/70'
                            }`}
                          >
                            {mode === 'produsen' && (
                              <td className="py-3 px-4">
                                <input
                                  type="checkbox"
                                  checked={isChecked}
                                  disabled={!isEligible}
                                  onChange={() => toggleSeed(seed.seedId)}
                                  aria-label={seed.seedId}
                                  className="w-4 h-4 rounded border-slate-300 text-emerald-900 accent-emerald-900 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                                />
                              </td>
                            )}
                            <td className="py-3 px-4 font-mono text-xs font-semibold text-slate-900 whitespace-nowrap">
                              {seed.seedId}
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap">
                              <BatchStatusBadge status={seed.status} />
                            </td>
                            <td className="py-3 px-4 font-mono text-xs text-slate-700 whitespace-nowrap">
                              {seed.certificationNumber || '-'}
                            </td>
                            <td className="py-3 px-4 text-xs text-slate-700 whitespace-nowrap">
                              {seed.currentOwner || passport.currentOwner || '-'}
                            </td>
                            <td className="py-3 px-4 text-xs text-slate-600 whitespace-nowrap tabular-nums">
                              {seed.geoTaggedLocation ? (
                                <span className="inline-flex items-center gap-1 font-mono text-emerald-900">
                                  <MapPin className="w-3 h-3" aria-hidden="true" />
                                  {seed.geoTaggedLocation.landId}
                                </span>
                              ) : (
                                '-'
                              )}
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <Link
                                to={`/passport/${encodeURIComponent(seed.seedId)}`}
                                className="h-7 px-2.5 inline-flex items-center gap-1 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50"
                                title={fmt(t.batchSeedsModal.openPassportTitle, {
                                  seedId: seed.seedId,
                                })}
                              >
                                <QrCode className="w-3 h-3" aria-hidden="true" />
                                <ExternalLink className="w-3 h-3 opacity-60" aria-hidden="true" />
                              </Link>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="pt-2 flex justify-end border-t border-slate-200">
                <button
                  type="button"
                  onClick={onClose}
                  className="h-9 px-4 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
                >
                  {t.common.close}
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </Modal>
  );
}
