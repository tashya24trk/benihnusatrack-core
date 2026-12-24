import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { AlertCircle, CheckSquare, Loader2, RefreshCw, Square, Truck } from 'lucide-react';
import { Modal } from '../Modal';
import { BatchStatusBadge } from '../StatusBadge';
import { api, ApiError } from '../../services/api';
import type { Passport, User } from '../../types';
import { formatReceiverIdentity, isOwnedByUser } from '../../utils/ownership';

interface TransferModalProps {
  passport: Passport | null;
  token: string;
  user: User;
  onClose: () => void;
  onSuccess: (message: string) => void;
}

export function TransferModal({ passport, token, user, onClose, onSuccess }: TransferModalProps) {
  const isProducer = user.role === 'PRODUSEN';
  const targetRole: 'DISTRIBUTOR' | 'FARMER' = isProducer ? 'DISTRIBUTOR' : 'FARMER';
  const requiredSeedStatus = isProducer ? 'CERTIFIED' : 'DISTRIBUTED';

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [receivers, setReceivers] = useState<User[]>([]);
  const [loadingReceivers, setLoadingReceivers] = useState(false);
  const [receiversError, setReceiversError] = useState<string | null>(null);
  const [selectedReceiverId, setSelectedReceiverId] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Filter ketat sesuai hierarki rantai pasok & kepemilikan saat ini
  const eligibleSeeds = useMemo(() => {
    if (!passport) return [];
    return (passport.seeds ?? []).filter((s) => {
      const st = s.status?.toUpperCase();
      if (isProducer) {
        return (
          st === requiredSeedStatus &&
          isOwnedByUser(s.currentOwner || passport.currentOwner, user)
        );
      }
      return st === requiredSeedStatus && isOwnedByUser(s.currentOwner, user);
    });
  }, [passport, isProducer, requiredSeedStatus, user]);

  const fetchReceivers = useCallback(async () => {
    setLoadingReceivers(true);
    setReceiversError(null);
    try {
      const list = await api.getUsersByRole(token, targetRole);
      setReceivers(list);
      if (list.length > 0) {
        setSelectedReceiverId(list[0].id);
      } else {
        setSelectedReceiverId('');
      }
    } catch (err) {
      setReceivers([]);
      setSelectedReceiverId('');
      setReceiversError(
        err instanceof ApiError
          ? err.message
          : `Gagal memuat daftar akun ${targetRole} dari server.`
      );
    } finally {
      setLoadingReceivers(false);
    }
  }, [token, targetRole]);

  useEffect(() => {
    if (passport) {
      setSelectedIds([]);
      setError(null);
      void fetchReceivers();
    }
  }, [passport, fetchReceivers]);

  const allSelected =
    eligibleSeeds.length > 0 && eligibleSeeds.every((s) => selectedIds.includes(s.seedId));

  const toggleSeed = (seedId: string) => {
    setSelectedIds((prev) =>
      prev.includes(seedId) ? prev.filter((id) => id !== seedId) : [...prev, seedId]
    );
  };

  const toggleAll = () => {
    setSelectedIds(allSelected ? [] : eligibleSeeds.map((s) => s.seedId));
  };

  const handleClose = () => {
    if (loading) return;
    setError(null);
    onClose();
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!passport) return;
    setError(null);

    if (selectedIds.length === 0) {
      setError('Pilih minimal 1 unit bibit yang akan ditransfer.');
      return;
    }

    const chosen = receivers.find((r) => r.id === selectedReceiverId);
    if (!chosen) {
      setError(
        `Pilih akun ${targetRole === 'DISTRIBUTOR' ? 'Distributor' : 'Farmer'} penerima terlebih dahulu.`
      );
      return;
    }

    const receiverLabel = formatReceiverIdentity(chosen);
    setLoading(true);
    try {
      await api.transferPassport(token, passport.batchId, {
        seedIds: selectedIds,
        receiverName: receiverLabel,
        receiverRole: targetRole,
      });
      const count = selectedIds.length;
      const batchId = passport.batchId;
      onSuccess(
        `${count} bibit dari batch ${batchId} berhasil ditransfer ke ${receiverLabel} (${targetRole}).`
      );
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : 'Gagal mencatat transfer bibit ke blockchain.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={Boolean(passport)}
      onClose={handleClose}
      title={
        isProducer
          ? 'Transfer Bibit ke Distributor'
          : 'Transfer Bibit ke Petani / Farmer'
      }
      description={
        passport
          ? isProducer
            ? `Pilih unit bibit CERTIFIED milik Anda dari batch ${passport.batchId} untuk didistribusikan hanya ke akun DISTRIBUTOR terdaftar.`
            : `Pilih unit bibit DISTRIBUTED milik Anda dari batch ${passport.batchId} untuk diteruskan hanya ke akun FARMER terdaftar.`
          : undefined
      }
      maxWidthClass="max-w-2xl"
    >
      {error && (
        <div
          role="alert"
          className="mb-4 flex items-start gap-2.5 p-3 text-sm text-rose-800 bg-rose-50 border border-rose-200 rounded-lg"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {passport && (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Ownership filter note */}
          <div className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
            <span>
              Pemilik aktif:{' '}
              <span className="font-semibold text-slate-900">
                {formatReceiverIdentity(user)}
              </span>
            </span>
            <span className="font-mono text-emerald-900 font-semibold">
              Tujuan: {targetRole}
            </span>
          </div>

          {/* Seed Selection */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <button
                type="button"
                disabled={eligibleSeeds.length === 0 || loading}
                onClick={toggleAll}
                className="h-8 px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-md hover:bg-slate-50 disabled:opacity-45"
              >
                {allSelected ? (
                  <CheckSquare className="w-4 h-4 text-emerald-800" aria-hidden="true" />
                ) : (
                  <Square className="w-4 h-4 text-slate-400" aria-hidden="true" />
                )}
                <span>Pilih Semua ({eligibleSeeds.length})</span>
              </button>
              <span className="text-xs font-mono text-emerald-900 font-semibold tabular-nums">
                {selectedIds.length} bibit dipilih
              </span>
            </div>

            {eligibleSeeds.length === 0 ? (
              <p className="p-4 text-xs text-slate-500 border border-dashed border-slate-300 rounded-lg text-center">
                Tidak ada unit bibit berstatus{' '}
                <span className="font-mono font-semibold">{requiredSeedStatus}</span> milik akun
                Anda pada batch ini.
              </p>
            ) : (
              <div className="border border-slate-200 rounded-lg overflow-x-auto max-h-52 overflow-y-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <tr>
                      <th className="py-2 px-3 w-10">Pilih</th>
                      <th className="py-2 px-3">Seed ID</th>
                      <th className="py-2 px-3">Status</th>
                      <th className="py-2 px-3">No. Sertifikat</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {eligibleSeeds.map((seed) => {
                      const checked = selectedIds.includes(seed.seedId);
                      return (
                        <tr
                          key={seed.seedId}
                          className={checked ? 'bg-emerald-50/70' : 'hover:bg-slate-50/70'}
                        >
                          <td className="py-2 px-3">
                            <input
                              type="checkbox"
                              checked={checked}
                              disabled={loading}
                              onChange={() => toggleSeed(seed.seedId)}
                              aria-label={`Pilih bibit ${seed.seedId}`}
                              className="w-4 h-4 rounded accent-emerald-900 cursor-pointer"
                            />
                          </td>
                          <td className="py-2 px-3 font-mono font-semibold text-slate-900 whitespace-nowrap">
                            {seed.seedId}
                          </td>
                          <td className="py-2 px-3 whitespace-nowrap">
                            <BatchStatusBadge status={seed.status} />
                          </td>
                          <td className="py-2 px-3 font-mono text-slate-600 whitespace-nowrap">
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

          {/* Receiver Dropdown strictly by role */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label htmlFor="tr-receiver-select" className="block text-sm font-semibold text-slate-800">
                {isProducer ? 'Akun Distributor Penerima' : 'Akun Farmer Penerima'}
              </label>
              <button
                type="button"
                disabled={loadingReceivers || loading}
                onClick={() => void fetchReceivers()}
                className="inline-flex items-center gap-1 text-xs font-medium text-emerald-900 hover:underline disabled:opacity-50"
              >
                <RefreshCw
                  className={`w-3 h-3 ${loadingReceivers ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>Muat ulang</span>
              </button>
            </div>

            {loadingReceivers ? (
              <div className="h-11 px-3.5 flex items-center gap-2 text-sm text-slate-500 border border-slate-300 rounded-lg bg-slate-50">
                <Loader2 className="w-4 h-4 animate-spin text-emerald-800" aria-hidden="true" />
                <span>Memuat daftar akun {targetRole}...</span>
              </div>
            ) : receiversError ? (
              <div className="p-3 text-xs text-rose-800 bg-rose-50 border border-rose-200 rounded-lg">
                {receiversError}
              </div>
            ) : receivers.length === 0 ? (
              <div className="p-3.5 text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg">
                Belum ada akun {targetRole} yang terdaftar/disetujui di sistem.
              </div>
            ) : (
              <select
                id="tr-receiver-select"
                required
                disabled={loading}
                value={selectedReceiverId}
                onChange={(e) => setSelectedReceiverId(e.target.value)}
                className="w-full h-11 px-3.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 disabled:bg-slate-50"
              >
                {receivers.map((acc) => (
                  <option key={acc.id} value={acc.id}>
                    {formatReceiverIdentity(acc)}
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-slate-200">
            <button
              type="button"
              onClick={handleClose}
              disabled={loading}
              className="h-10 px-4 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={
                loading ||
                loadingReceivers ||
                receivers.length === 0 ||
                selectedIds.length === 0 ||
                !selectedReceiverId
              }
              className="h-10 px-4 inline-flex items-center gap-2 text-sm font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Memproses transfer...</span>
                </>
              ) : (
                <>
                  <Truck className="w-4 h-4" aria-hidden="true" />
                  <span>
                    Kirim ke {targetRole === 'DISTRIBUTOR' ? 'Distributor' : 'Farmer'}
                    {selectedIds.length > 0 ? ` (${selectedIds.length})` : ''}
                  </span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
