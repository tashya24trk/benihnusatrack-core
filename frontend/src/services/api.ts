import { API_URL } from '../config/api';
import type {
  AccountStatus,
  AuthResponse,
  CertifyPayload,
  CreatePassportPayload,
  LoginPayload,
  Passport,
  PassportDetailResponse,
  PlantPayload,
  RegisterPayload,
  SubmitSeedsPayload,
  TransferPayload,
  User,
} from '../types';

export class ApiError extends Error {
  status?: number;
  isNetworkError: boolean;

  constructor(message: string, options?: { status?: number; isNetworkError?: boolean }) {
    super(message);
    this.name = 'ApiError';
    this.status = options?.status;
    this.isNetworkError = options?.isNetworkError ?? false;
  }
}

async function request<T>(path: string, init: RequestInit = {}, token?: string | null): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      headers,
    });
  } catch {
    throw new ApiError(
      `Tidak dapat terhubung ke server backend di ${API_URL}. Pastikan layanan REST API dan CORS sudah aktif.`,
      { isNetworkError: true }
    );
  }

  const rawText = await response.text();
  let payload: unknown = null;
  if (rawText) {
    try {
      payload = JSON.parse(rawText);
    } catch {
      payload = { message: rawText };
    }
  }

  if (!response.ok) {
    const errObj = payload as { message?: string; error?: string } | null;
    const message =
      errObj?.message ||
      errObj?.error ||
      `Permintaan gagal dengan kode status ${response.status}.`;
    throw new ApiError(message, { status: response.status });
  }

  return payload as T;
}

export const api = {
  // Publik: Digital Passport (menerima Batch ID atau Seed ID spesifik)
  getPassportById(id: string): Promise<PassportDetailResponse> {
    return request<PassportDetailResponse>(`/passports/${encodeURIComponent(id.trim())}`);
  },

  // Autentikasi
  register(body: RegisterPayload): Promise<{ message?: string; user?: User }> {
    return request<{ message?: string; user?: User }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(body),
    });
  },

  login(body: LoginPayload): Promise<AuthResponse> {
    return request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(body),
    });
  },

  updateProfile(
    token: string,
    body: { name: string; email: string; organization: string }
  ): Promise<{ token?: string; user?: User; message?: string }> {
    return request<{ token?: string; user?: User; message?: string }>(
      '/auth/profile',
      {
        method: 'PATCH',
        body: JSON.stringify(body),
      },
      token
    );
  },

  updatePassword(
    token: string,
    body: { currentPassword: string; newPassword: string }
  ): Promise<{ message?: string }> {
    return request<{ message?: string }>(
      '/auth/password',
      {
        method: 'PATCH',
        body: JSON.stringify(body),
      },
      token
    );
  },

  // Admin
  async getAdminUsers(token: string): Promise<User[]> {
    const res = await request<User[] | { data?: User[]; users?: User[] }>(
      '/admin/users',
      { method: 'GET' },
      token
    );
    if (Array.isArray(res)) return res;
    if (Array.isArray(res?.data)) return res.data;
    if (Array.isArray(res?.users)) return res.users;
    return [];
  },

  // Daftar akun terdaftar berdasarkan role (REGULATOR, DISTRIBUTOR, FARMER)
  async getUsersByRole(
    token: string,
    role: 'REGULATOR' | 'DISTRIBUTOR' | 'FARMER'
  ): Promise<User[]> {
    const res = await request<User[] | { data?: User[]; users?: User[] }>(
      `/users/role/${encodeURIComponent(role)}`,
      { method: 'GET' },
      token
    );
    if (Array.isArray(res)) return res;
    if (Array.isArray(res?.data)) return res.data;
    if (Array.isArray(res?.users)) return res.users;
    return [];
  },

  updateUserStatus(
    token: string,
    userId: string,
    status: Extract<AccountStatus, 'APPROVED' | 'REJECTED'>
  ): Promise<{ message?: string; user?: User }> {
    return request<{ message?: string; user?: User }>(
      `/admin/users/${encodeURIComponent(userId)}/status`,
      {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      },
      token
    );
  },

  // Traceability & Serialisasi Per-Bibit (Authenticated)
  async getPassports(token: string): Promise<Passport[]> {
    const res = await request<Passport[] | { data?: Passport[] }>(
      '/passports',
      { method: 'GET' },
      token
    );
    if (Array.isArray(res)) return res;
    if (Array.isArray(res?.data)) return res.data;
    return [];
  },

  createPassport(
    token: string,
    body: CreatePassportPayload
  ): Promise<{ data?: Passport; batchId?: string; message?: string }> {
    return request<{ data?: Passport; batchId?: string; message?: string }>(
      '/passports',
      {
        method: 'POST',
        body: JSON.stringify(body),
      },
      token
    );
  },

  submitSeedsForCertification(
    token: string,
    batchId: string,
    body: SubmitSeedsPayload
  ): Promise<{ message?: string; data?: Passport }> {
    return request<{ message?: string; data?: Passport }>(
      `/passports/${encodeURIComponent(batchId)}/submit`,
      {
        method: 'PATCH',
        body: JSON.stringify(body),
      },
      token
    );
  },

  certifyPassport(
    token: string,
    batchId: string,
    body: CertifyPayload
  ): Promise<{ message?: string; data?: Passport }> {
    return request<{ message?: string; data?: Passport }>(
      `/passports/${encodeURIComponent(batchId)}/certify`,
      {
        method: 'PATCH',
        body: JSON.stringify(body),
      },
      token
    );
  },

  transferPassport(
    token: string,
    batchId: string,
    body: TransferPayload
  ): Promise<{ message?: string; data?: Passport }> {
    return request<{ message?: string; data?: Passport }>(
      `/passports/${encodeURIComponent(batchId)}/transfer`,
      {
        method: 'PATCH',
        body: JSON.stringify(body),
      },
      token
    );
  },

  plantPassport(
    token: string,
    batchId: string,
    body: PlantPayload
  ): Promise<{ message?: string; data?: Passport }> {
    return request<{ message?: string; data?: Passport }>(
      `/passports/${encodeURIComponent(batchId)}/plant`,
      {
        method: 'PATCH',
        body: JSON.stringify(body),
      },
      token
    );
  },
};
