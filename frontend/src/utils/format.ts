import type { UserRole } from '../types';

export function formatDateId(value?: string): string {
  if (!value) return '-';
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}

export function formatDateTimeId(value?: string): string {
  if (!value) return '-';
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(parsed);
}

export function formatNumberId(value?: number): string {
  if (typeof value !== 'number' || Number.isNaN(value)) return '0';
  return new Intl.NumberFormat('id-ID').format(value);
}

export const ROLE_LABELS: Record<UserRole, string> = {
  ADMIN: 'Admin Sistem',
  PRODUSEN: 'Produsen Benih',
  REGULATOR: 'Regulator',
  DISTRIBUTOR: 'Distributor',
  FARMER: 'Petani / Pekebun',
};

export const ROLE_DESCRIPTIONS: Record<Exclude<UserRole, 'ADMIN'>, string> = {
  PRODUSEN: 'Mendaftarkan batch bibit unggul dari pembibitan dan memulai distribusi.',
  REGULATOR: 'Memverifikasi kelayakan mutu dan menerbitkan persetujuan sertifikat.',
  DISTRIBUTOR: 'Menerima dan meneruskan kepemilikan batch bibit ke rantai berikutnya.',
  FARMER: 'Mencatat lokasi penanaman aktual lengkap dengan koordinat GPS lahan.',
};

export function getRoleLabel(role?: string): string {
  if (!role) return '-';
  return ROLE_LABELS[role as UserRole] ?? role;
}
