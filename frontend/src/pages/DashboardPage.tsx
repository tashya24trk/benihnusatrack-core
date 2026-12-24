import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  Archive,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Eye,
  History,
  Layers,
  ListChecks,
  Loader2,
  LogOut,
  MapPin,
  Menu,
  Plus,
  QrCode,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Sprout,
  Truck,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { AccountStatusBadge, BatchStatusBadge } from '../components/StatusBadge';
import { InteractiveMap, type MapMarkerItem } from '../components/InteractiveMap';
import { BatchSeedsModal } from '../components/dashboard/BatchSeedsModal';
import { RegulatorQueueView } from '../components/dashboard/RegulatorQueueView';
import { TransferModal } from '../components/dashboard/TransferModal';
import { RegisterBatchView } from '../components/dashboard/RegisterBatchView';
import { QrStickersView } from '../components/dashboard/QrStickersView';
import { PlantingFormView } from '../components/dashboard/PlantingFormView';
import { DistributionHistoryView } from '../components/dashboard/DistributionHistoryView';
import { PlantedLandsView } from '../components/dashboard/PlantedLandsView';
import { AccountSettingsView } from '../components/dashboard/AccountSettingsView';
import { useAuth } from '../context/AuthContext';
import { api, ApiError } from '../services/api';
import type { BatchStatus, Passport, User, UserRole } from '../types';
import { formatDateId, formatNumberId, getRoleLabel } from '../utils/format';
import { formatReceiverIdentity, isOwnedByUser } from '../utils/ownership';

type TabId =
  | 'admin-users'
  | 'admin-monitor'
  | 'produsen-batches'
  | 'produsen-register'
  | 'produsen-qr'
  | 'regulator-queue'
  | 'regulator-archive'
  | 'distributor-stock'
  | 'distributor-history'
  | 'distributor-ledger'
  | 'farmer-plant'
  | 'farmer-lands'
  | 'farmer-ledger'
  | 'account-settings';

interface SidebarTabConfig {
  id: TabId;
  label: string;
  title: string;
  subtitle: string;
  Icon: LucideIcon;
  badgeKey?: 'pendingUsers' | 'submittedSeeds';
}

const ROLE_TABS: Record<UserRole, SidebarTabConfig[]> = {
  ADMIN: [
    {
      id: 'admin-users',
      label: 'Manajemen Akun Aktor',
      title: 'Manajemen Akun Aktor',
      subtitle: 'Tinjau, setujui, atau tolak pendaftaran akun organisasi baru.',
      Icon: Users,
      badgeKey: 'pendingUsers',
    },
    {
      id: 'admin-monitor',
      label: 'Monitoring Semua Batch',
      title: 'Monitoring Semua Batch',
      subtitle:
        'Pantau seluruh Digital Passport di blockchain beserta peta sebaran lahan yang sudah ditanam.',
      Icon: Layers,
    },
  ],
  PRODUSEN: [
    {
      id: 'produsen-batches',
      label: 'Batch Pembibitan',
      title: 'Batch Pembibitan',
      subtitle:
        'Klik sebuah batch untuk melihat unit bibit (seeds) dan mengajukan sertifikasi ke Regulator.',
      Icon: Sprout,
    },
    {
      id: 'produsen-register',
      label: 'Registrasi Batch Baru',
      title: 'Registrasi Batch Baru',
      subtitle:
        'Kode batch & serialisasi per-bibit otomatis dibuat sistem. Nomor sertifikat diterbitkan Regulator.',
      Icon: ClipboardCheck,
    },
    {
      id: 'produsen-qr',
      label: 'Cetak QR Code',
      title: 'Cetak QR Code',
      subtitle: 'Galeri kartu QR Code per batch yang dapat langsung diunduh atau dicetak.',
      Icon: QrCode,
    },
  ],
  REGULATOR: [
    {
      id: 'regulator-queue',
      label: 'Antrean Sertifikasi',
      title: 'Antrean Sertifikasi',
      subtitle:
        'Periksa unit bibit berstatus SUBMITTED, terbitkan nomor sertifikat resmi, atau tolak.',
      Icon: ShieldCheck,
      badgeKey: 'submittedSeeds',
    },
    {
      id: 'regulator-archive',
      label: 'Arsip Tersertifikasi',
      title: 'Arsip Tersertifikasi',
      subtitle: 'Daftar batch yang memuat bibit berstatus CERTIFIED, DISTRIBUTED, atau PLANTED.',
      Icon: Archive,
    },
  ],
  DISTRIBUTOR: [
    {
      id: 'distributor-stock',
      label: 'Stok Siap Distribusi',
      title: 'Stok Siap Distribusi',
      subtitle: 'Pilih unit bibit CERTIFIED atau DISTRIBUTED untuk ditransfer kepemilikannya.',
      Icon: Truck,
    },
    {
      id: 'distributor-history',
      label: 'Log Pengiriman',
      title: 'Log Pengiriman',
      subtitle: 'Riwayat transaksi perpindahan kepemilikan dan pengiriman bibit.',
      Icon: History,
    },
    {
      id: 'distributor-ledger',
      label: 'Buku Besar Jaringan',
      title: 'Buku Besar Jaringan (Read-Only)',
      subtitle:
        'Transparansi seluruh batch dan transaksi bibit di jaringan blockchain tanpa aksi ubah data.',
      Icon: BookOpen,
    },
  ],
  FARMER: [
    {
      id: 'farmer-plant',
      label: 'Catat Penanaman & GPS',
      title: 'Catat Penanaman & GPS',
      subtitle:
        'Pilih unit bibit DISTRIBUTED atau CERTIFIED lalu catat ID lahan & koordinat GPS otomatis.',
      Icon: MapPin,
    },
    {
      id: 'farmer-lands',
      label: 'Peta & Lahan Tertanam',
      title: 'Peta & Lahan Tertanam',
      subtitle: 'Visualisasi peta interaktif dan daftar bibit berstatus PLANTED.',
      Icon: Sprout,
    },
    {
      id: 'farmer-ledger',
      label: 'Buku Besar Jaringan',
      title: 'Buku Besar Jaringan (Read-Only)',
      subtitle:
        'Transparansi seluruh batch dan transaksi bibit di jaringan blockchain tanpa aksi ubah data.',
      Icon: BookOpen,
    },
  ],
};

