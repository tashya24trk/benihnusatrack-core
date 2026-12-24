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
import { useLanguage } from '../context/LanguageContext';
import type { AccountStatus } from '../types';

const BATCH_STATUS_CONFIG: Record<
  string,
  { className: string; Icon: typeof Clock }
> = {
  DRAFT: {
    className: 'bg-slate-100 text-slate-700 border-slate-300',
    Icon: FilePenLine,
  },
  SUBMITTED: {
    className: 'bg-sky-50 text-sky-900 border-sky-300',
    Icon: Send,
  },
  REGISTERED: {
    className: 'bg-slate-100 text-slate-800 border-slate-300',
    Icon: FileCheck2,
  },
  CERTIFIED: {
    className: 'bg-emerald-50 text-emerald-900 border-emerald-300',
    Icon: CheckCircle2,
  },
  REJECTED: {
    className: 'bg-rose-50 text-rose-900 border-rose-300',
    Icon: XCircle,
  },
  DISTRIBUTED: {
    className: 'bg-amber-50 text-amber-900 border-amber-300',
    Icon: Truck,
  },
  PLANTED: {
    className: 'bg-emerald-900 text-white border-emerald-900',
    Icon: Sprout,
  },
};

export function BatchStatusBadge({ status }: { status?: string }) {
  const { getStatusLabel } = useLanguage();
  const key = status?.toUpperCase() || 'DRAFT';
  const config = BATCH_STATUS_CONFIG[key] ?? {
    className: 'bg-slate-100 text-slate-700 border-slate-300',
    Icon: Clock,
  };
  const { Icon } = config;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono font-semibold tracking-wide border rounded-md whitespace-nowrap shrink-0 ${config.className}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{getStatusLabel(key)}</span>
    </span>
  );
}

const ACCOUNT_STATUS_CONFIG: Record<
  AccountStatus,
  { className: string; Icon: typeof Clock }
> = {
  PENDING: {
    className: 'bg-amber-50 text-amber-900 border-amber-300',
    Icon: Clock,
  },
  APPROVED: {
    className: 'bg-emerald-50 text-emerald-900 border-emerald-300',
    Icon: CheckCircle2,
  },
  REJECTED: {
    className: 'bg-rose-50 text-rose-900 border-rose-300',
    Icon: XCircle,
  },
};

export function AccountStatusBadge({ status }: { status?: string }) {
  const { getAccountStatusLabel } = useLanguage();
  const key = (status?.toUpperCase() || 'PENDING') as AccountStatus;
  const config = ACCOUNT_STATUS_CONFIG[key] ?? ACCOUNT_STATUS_CONFIG.PENDING;
  const { Icon } = config;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border rounded-md whitespace-nowrap shrink-0 ${config.className}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{getAccountStatusLabel(key)}</span>
    </span>
  );
}
