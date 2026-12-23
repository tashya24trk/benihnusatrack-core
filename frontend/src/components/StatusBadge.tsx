import {
  CheckCircle2,
  Clock,
  FileCheck2,
  FilePenLine,
  Send,
  Sprout,
  Truck,
  XCircle,
} from 'lucide-react';
import type { AccountStatus } from '../types';

const BATCH_STATUS_CONFIG: Record<
  string,
  { label: string; className: string; Icon: typeof Clock }
> = {
  DRAFT: {
    label: 'DRAFT',
    className: 'bg-slate-100 text-slate-700 border-slate-300',
    Icon: FilePenLine,
  },
  SUBMITTED: {
    label: 'SUBMITTED',
    className: 'bg-sky-50 text-sky-900 border-sky-300',
    Icon: Send,
  },
  REGISTERED: {
    label: 'REGISTERED',
    className: 'bg-slate-100 text-slate-800 border-slate-300',
    Icon: FileCheck2,
  },
  CERTIFIED: {
    label: 'CERTIFIED',
    className: 'bg-emerald-50 text-emerald-900 border-emerald-300',
    Icon: CheckCircle2,
  },
  REJECTED: {
    label: 'REJECTED',
    className: 'bg-rose-50 text-rose-900 border-rose-300',
    Icon: XCircle,
  },
  DISTRIBUTED: {
    label: 'DISTRIBUTED',
    className: 'bg-amber-50 text-amber-900 border-amber-300',
    Icon: Truck,
  },
  PLANTED: {
    label: 'PLANTED',
    className: 'bg-emerald-900 text-white border-emerald-900',
    Icon: Sprout,
  },
};

export function BatchStatusBadge({ status }: { status?: string }) {
  const key = status?.toUpperCase() || 'DRAFT';
  const config = BATCH_STATUS_CONFIG[key] ?? {
    label: key,
    className: 'bg-slate-100 text-slate-700 border-slate-300',
    Icon: Clock,
  };
  const { Icon } = config;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono font-semibold tracking-wide border rounded-md whitespace-nowrap shrink-0 ${config.className}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{config.label}</span>
    </span>
  );
}

const ACCOUNT_STATUS_CONFIG: Record<
  AccountStatus,
  { label: string; className: string; Icon: typeof Clock }
> = {
  PENDING: {
    label: 'Menunggu',
    className: 'bg-amber-50 text-amber-900 border-amber-300',
    Icon: Clock,
  },
  APPROVED: {
    label: 'Disetujui',
    className: 'bg-emerald-50 text-emerald-900 border-emerald-300',
    Icon: CheckCircle2,
  },
  REJECTED: {
    label: 'Ditolak',
    className: 'bg-rose-50 text-rose-900 border-rose-300',
    Icon: XCircle,
  },
};

export function AccountStatusBadge({ status }: { status?: string }) {
  const key = (status?.toUpperCase() || 'PENDING') as AccountStatus;
  const config = ACCOUNT_STATUS_CONFIG[key] ?? ACCOUNT_STATUS_CONFIG.PENDING;
  const { Icon } = config;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border rounded-md whitespace-nowrap shrink-0 ${config.className}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{config.label}</span>
    </span>
  );
}
