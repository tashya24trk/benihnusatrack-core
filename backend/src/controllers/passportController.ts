import { Request, Response } from 'express';
import QRCode from 'qrcode';
import { getContract } from '../services/fabricService';
import { AuthRequest } from '../middlewares/authMiddleware';

const utf8Decoder = new TextDecoder();

// 1. PRODUSEN: Registrasi Batch Baru (Auto-Generate Kode Batch & Unit Bibit)
export async function registerBatch(req: AuthRequest, res: Response): Promise<void> {
    try {
        const { seedVariety, nurseryDate, qualityNotes, quantity } = req.body;
        const producerName = `${req.user!.organization} (${req.user!.name})`;
        const timestamp = new Date().toISOString();

        const contract = await getContract();

        // Hitung jumlah batch yang ada untuk auto-generate kode unik (BATCH-2026-001, 002, dst.)
        const allBytes = await contract.evaluateTransaction('GetAllPassports');
        const allPassports = JSON.parse(utf8Decoder.decode(allBytes));
        const nextNum = String(allPassports.length + 1).padStart(3, '0');
        const batchId = `BATCH-2026-${nextNum}`;

        const resultBytes = await contract.submitTransaction(
            'RegisterSeedBatch',
            batchId,
            seedVariety,
            nurseryDate,
            qualityNotes,
            String(quantity),
            producerName,
            timestamp
        );

        const passport = JSON.parse(utf8Decoder.decode(resultBytes));
        res.status(201).json({
            message: `Batch ${batchId} berhasil dibuat dengan ${quantity} unit bibit (${batchId}-1 s/d ${batchId}-${quantity}).`,
            data: passport
        });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
}

// 2. PRODUSEN: Ajukan Bibit Terpilih ke Regulator
export async function submitForCertification(req: AuthRequest, res: Response): Promise<void> {
    try {
        const { batchId } = req.params;
        const { seedIds } = req.body; // Array string: ["BATCH-2026-002-1", "BATCH-2026-002-2"]
        const producerName = `${req.user!.organization} (${req.user!.name})`;
        const timestamp = new Date().toISOString();

        const contract = await getContract();
        const resultBytes = await contract.submitTransaction(
            'SubmitSeedsForCertification',
            batchId,
            JSON.stringify(seedIds),
            producerName,
            timestamp
        );

        const passport = JSON.parse(utf8Decoder.decode(resultBytes));
        res.json({
            message: `${seedIds.length} bibit berhasil diajukan ke Regulator.`,
            data: passport
        });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
}

// 3. REGULATOR: Sertifikasi Per Bibit & Terbitkan Nomor Sertifikat
export async function certifySeeds(req: AuthRequest, res: Response): Promise<void> {
    try {
        const { batchId } = req.params;
        const { seedIds, certificationNumber, decision, notes } = req.body;
        const regulatorName = `${req.user!.organization} (${req.user!.name})`;
        const timestamp = new Date().toISOString();

        const contract = await getContract();
        const resultBytes = await contract.submitTransaction(
            'CertifySeeds',
            batchId,
            JSON.stringify(seedIds),
            certificationNumber || '',
            decision || 'CERTIFIED',
            regulatorName,
            notes || 'Telah diverifikasi oleh Regulator.',
            timestamp
        );

        const passport = JSON.parse(utf8Decoder.decode(resultBytes));
        res.json({
            message: `Proses verifikasi untuk ${seedIds.length} bibit berhasil dicatat.`,
            data: passport
        });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
}

// 4. PRODUSEN / DISTRIBUTOR: Transfer Bibit Tersertifikasi
export async function transferSeeds(req: AuthRequest, res: Response): Promise<void> {
    try {
        const { batchId } = req.params;
        const { seedIds, receiverName, receiverRole } = req.body;
        const senderName = `${req.user!.organization} (${req.user!.name})`;
        const timestamp = new Date().toISOString();

        const contract = await getContract();
        const resultBytes = await contract.submitTransaction(
            'TransferSeeds',
            batchId,
            JSON.stringify(seedIds),
            senderName,
            receiverName,
            receiverRole || 'DISTRIBUTOR',
            timestamp
        );

        const passport = JSON.parse(utf8Decoder.decode(resultBytes));
        res.json({
            message: `${seedIds.length} bibit berhasil ditransfer ke ${receiverName}.`,
            data: passport
        });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
}

// 5. FARMER: Catat Penanaman & Geo-tagging Per Bibit
export async function recordPlanting(req: AuthRequest, res: Response): Promise<void> {
    try {
        const { batchId } = req.params;
        const { seedIds, latitude, longitude, landId } = req.body;
        const farmerName = `${req.user!.name} (${req.user!.organization})`;
        const timestamp = new Date().toISOString();

        const contract = await getContract();
        const resultBytes = await contract.submitTransaction(
            'RecordPlanting',
            batchId,
            JSON.stringify(seedIds),
            farmerName,
            String(latitude),
            String(longitude),
            landId,
            timestamp
        );

        const passport = JSON.parse(utf8Decoder.decode(resultBytes));
        res.json({
            message: `${seedIds.length} bibit berhasil dicatat penanamannya di lahan ${landId}.`,
            data: passport
        });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
}

// 6. PUBLIK / AUDITOR: Baca 1 Digital Passport (Bisa pakai BATCH-2026-002 atau BATCH-2026-002-1)
export async function getPassportById(req: Request, res: Response): Promise<void> {
    try {
        const rawId = req.params.batchId;
        // Jika yang di-scan adalah kode per bibit (misal BATCH-2026-002-1), ekstrak batchId induknya
        const parts = rawId.split('-');
        const batchId = parts.length > 3 ? parts.slice(0, 3).join('-') : rawId;
        const targetSeedId = parts.length > 3 ? rawId : null;

        const contract = await getContract();
        const resultBytes = await contract.evaluateTransaction('GetDigitalPassport', batchId);
        const passport = JSON.parse(utf8Decoder.decode(resultBytes));

        const publicUrl = `${process.env.FRONTEND_URL}/passport/${rawId}`;
        const qrCodeDataUrl = await QRCode.toDataURL(publicUrl);

        res.json({
            data: passport,
            targetSeedId,
            qrCode: qrCodeDataUrl,
            publicUrl
        });
    } catch (error: any) {
        res.status(404).json({ message: error.message });
    }
}

// 7. SEMUA AKTOR TERDAFTAR: Ambil Semua Daftar Batch
export async function getAllPassports(req: Request, res: Response): Promise<void> {
    try {
        const contract = await getContract();
        const resultBytes = await contract.evaluateTransaction('GetAllPassports');
        const passports = JSON.parse(utf8Decoder.decode(resultBytes));
        res.json(passports);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
}
