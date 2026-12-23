export interface HistoryRecord {
    actorId: string;
    actorRole: string;
    action: string;
    seedIds?: string[];
    quantity: number;
    location?: string;
    timestamp: string;
    notes?: string;
}

export interface SeedUnit {
    seedId: string;                 // Contoh: BATCH-2026-002-1
    status: 'DRAFT' | 'SUBMITTED' | 'CERTIFIED' | 'REJECTED' | 'DISTRIBUTED' | 'PLANTED';
    certificationNumber?: string;   // Diisi oleh Regulator saat disahkan
    regulatorNotes?: string;
    currentOwner: string;
    geoTaggedLocation?: {
        latitude: number;
        longitude: number;
        landId: string;
    };
}

export interface SeedPassport {
    docType: string;
    batchId: string;                // Auto-generated: BATCH-2026-XXX
    seedVariety: string;
    nurseryDate: string;
    qualityNotes: string;
    initialQuantity: number;
    producerName: string;
    seeds: SeedUnit[];              // Daftar individual bibit beserta status & sertifikatnya
    history: HistoryRecord[];
}