const SETTINGS_TAB_CONFIG: SidebarTabConfig = {
  id: 'account-settings',
  label: 'Pengaturan Akun',
  title: 'Pengaturan Akun',
  subtitle: 'Perbarui informasi profil organisasi atau ganti kata sandi akun Anda.',
  Icon: Settings,
};

function hasSeedWithStatus(batch: Passport, statuses: string[]): boolean {
  const seeds = batch.seeds ?? [];
  if (seeds.length > 0) {
    return seeds.some((s) => statuses.includes(s.status?.toUpperCase()));
  }
  return statuses.includes(batch.currentStatus?.toUpperCase());
}

export function DashboardPage() {
  const navigate = useNavigate();
  const { token, user, isAuthenticated, logout } = useAuth();

  const roleTabs = useMemo(() => (user ? ROLE_TABS[user.role] ?? [] : []), [user]);
  const [activeTab, setActiveTab] = useState<TabId>(() =>
    user ? (ROLE_TABS[user.role]?.[0]?.id ?? 'produsen-batches') : 'produsen-batches'
  );

  useEffect(() => {
    if (!user) return;
    if (activeTab === 'account-settings') return;
    const valid = ROLE_TABS[user.role]?.some((t) => t.id === activeTab);
    if (!valid && ROLE_TABS[user.role]?.length) {
      setActiveTab(ROLE_TABS[user.role][0].id);
    }
  }, [user, activeTab]);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [adminUsers, setAdminUsers] = useState<User[]>([]);
  const [passports, setPassports] = useState<Passport[]>([]);
  const [loading, setLoading] = useState(true);
  const [usersError, setUsersError] = useState<string | null>(null);
  const [passportsError, setPassportsError] = useState<string | null>(null);
  const [updatingUserId, setUpdatingUserId] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | BatchStatus>('ALL');
  const [producerView, setProducerView] = useState<'mine' | 'ledger'>('mine');
  const [adminFocusedBatchId, setAdminFocusedBatchId] = useState<string | null>(null);

  // Per-seed modal targets
  const [seedsModalTarget, setSeedsModalTarget] = useState<Passport | null>(null);
  const [transferTarget, setTransferTarget] = useState<Passport | null>(null);

  const isAdmin = user?.role === 'ADMIN';

  const loadData = useCallback(async () => {
    if (!token || !user) return;
    setLoading(true);
    setUsersError(null);
    setPassportsError(null);

    try {
      if (user.role === 'ADMIN') {
        const [usersRes, passportsRes] = await Promise.allSettled([
          api.getAdminUsers(token),
          api.getPassports(token),
        ]);

        if (
          (usersRes.status === 'rejected' &&
            usersRes.reason instanceof ApiError &&
            usersRes.reason.status === 401) ||
          (passportsRes.status === 'rejected' &&
            passportsRes.reason instanceof ApiError &&
            passportsRes.reason.status === 401)
        ) {
          logout();
          navigate('/login', { replace: true });
          return;
        }

        if (usersRes.status === 'fulfilled') {
          setAdminUsers(usersRes.value);
        } else {
          setUsersError(
            usersRes.reason instanceof ApiError
              ? usersRes.reason.message
              : 'Gagal memuat daftar akun pengguna.'
          );
        }

        if (passportsRes.status === 'fulfilled') {
          setPassports(passportsRes.value);
        } else {
          setPassportsError(
            passportsRes.reason instanceof ApiError
              ? passportsRes.reason.message
              : 'Gagal memuat data monitoring batch.'
          );
        }
      } else {
        const passportList = await api.getPassports(token);
        setPassports(passportList);
      }
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        logout();
        navigate('/login', { replace: true });
        return;
      }
      setPassportsError(
        err instanceof ApiError ? err.message : 'Gagal memuat data batch dari server backend.'
      );
    } finally {
      setLoading(false);
    }
  }, [token, user, logout, navigate]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 5000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const handleTabSelect = (tabId: TabId) => {
    setActiveTab(tabId);
    setSidebarOpen(false);
    setSearchQuery('');
    setStatusFilter('ALL');
  };

  const handleUpdateUserStatus = async (targetUser: User, status: 'APPROVED' | 'REJECTED') => {
    if (!token) return;
    setUpdatingUserId(targetUser.id);
    setNotice(null);
    try {
      await api.updateUserStatus(token, targetUser.id, status);
      setNotice({
        type: 'success',
        text: `Akun ${targetUser.name} berhasil diubah menjadi ${
          status === 'APPROVED' ? 'Disetujui (APPROVED)' : 'Ditolak (REJECTED)'
        }.`,
      });
      await loadData();
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof ApiError ? err.message : 'Gagal memperbarui status akun pengguna.',
      });
    } finally {
      setUpdatingUserId(null);
    }
  };

  const handleBatchActionSuccess = async (message: string) => {
    setSeedsModalTarget(null);
    setTransferTarget(null);
    setNotice({ type: 'success', text: message });
    await loadData();
  };

  const handleProducerRegisterSuccess = async (_batchId: string, message: string) => {
    setNotice({ type: 'success', text: message });
    await loadData();
    setActiveTab('produsen-batches');
  };

  const handleFarmerPlantSuccess = async (message: string) => {
    setNotice({ type: 'success', text: message });
    await loadData();
    setActiveTab('farmer-lands');
  };

  const pendingUsersCount = useMemo(
    () => adminUsers.filter((u) => (u.status || 'PENDING') === 'PENDING').length,
    [adminUsers]
  );

  // Badge count for REGULATOR: total SUBMITTED seedlings across all batches
  const submittedSeedsCount = useMemo(() => {
    return passports.reduce((total, batch) => {
      const submittedInBatch = (batch.seeds ?? []).filter(
        (s) => s.status?.toUpperCase() === 'SUBMITTED'
      ).length;
      return total + submittedInBatch;
    }, 0);
  }, [passports]);

  const producerOwnedBatches = useMemo(
    () => passports.filter((batch) => isOwnedByUser(batch.producerName || batch.currentOwner, user)),
    [passports, user]
  );

  // Admin map markers from both individual planted seeds & batch-level coordinates
  const plantedMapMarkers = useMemo<MapMarkerItem[]>(() => {
    const items: MapMarkerItem[] = [];
    for (const batch of passports) {
      const seedWithGeo = (batch.seeds ?? []).filter((s) => s.geoTaggedLocation);
      if (seedWithGeo.length > 0) {
        for (const seed of seedWithGeo) {
          items.push({
            id: seed.seedId,
            latitude: Number(seed.geoTaggedLocation!.latitude),
            longitude: Number(seed.geoTaggedLocation!.longitude),
            title: seed.seedId,
            subtitle: `${batch.seedVariety} · Batch ${batch.batchId}`,
            landId: seed.geoTaggedLocation!.landId,
            href: `/passport/${encodeURIComponent(seed.seedId)}`,
          });
        }
      } else if (batch.geoTaggedLocation) {
        items.push({
          id: batch.batchId,
          latitude: Number(batch.geoTaggedLocation.latitude),
          longitude: Number(batch.geoTaggedLocation.longitude),
          title: batch.batchId,
          subtitle: `${batch.seedVariety} · ${formatNumberId(
            batch.currentQuantity || batch.initialQuantity
          )} bibit`,
          landId: batch.geoTaggedLocation.landId,
          href: `/passport/${encodeURIComponent(batch.batchId)}`,
        });
      }
    }
    return items;
  }, [passports]);

  const activeTabConfig =
    activeTab === 'account-settings'
      ? SETTINGS_TAB_CONFIG
      : roleTabs.find((t) => t.id === activeTab) ?? roleTabs[0];

  const getBadgeCount = (key?: 'pendingUsers' | 'submittedSeeds'): number | null => {
    if (key === 'pendingUsers') return pendingUsersCount;
    if (key === 'submittedSeeds') return submittedSeedsCount;
    return null;
  };

  const filterPassports = useCallback(
    (source: Passport[], allowStatusFilter: boolean) => {
      const q = searchQuery.trim().toLowerCase();
      return source.filter((item) => {
        if (allowStatusFilter && statusFilter !== 'ALL') {
          const matchesBatch = item.currentStatus?.toUpperCase() === statusFilter;
          const matchesSeed = (item.seeds ?? []).some(
            (s) => s.status?.toUpperCase() === statusFilter
          );
          if (!matchesBatch && !matchesSeed) return false;
        }
        if (!q) return true;
        return (
          item.batchId?.toLowerCase().includes(q) ||
          item.seedVariety?.toLowerCase().includes(q) ||
          item.certificationNumber?.toLowerCase().includes(q) ||
          item.currentOwner?.toLowerCase().includes(q) ||
          (item.seeds ?? []).some((s) => s.seedId.toLowerCase().includes(q))
        );
      });
    },
    [searchQuery, statusFilter]
  );

  const statusCounts = useMemo(
    () =>
      passports.reduce(
        (acc, p) => {
          const key = p.currentStatus?.toUpperCase() || 'DRAFT';
          acc[key] = (acc[key] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>
      ),
    [passports]
  );

  const userStatusCounts = useMemo(
    () =>
      adminUsers.reduce(
        (acc, u) => {
          const key = u.status || 'PENDING';
          acc[key] = (acc[key] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>
      ),
    [adminUsers]
  );

  if (!isAuthenticated || !token || !user) {
    return <Navigate to="/login" replace />;
  }

  const activeBannerError =
    activeTab === 'account-settings'
      ? null
      : activeTab === 'admin-users'
      ? usersError
      : passportsError;

  const renderBatchTable = ({
    items,
    emptyTitle,
    emptySubtitle,
    showStatusFilter = false,
    statusOptions = ['ALL', 'DRAFT', 'SUBMITTED', 'CERTIFIED', 'REJECTED', 'DISTRIBUTED', 'PLANTED'],
    actionMode = 'readonly',
    emptyAction,
  }: {
    items: Passport[];
    emptyTitle: string;
    emptySubtitle: string;
    showStatusFilter?: boolean;
    statusOptions?: Array<'ALL' | BatchStatus>;
    actionMode?: 'readonly' | 'produsen' | 'ledger' | 'distributor' | 'admin-monitor';
    emptyAction?: ReactNode;
  }) => {
    const displayed = filterPassports(items, showStatusFilter);

    return (
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
          <div className="relative w-full xl:w-72">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari batch, seed ID, varietas..."
              aria-label="Cari batch bibit"
              className="w-full h-10 pl-9 pr-3 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:bg-white focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20"
            />
          </div>

          {showStatusFilter ? (
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {statusOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setStatusFilter(opt)}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    statusFilter === opt
                      ? 'bg-white text-emerald-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt === 'ALL' ? 'Semua' : opt}
                </button>
              ))}
            </div>
          ) : (
            <span className="text-xs font-mono text-slate-500 tabular-nums whitespace-nowrap">
              {displayed.length} batch ditampilkan
            </span>
          )}
        </div>

        {loading ? (
          <div className="p-6 space-y-3 animate-pulse">
            {[1, 2, 3, 4].map((row) => (
              <div key={row} className="h-14 bg-slate-100 rounded-lg" />
            ))}
          </div>
        ) : displayed.length === 0 ? (
          <div className="p-12 text-center">
            <Sprout className="w-8 h-8 text-slate-300 mx-auto mb-3" aria-hidden="true" />
            <p className="text-sm font-semibold text-slate-700">{emptyTitle}</p>
            <p className="mt-1 text-xs text-slate-500 max-w-md mx-auto">{emptySubtitle}</p>
            {emptyAction && <div className="mt-4">{emptyAction}</div>}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-5">Batch ID &amp; Varietas</th>
                  <th className="py-3 px-4">Unit Bibit</th>
                  <th className="py-3 px-4">Tanggal Semai</th>
                  <th className="py-3 px-4">Pemilik Saat Ini</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {displayed.map((item) => {
                  const seedList = item.seeds ?? [];
                  const originalOwner = item.producerName || item.currentOwner || '-';
                  const isBatchOwnedByProducer = isOwnedByUser(
                    item.producerName || item.currentOwner,
                    user
                  );
                  const draftCount = seedList.filter((s) => {
                    const st = s.status?.toUpperCase();
                    return st === 'DRAFT' || st === 'REJECTED';
                  }).length;
                  const producerCertifiedOwnedCount = seedList.filter((s) => {
                    const st = s.status?.toUpperCase();
                    return (
                      st === 'CERTIFIED' &&
                      isOwnedByUser(s.currentOwner || item.currentOwner, user)
                    );
                  }).length;
                  const distributorOwnedCount = seedList.filter((s) => {
                    const st = s.status?.toUpperCase();
                    return st === 'DISTRIBUTED' && isOwnedByUser(s.currentOwner, user);
                  }).length;
                  const canProducerManage = actionMode === 'produsen' && isBatchOwnedByProducer;
                  const canProducerTransfer =
                    canProducerManage && producerCertifiedOwnedCount > 0;
                  const canDistributorTransfer =
                    actionMode === 'distributor' && distributorOwnedCount > 0;
                  const canFocusMap =
                    actionMode === 'admin-monitor' &&
                    (Boolean(item.geoTaggedLocation) ||
                      seedList.some((s) => Boolean(s.geoTaggedLocation)));

                  return (
                    <tr
                      key={item.batchId}
                      onClick={() => setSeedsModalTarget(item)}
                      className="hover:bg-emerald-50/40 transition-colors cursor-pointer"
                    >
                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <span className="font-mono text-sm font-semibold text-emerald-900">
                          {item.batchId}
                        </span>
                        <p className="text-xs text-slate-500 mt-0.5">{item.seedVariety}</p>
                      </td>
                      <td className="py-3.5 px-4 text-xs whitespace-nowrap tabular-nums">
                        <p className="font-mono font-semibold text-slate-900">
                          {seedList.length || item.initialQuantity} unit
                        </p>
                        {canProducerManage && draftCount > 0 && (
                          <p className="text-[11px] text-amber-800 font-medium mt-0.5">
                            {draftCount} siap diajukan
                          </p>
                        )}
                        {canProducerManage && producerCertifiedOwnedCount > 0 && (
                          <p className="text-[11px] text-emerald-800 font-medium mt-0.5">
                            {producerCertifiedOwnedCount} CERTIFIED siap kirim
                          </p>
                        )}
                        {actionMode === 'distributor' && (
                          <p className="text-[11px] text-emerald-800 font-medium mt-0.5">
                            {distributorOwnedCount} milik Anda
                          </p>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap tabular-nums">
                        {formatDateId(item.nurseryDate)}
                      </td>
                      <td className="py-3.5 px-4 text-slate-800 whitespace-nowrap">
                        <p className="text-sm text-slate-800">{item.currentOwner || '-'}</p>
                        {actionMode === 'ledger' && (
                          <span className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium text-slate-700 bg-slate-100 border border-slate-200 rounded">
                            Pemilik asli: {originalOwner}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <BatchStatusBadge status={item.currentStatus} />
                      </td>
                      <td
                        className="py-3.5 px-5 whitespace-nowrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center justify-end gap-2">
                          {actionMode === 'ledger' ||
                          (actionMode === 'produsen' && !isBatchOwnedByProducer) ? (
                            <Link
                              to={`/passport/${encodeURIComponent(item.batchId)}`}
                              className="h-8 px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-900 bg-white border border-emerald-300 rounded-md hover:bg-emerald-50 transition-colors"
                            >
                              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Lihat Paspor Publik (Read-Only)</span>
                            </Link>
                          ) : (
                            <>
                              {canProducerManage && (
                                <button
                                  type="button"
                                  onClick={() => setSeedsModalTarget(item)}
                                  className="h-8 px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-emerald-900 rounded-md hover:bg-emerald-800 transition-colors"
                                >
                                  <ListChecks className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Kelola Bibit</span>
                                </button>
                              )}

                              {canProducerTransfer && (
                                <button
                                  type="button"
                                  onClick={() => setTransferTarget(item)}
                                  className="h-8 px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-900 bg-emerald-50 border border-emerald-300 rounded-md hover:bg-emerald-100 transition-colors"
                                >
                                  <Truck className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Transfer</span>
                                </button>
                              )}

                              {canDistributorTransfer && (
                                <button
                                  type="button"
                                  onClick={() => setTransferTarget(item)}
                                  className="h-8 px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-emerald-900 rounded-md hover:bg-emerald-800 transition-colors"
                                >
                                  <Truck className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Transfer ke Farmer</span>
                                </button>
                              )}

                              {canFocusMap && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    const targetPin =
                                      seedList.find((s) => s.geoTaggedLocation)?.seedId ||
                                      item.batchId;
                                    setAdminFocusedBatchId(targetPin);
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                  }}
                                  className="h-8 px-2.5 inline-flex items-center gap-1 text-xs font-semibold text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-md hover:bg-emerald-100 transition-colors"
                                  title="Fokuskan lokasi batch ini di peta"
                                >
                                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span className="hidden xl:inline">Peta</span>
                                </button>
                              )}

                              {(actionMode === 'readonly' || actionMode === 'admin-monitor') && (
                                <button
                                  type="button"
                                  onClick={() => setSeedsModalTarget(item)}
                                  className="h-8 px-2.5 inline-flex items-center gap-1 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors"
                                >
                                  <ListChecks className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span className="hidden xl:inline">Bibit</span>
                                </button>
                              )}

                              <Link
                                to={`/passport/${encodeURIComponent(item.batchId)}`}
                                className="h-8 px-2.5 inline-flex items-center gap-1 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors"
                                title="Lihat Digital Passport dan QR Code"
                              >
                                <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                                <ExternalLink className="w-3 h-3 opacity-60" aria-hidden="true" />
                              </Link>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    );
  };

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="print-hide fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Dynamic Role-Specific Sidebar */}
      <aside
        className={`print-hide fixed inset-y-0 left-0 z-50 w-72 bg-emerald-950 text-white flex flex-col justify-between transition-transform duration-200 lg:static lg:translate-x-0 shrink-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col min-h-0 flex-1">
          <div className="h-16 px-5 flex items-center justify-between border-b border-emerald-900 shrink-0">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-base font-display font-bold tracking-tight text-white whitespace-nowrap"
            >
              <BrandMark className="w-6 h-6 text-emerald-700" />
              <span>BenihNusa Track</span>
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 text-emerald-200 hover:text-white rounded"
              aria-label="Tutup menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="px-5 pt-5 pb-2">
            <p className="text-[11px] font-medium text-emerald-300/80 tracking-wide">
              Panel Kerja · {getRoleLabel(user.role)}
            </p>
          </div>

          <nav className="px-3 pb-4 space-y-1 overflow-y-auto" aria-label="Navigasi Dashboard">
            {roleTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const badgeCount = getBadgeCount(tab.badgeKey);
              const { Icon } = tab;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabSelect(tab.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors text-left ${
                    isActive
                      ? 'bg-emerald-800 text-white shadow-sm'
                      : 'text-emerald-100 hover:bg-emerald-900/70 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-white' : 'text-emerald-300'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{tab.label}</span>
                  </span>

                  {badgeCount !== null && (
                    <span
                      className={`inline-flex items-center justify-center min-w-[22px] h-5 px-1.5 text-[11px] font-mono font-bold rounded tabular-nums shrink-0 ${
                        badgeCount > 0
                          ? isActive
                            ? 'bg-white text-emerald-950'
                            : 'bg-amber-400 text-emerald-950'
                          : 'bg-emerald-900 text-emerald-300'
                      }`}
                      title={
                        tab.badgeKey === 'pendingUsers'
                          ? `${badgeCount} akun menunggu persetujuan`
                          : `${badgeCount} bibit menunggu sertifikasi`
                      }
                    >
                      {badgeCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-emerald-900 space-y-2 shrink-0">
          <div className="p-3 rounded-lg bg-emerald-900/60 border border-emerald-800/70 mb-2">
            <p className="text-sm font-semibold text-white truncate">{user.name}</p>
            <p className="text-xs text-emerald-200 truncate">{user.email}</p>
            <div className="mt-2 pt-2 border-t border-emerald-800/80 flex items-center justify-between gap-2 text-[11px]">
              <span className="font-mono font-semibold text-emerald-100">{user.role}</span>
              <span className="text-emerald-200 truncate">{user.organization}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleTabSelect('account-settings')}
            aria-current={activeTab === 'account-settings' ? 'page' : undefined}
            className={`w-full h-10 px-3 inline-flex items-center gap-2.5 text-sm font-medium rounded-lg transition-colors text-left ${
              activeTab === 'account-settings'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-emerald-100 border border-emerald-800/90 hover:bg-emerald-900 hover:text-white'
            }`}
          >
            <Settings
              className={`w-4 h-4 shrink-0 ${
                activeTab === 'account-settings' ? 'text-white' : 'text-emerald-300'
              }`}
              aria-hidden="true"
            />
            <span className="truncate">Pengaturan Akun</span>
          </button>

          <Link
            to="/passport/BATCH-2026-001"
            className="w-full h-10 px-3 inline-flex items-center justify-between text-sm font-medium text-emerald-100 rounded-lg border border-emerald-800/90 hover:bg-emerald-900 hover:text-white transition-colors"
          >
            <span className="inline-flex items-center gap-2.5 truncate">
              <QrCode className="w-4 h-4 shrink-0 text-emerald-300" aria-hidden="true" />
              <span className="truncate">Cek Paspor Publik</span>
            </span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full h-10 px-3 inline-flex items-center justify-center gap-2 text-sm font-semibold text-emerald-950 bg-emerald-50 rounded-lg hover:bg-white transition-colors"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="print-hide sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50"
              aria-label="Buka menu navigasi"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <p className="text-xs text-slate-500 truncate">
                {getRoleLabel(user.role)} · {user.organization}
              </p>
              <h1 className="text-base sm:text-lg font-display font-bold text-slate-900 truncate">
                {activeTabConfig?.title || 'Dashboard'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {activeTab !== 'account-settings' && (
              <button
                type="button"
                onClick={() => void loadData()}
                disabled={loading}
                className="h-9 px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">Muat Ulang</span>
              </button>
            )}

            {user.role === 'PRODUSEN' && activeTab !== 'produsen-register' && (
              <button
                type="button"
                onClick={() => handleTabSelect('produsen-register')}
                className="h-9 px-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Registrasi Batch</span>
              </button>
            )}
          </div>
        </header>

        <main className="print-only-full flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {activeTabConfig?.subtitle && (
            <p className="print-hide text-sm text-slate-600 -mt-1">{activeTabConfig.subtitle}</p>
          )}

          {notice && (
            <div
              role="status"
              className={`print-hide flex items-start justify-between gap-3 p-4 rounded-xl border text-sm ${
                notice.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-rose-50 border-rose-200 text-rose-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {notice.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                )}
                <span>{notice.text}</span>
              </div>
              <button
                type="button"
                onClick={() => setNotice(null)}
                className="p-0.5 opacity-70 hover:opacity-100"
                aria-label="Tutup notifikasi"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {activeBannerError && (
            <div
              role="alert"
              className="print-hide bg-white border border-rose-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-rose-700 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-slate-900">Gagal Memuat Data</p>
                  <p className="mt-0.5 text-sm text-slate-600">{activeBannerError}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => void loadData()}
                className="h-9 px-4 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 whitespace-nowrap shrink-0"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Coba Lagi</span>
              </button>
            </div>
          )}

          {/* ================= TAB CONTENTS ================= */}

          {/* SHARED: Pengaturan Akun */}
          {activeTab === 'account-settings' && <AccountSettingsView />}

          {/* 1A. ADMIN: Manajemen Akun Aktor */}
          {isAdmin && activeTab === 'admin-users' && (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <p className="text-xs text-slate-500">Total Akun</p>
                  <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-slate-900">
                    {adminUsers.length}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <p className="text-xs text-slate-500">Menunggu (PENDING)</p>
                  <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-amber-700">
                    {userStatusCounts.PENDING || 0}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <p className="text-xs text-slate-500">Disetujui</p>
                  <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-emerald-800">
                    {userStatusCounts.APPROVED || 0}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <p className="text-xs text-slate-500">Ditolak</p>
                  <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-rose-700">
                    {userStatusCounts.REJECTED || 0}
                  </p>
                </div>
              </div>

              <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
                  <h2 className="text-base font-bold text-slate-900">Daftar Akun Organisasi</h2>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">
                    {adminUsers.length} akun
                  </span>
                </div>

                {loading ? (
                  <div className="p-6 space-y-3 animate-pulse">
                    {[1, 2, 3, 4].map((row) => (
                      <div key={row} className="h-12 bg-slate-100 rounded-lg" />
                    ))}
                  </div>
                ) : adminUsers.length === 0 ? (
                  <div className="p-12 text-center">
                    <Users className="w-8 h-8 text-slate-300 mx-auto mb-3" aria-hidden="true" />
                    <p className="text-sm font-semibold text-slate-700">Belum ada data pengguna</p>
                    <p className="mt-1 text-xs text-slate-500">
                      Akun baru yang mendaftar melalui halaman registrasi akan tampil di sini.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                          <th className="py-3 px-5">Nama</th>
                          <th className="py-3 px-4">Email</th>
                          <th className="py-3 px-4">Organisasi</th>
                          <th className="py-3 px-4">Peran</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-5 text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {adminUsers.map((rowUser) => {
                          const isBusy = updatingUserId === rowUser.id;
                          return (
                            <tr key={rowUser.id} className="hover:bg-slate-50/80 transition-colors">
                              <td className="py-3.5 px-5 font-semibold text-slate-900 whitespace-nowrap">
                                {rowUser.name}
                              </td>
                              <td className="py-3.5 px-4 font-mono text-xs text-slate-600 whitespace-nowrap">
                                {rowUser.email}
                              </td>
                              <td className="py-3.5 px-4 text-slate-700 whitespace-nowrap">
                                {rowUser.organization}
                              </td>
                              <td className="py-3.5 px-4 font-mono text-xs font-semibold text-emerald-900 whitespace-nowrap">
                                {rowUser.role}
                              </td>
                              <td className="py-3.5 px-4 whitespace-nowrap">
                                <AccountStatusBadge status={rowUser.status} />
                              </td>
                              <td className="py-3.5 px-5 whitespace-nowrap">
                                <div className="flex items-center justify-end gap-2">
                                  <button
                                    type="button"
                                    disabled={isBusy || rowUser.status === 'APPROVED'}
                                    onClick={() => void handleUpdateUserStatus(rowUser, 'APPROVED')}
                                    className="h-8 px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-emerald-900 rounded-md hover:bg-emerald-800 disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
                                  >
                                    {isBusy ? (
                                      <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                                    ) : (
                                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                    )}
                                    <span>Approve</span>
                                  </button>
                                  <button
                                    type="button"
                                    disabled={isBusy || rowUser.status === 'REJECTED'}
                                    onClick={() => void handleUpdateUserStatus(rowUser, 'REJECTED')}
                                    className="h-8 px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-rose-800 bg-rose-50 border border-rose-200 rounded-md hover:bg-rose-100 disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
                                  >
                                    {isBusy ? (
                                      <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                                    ) : (
                                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                                    )}
                                    <span>Reject</span>
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </>
          )}

          {/* 1B. ADMIN: Monitoring Semua Batch + Peta Sebaran */}
          {isAdmin && activeTab === 'admin-monitor' && (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <p className="text-xs text-slate-500">Total Batch</p>
                  <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-slate-900">
                    {passports.length}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <p className="text-xs text-slate-500">DRAFT / SUBMITTED</p>
                  <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-slate-700">
                    {(statusCounts.DRAFT || 0) + (statusCounts.SUBMITTED || 0)}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <p className="text-xs text-slate-500">CERTIFIED</p>
                  <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-emerald-800">
                    {statusCounts.CERTIFIED || 0}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <p className="text-xs text-slate-500">DISTRIBUTED</p>
                  <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-amber-700">
                    {statusCounts.DISTRIBUTED || 0}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4 col-span-2 lg:col-span-1">
                  <p className="text-xs text-slate-500">PLANTED</p>
                  <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-emerald-950">
                    {statusCounts.PLANTED || 0}
                  </p>
                </div>
              </div>

              <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      Peta Sebaran Bibit Tertanam
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Visualisasi seluruh titik koordinat GPS dari unit bibit yang telah ditanam.
                    </p>
                  </div>
                  <span className="text-xs font-mono font-semibold text-emerald-900 tabular-nums">
                    {plantedMapMarkers.length} lokasi terpetakan
                  </span>
                </div>
                <InteractiveMap
                  markers={plantedMapMarkers}
                  heightClass="h-[340px]"
                  focusedId={adminFocusedBatchId}
                  emptyMessage="Belum ada unit bibit berstatus PLANTED yang memiliki koordinat GPS."
                />
              </section>

              {renderBatchTable({
                items: passports,
                emptyTitle: 'Belum ada Digital Passport tercatat',
                emptySubtitle: 'Batch bibit yang didaftarkan produsen akan terpantau di tabel ini.',
                showStatusFilter: true,
                actionMode: 'admin-monitor',
              })}
            </>
          )}

          {/* 2A. PRODUSEN: Batch Pembibitan (Sub-filter: Batch Milik Saya vs Buku Besar Jaringan) */}
          {user.role === 'PRODUSEN' && activeTab === 'produsen-batches' && (
            <div className="space-y-4">
              <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 border border-slate-200 rounded-xl">
                <button
                  type="button"
                  onClick={() => {
                    setProducerView('mine');
                    setStatusFilter('ALL');
                  }}
                  className={`h-9 px-4 inline-flex items-center gap-2 text-xs font-semibold rounded-lg transition-colors ${
                    producerView === 'mine'
                      ? 'bg-emerald-900 text-white shadow-sm'
                      : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  <Sprout className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Batch Milik Saya</span>
                  <span
                    className={`px-1.5 py-0.5 text-[11px] font-mono rounded tabular-nums ${
                      producerView === 'mine'
                        ? 'bg-emerald-800 text-emerald-100'
                        : 'bg-white text-slate-600'
                    }`}
                  >
                    {producerOwnedBatches.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setProducerView('ledger');
                    setStatusFilter('ALL');
                  }}
                  className={`h-9 px-4 inline-flex items-center gap-2 text-xs font-semibold rounded-lg transition-colors ${
                    producerView === 'ledger'
                      ? 'bg-emerald-900 text-white shadow-sm'
                      : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Buku Besar Jaringan (Semua PT)</span>
                  <span
                    className={`px-1.5 py-0.5 text-[11px] font-mono rounded tabular-nums ${
                      producerView === 'ledger'
                        ? 'bg-emerald-800 text-emerald-100'
                        : 'bg-white text-slate-600'
                    }`}
                  >
                    {passports.length}
                  </span>
                </button>
              </div>

              {producerView === 'mine' ? (
                <>
                  <div className="px-4 py-3 bg-emerald-50/70 border border-emerald-200 rounded-xl text-xs text-slate-700">
                    Menampilkan batch milik akun{' '}
                    <span className="font-semibold text-emerald-950">
                      {formatReceiverIdentity(user)}
                    </span>
                    . Anda hanya dapat mengelola bibit dan melakukan transfer untuk batch milik
                    Anda sendiri.
                  </div>
                  {renderBatchTable({
                    items: producerOwnedBatches,
                    emptyTitle: 'Belum ada batch pembibitan milik akun Anda',
                    emptySubtitle:
                      'Gunakan tab Registrasi Batch Baru untuk mendaftarkan batch pertama Anda.',
                    showStatusFilter: true,
                    actionMode: 'produsen',
                    emptyAction: (
                      <button
                        type="button"
                        onClick={() => handleTabSelect('produsen-register')}
                        className="h-9 px-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                        <span>Registrasi Batch Baru</span>
                      </button>
                    ),
                  })}
                </>
              ) : (
                <>
                  <div className="px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-xs text-slate-700 flex items-start gap-2.5">
                    <Eye className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>
                      Mode baca <span className="font-semibold text-slate-900">(Read-Only)</span>{' '}
                      Shared Ledger menampilkan seluruh batch dari semua produsen sebagai bukti
                      transparansi blockchain. Aksi kelola dan transfer disembunyikan pada tampilan
                      ini.
                    </span>
                  </div>
                  {renderBatchTable({
                    items: passports,
                    emptyTitle: 'Belum ada catatan batch di jaringan blockchain',
                    emptySubtitle:
                      'Seluruh batch dari berbagai produsen akan tampil di buku besar ini secara transparan.',
                    showStatusFilter: true,
                    actionMode: 'ledger',
                  })}
                </>
              )}
            </div>
          )}

          {/* 2B. PRODUSEN: Registrasi Batch Baru */}
          {user.role === 'PRODUSEN' && activeTab === 'produsen-register' && (
            <RegisterBatchView token={token} onSuccess={handleProducerRegisterSuccess} />
          )}

          {/* 2C. PRODUSEN: Cetak QR Code */}
          {user.role === 'PRODUSEN' && activeTab === 'produsen-qr' && (
            <QrStickersView passports={passports} />
          )}

          {/* 3A. REGULATOR: Antrean Sertifikasi Per-Bibit */}
          {user.role === 'REGULATOR' && activeTab === 'regulator-queue' && (
            <RegulatorQueueView
              token={token}
              passports={passports}
              onSuccess={handleBatchActionSuccess}
            />
          )}

          {/* 3B. REGULATOR: Arsip Tersertifikasi */}
          {user.role === 'REGULATOR' && activeTab === 'regulator-archive' &&
            renderBatchTable({
              items: passports.filter((p) =>
                hasSeedWithStatus(p, ['CERTIFIED', 'DISTRIBUTED', 'PLANTED', 'REJECTED'])
              ),
              emptyTitle: 'Belum ada batch tersertifikasi',
              emptySubtitle:
                'Batch yang memuat bibit tersertifikasi atau telah diperiksa akan muncul di arsip ini.',
              showStatusFilter: true,
              statusOptions: ['ALL', 'CERTIFIED', 'REJECTED', 'DISTRIBUTED', 'PLANTED'],
              actionMode: 'readonly',
            })}

          {/* 4A. DISTRIBUTOR: Stok Siap Distribusi (Hanya bibit DISTRIBUTED milik akun login) */}
          {user.role === 'DISTRIBUTOR' && activeTab === 'distributor-stock' && (
            <div className="space-y-4">
              <div className="px-4 py-3 bg-emerald-50/70 border border-emerald-200 rounded-xl text-xs text-slate-700">
                Menampilkan batch yang memuat unit bibit berstatus{' '}
                <span className="font-mono font-semibold text-emerald-900">DISTRIBUTED</span> milik
                akun <span className="font-semibold text-slate-900">{formatReceiverIdentity(user)}</span>.
              </div>
              {renderBatchTable({
                items: passports.filter((batch) => {
                  const seeds = batch.seeds ?? [];
                  if (seeds.length > 0) {
                    return seeds.some(
                      (s) =>
                        s.status?.toUpperCase() === 'DISTRIBUTED' &&
                        isOwnedByUser(s.currentOwner, user)
                    );
                  }
                  return (
                    batch.currentStatus?.toUpperCase() === 'DISTRIBUTED' &&
                    isOwnedByUser(batch.currentOwner, user)
                  );
                }),
                emptyTitle: 'Belum ada stok siap distribusi milik akun Anda',
                emptySubtitle: `Tunggu hingga Produsen mentransfer bibit tersertifikasi ke akun ${formatReceiverIdentity(user)}.`,
                showStatusFilter: false,
                actionMode: 'distributor',
              })}
            </div>
          )}

          {/* 4B. DISTRIBUTOR: Log Pengiriman */}
          {user.role === 'DISTRIBUTOR' && activeTab === 'distributor-history' && (
            <DistributionHistoryView passports={passports} />
          )}

          {/* 4C. DISTRIBUTOR: Buku Besar Jaringan (Read-Only) */}
          {user.role === 'DISTRIBUTOR' && activeTab === 'distributor-ledger' && (
            <div className="space-y-4">
              <div className="px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-xs text-slate-700 flex items-start gap-2.5">
                <Eye className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  Mode baca <span className="font-semibold text-slate-900">(Read-Only)</span>{' '}
                  menampilkan riwayat seluruh batch di jaringan blockchain tanpa tombol aksi ubah
                  data.
                </span>
              </div>
              {renderBatchTable({
                items: passports,
                emptyTitle: 'Belum ada catatan batch di jaringan blockchain',
                emptySubtitle: 'Seluruh batch dan transaksi di jaringan akan tampil di sini.',
                showStatusFilter: true,
                actionMode: 'ledger',
              })}
            </div>
          )}

          {/* 5A. FARMER: Catat Penanaman & GPS */}
          {user.role === 'FARMER' && activeTab === 'farmer-plant' && (
            <PlantingFormView
              token={token}
              user={user}
              passports={passports}
              onSuccess={handleFarmerPlantSuccess}
            />
          )}

          {/* 5B. FARMER: Peta & Lahan Tertanam */}
          {user.role === 'FARMER' && activeTab === 'farmer-lands' && (
            <PlantedLandsView user={user} passports={passports} />
          )}

          {/* 5C. FARMER: Buku Besar Jaringan (Read-Only) */}
          {user.role === 'FARMER' && activeTab === 'farmer-ledger' && (
            <div className="space-y-4">
              <div className="px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-xs text-slate-700 flex items-start gap-2.5">
                <Eye className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  Mode baca <span className="font-semibold text-slate-900">(Read-Only)</span>{' '}
                  menampilkan riwayat seluruh batch di jaringan blockchain tanpa tombol aksi ubah
                  data.
                </span>
              </div>
              {renderBatchTable({
                items: passports,
                emptyTitle: 'Belum ada catatan batch di jaringan blockchain',
                emptySubtitle: 'Seluruh batch dan transaksi di jaringan akan tampil di sini.',
                showStatusFilter: true,
                actionMode: 'ledger',
              })}
            </div>
          )}
        </main>
      </div>

      {/* Per-Seed Inspection & Submission Modal */}
      <BatchSeedsModal
        passport={seedsModalTarget}
        token={token}
        user={user}
        mode={
          user.role === 'PRODUSEN' &&
          activeTab === 'produsen-batches' &&
          producerView === 'mine' &&
          Boolean(
            seedsModalTarget &&
              isOwnedByUser(seedsModalTarget.producerName || seedsModalTarget.currentOwner, user)
          )
            ? 'produsen'
            : 'readonly'
        }
        onClose={() => setSeedsModalTarget(null)}
        onSuccess={handleBatchActionSuccess}
        onRequestTransfer={(batch) => setTransferTarget(batch)}
      />

      {/* Per-Seed Transfer Modal */}
      <TransferModal
        passport={transferTarget}
        token={token}
        user={user}
        onClose={() => setTransferTarget(null)}
        onSuccess={handleBatchActionSuccess}
      />
    </div>
  );
}
