export type UserRole = 'ADMIN' | 'PRODUSEN' | 'REGULATOR' | 'DISTRIBUTOR' | 'FARMER';
export type RegisterableRole = 'PRODUSEN' | 'REGULATOR' | 'DISTRIBUTOR' | 'FARMER';
export type AccountStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export type SeedStatus =
  | 'DRAFT'
  | 'SUBMITTED'
  | 'CERTIFIED'
  | 'REJECTED'
  | 'DISTRIBUTED'
  | 'PLANTED';

export type BatchStatus =
  | 'DRAFT'
  | 'SUBMITTED'
  | 'REGISTERED'
  | 'CERTIFIED'
  | 'REJECTED'
  | 'DISTRIBUTED'
  | 'PLANTED';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  organization: string;
  status?: AccountStatus;
  createdAt?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
  message?: string;
}

export interface GeoTaggedLocation {
  latitude: number | string;
  longitude: number | string;
  landId: string;
}

export interface SeedUnit {
  seedId: string;
  status: SeedStatus | string;
  certificationNumber?: string;
  currentOwner?: string;
  geoTaggedLocation?: GeoTaggedLocation;
  notes?: string;
  updatedAt?: string;
}

export interface HistoryEntry {
  actorId: string;
  actorRole: string;
  action: string;
  quantity?: number;
  location?: string;
  timestamp: string;
  notes?: string;
  seedIds?: string[];
}

export interface Passport {
  batchId: string;
  seedVariety: string;
  nurseryDate: string;
  certificationNumber?: string;
  qualityNotes: string;
  initialQuantity: number;
  currentQuantity: number;
  producerName?: string;
  currentOwner: string;
  currentStatus: BatchStatus | string;
  geoTaggedLocation?: GeoTaggedLocation;
  seeds?: SeedUnit[];
  history: HistoryEntry[];
}

export interface PassportDetailResponse {
  data: Passport;
  qrCode: string;
  publicUrl?: string;
  highlightedSeed?: SeedUnit;
  seed?: SeedUnit;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role: RegisterableRole;
  organization: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface CreatePassportPayload {
  seedVariety: string;
  nurseryDate: string;
  qualityNotes: string;
  quantity: number;
}

export interface SubmitSeedsPayload {
  seedIds: string[];
  regulatorId?: string;
  regulatorName?: string;
}

export interface CertifyPayload {
  seedIds: string[];
  certificationNumber: string;
  decision: 'CERTIFIED' | 'REJECTED';
  notes: string;
}

export interface TransferPayload {
  seedIds: string[];
  receiverName: string;
  receiverRole: string;
}

export interface PlantPayload {
  seedIds: string[];
  latitude: number;
  longitude: number;
  landId: string;
}

export const OFFICIAL_SEED_VARIETIES = [
  'DxP PPKS 540',
  'DxP Yangambi',
  'DxP Simalungun',
  'DxP Marihat',
  'DxP Dumpy',
  'DxP Topaz',
  'DxP Socfindo',
  'DxP Sriwijaya',
] as const;
