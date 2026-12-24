import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, ClipboardCheck, Loader2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { api, ApiError } from '../../services/api';
import { OFFICIAL_SEED_VARIETIES } from '../../types';

interface RegisterBatchViewProps {
  token: string;
  onSuccess: (createdBatchId: string, message: string) => void;
}

export function RegisterBatchView({ token, onSuccess }: RegisterBatchViewProps) {
  const { t, fmt, getStatusLabel } = useLanguage();
  const [seedVariety, setSeedVariety] = useState<string>(OFFICIAL_SEED_VARIETIES[0]);
  const [nurseryDate, setNurseryDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [quantity, setQuantity] = useState('');
  const [qualityNotes, setQualityNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleReset = () => {
    setSeedVariety(OFFICIAL_SEED_VARIETIES[0]);
    setNurseryDate(new Date().toISOString().slice(0, 10));
    setQuantity('');
    setQualityNotes('');
    setError(null);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    const parsedQty = Number(quantity);
    if (!seedVariety || !nurseryDate) {
      setError(t.registerBatch.errRequired);
      return;
    }
    if (!Number.isFinite(parsedQty) || parsedQty <= 0 || !Number.isInteger(parsedQty)) {
      setError(t.registerBatch.errQty);
      return;
    }

    setLoading(true);
    try {
      const response = await api.createPassport(token, {
        seedVariety,
        nurseryDate,
        qualityNotes: qualityNotes.trim(),
        quantity: parsedQty,
      });
      const generatedId = response?.data?.batchId || response?.batchId || '';
      handleReset();
      onSuccess(
        generatedId,
        generatedId
          ? fmt(t.registerBatch.successWithId, { batchId: generatedId, qty: parsedQty })
          : fmt(t.registerBatch.successNoId, { qty: parsedQty })
      );
    } catch (err) {
      setError(err instanceof ApiError ? err.message : t.registerBatch.errGeneric);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <section className="lg:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200">
          <h2 className="text-base font-bold text-slate-900">{t.registerBatch.title}</h2>
          <p className="mt-1 text-xs text-slate-500">
            {t.registerBatch.subtitlePrefix}{' '}
            <span className="font-mono">BATCH-2026-002-1</span>
            {t.registerBatch.subtitleSuffix}{' '}
            <span className="font-mono font-semibold text-slate-700">
              {getStatusLabel('DRAFT')}
            </span>
            .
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
            <label htmlFor="rb-variety" className="block text-sm font-semibold text-slate-800">
              {t.registerBatch.varietyLabel}
            </label>
            <select
              id="rb-variety"
              required
              disabled={loading}
              value={seedVariety}
              onChange={(e) => setSeedVariety(e.target.value)}
              className="mt-1.5 w-full h-11 px-3.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 disabled:bg-slate-50"
            >
              {OFFICIAL_SEED_VARIETIES.map((variety) => (
                <option key={variety} value={variety}>
                  {variety}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-slate-500">{t.registerBatch.varietyHint}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="rb-date" className="block text-sm font-semibold text-slate-800">
                {t.registerBatch.dateLabel}
              </label>
              <input
                id="rb-date"
                type="date"
                required
                disabled={loading}
                value={nurseryDate}
                onChange={(e) => setNurseryDate(e.target.value)}
                className="mt-1.5 w-full h-11 px-3.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 disabled:bg-slate-50"
              />
            </div>

            <div>
              <label htmlFor="rb-qty" className="block text-sm font-semibold text-slate-800">
                {t.registerBatch.qtyLabel}
              </label>
              <input
                id="rb-qty"
                type="number"
                min={1}
                step={1}
                required
                disabled={loading}
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder={t.registerBatch.qtyPlaceholder}
                className="mt-1.5 w-full h-11 px-3.5 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 disabled:bg-slate-50"
              />
              <p className="mt-1.5 text-xs text-slate-500">{t.registerBatch.qtyHint}</p>
            </div>
          </div>

          <div>
            <label htmlFor="rb-notes" className="block text-sm font-semibold text-slate-800">
              {t.registerBatch.notesLabel}
            </label>
            <textarea
              id="rb-notes"
              rows={4}
              disabled={loading}
              value={qualityNotes}
              onChange={(e) => setQualityNotes(e.target.value)}
              placeholder={t.registerBatch.notesPlaceholder}
              className="mt-1.5 w-full px-3.5 py-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 disabled:bg-slate-50 leading-relaxed"
            />
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={handleReset}
              disabled={loading}
              className="h-10 px-4 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 transition-colors"
            >
              {t.registerBatch.resetBtn}
            </button>
            <button
              type="submit"
              disabled={loading}
              className="h-10 px-5 inline-flex items-center gap-2 text-sm font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 disabled:opacity-65 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>{t.registerBatch.submittingBtn}</span>
                </>
              ) : (
                <>
                  <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                  <span>{t.registerBatch.submitBtn}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </section>

      <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div>
          <h3 className="text-sm font-bold text-slate-900">{t.registerBatch.sideTitle}</h3>
          <p className="mt-1 text-xs text-slate-600 leading-relaxed">{t.registerBatch.sideDesc}</p>
        </div>

        <ul className="space-y-3 text-xs text-slate-700 border-t border-slate-200 pt-4">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-800 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              {t.registerBatch.sideStep1Prefix}{' '}
              <span className="font-mono font-semibold">{getStatusLabel('DRAFT')}</span>.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-800 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              {t.registerBatch.sideStep2Prefix}{' '}
              <strong>{t.registerBatch.sideStep2Strong}</strong>{' '}
              {t.registerBatch.sideStep2Suffix}
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-800 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{t.registerBatch.sideStep3}</span>
          </li>
        </ul>
      </aside>
    </div>
  );
}
