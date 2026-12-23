
import {
    Context,
    Contract,
    Info,
    Returns,
    Transaction
} from 'fabric-contract-api';

import {
    SeedPassport,
    SeedUnit
} from '../models/seedPassport';

@Info({
    title: 'BenihNusaContract',
    description: 'Smart Contract Sertifikasi Per-Bibit & Traceability Sawit'
})
export class BenihNusaContract extends Contract {

    // =====================================================
    // 1. PRODUSEN: Registrasi Batch Bibit Baru
    // =====================================================

    @Transaction()
    public async RegisterSeedBatch(
        ctx: Context,
        batchId: string,
        seedVariety: string,
        nurseryDate: string,
        qualityNotes: string,
        quantity: string,
        producerName: string,
        timestamp: string
    ): Promise<string> {

        const exists = await this.AssetExists(ctx, batchId);

        if (exists) {
            throw new Error(`Batch bibit ${batchId} sudah terdaftar.`);
        }

        const qty = Number(quantity);

        if (qty < 1 || qty > 500) {
            throw new Error(
                'Jumlah bibit per batch harus antara 1 hingga 500 unit.'
            );
        }

        const seeds: SeedUnit[] = [];

        for (let i = 1; i <= qty; i++) {
            seeds.push({
                seedId: `${batchId}-${i}`,
                status: 'DRAFT',
                currentOwner: producerName
            });
        }

        const passport: SeedPassport = {
            docType: 'seedPassport',
            batchId,
            seedVariety,
            nurseryDate,
            qualityNotes,
            initialQuantity: qty,
            producerName,
            seeds,
            history: [
                {
                    actorId: producerName,
                    actorRole: 'PRODUSEN',
                    action: `Registrasi Batch (${qty} unit bibit dibuat: ${batchId}-1 s/d ${batchId}-${qty})`,
                    quantity: qty,
                    timestamp
                }
            ]
        };

        await ctx.stub.putState(
            batchId,
            Buffer.from(JSON.stringify(passport))
        );

        return JSON.stringify(passport);
    }

    // =====================================================
    // 2. PRODUSEN: Pengajuan Bibit untuk Sertifikasi
    // =====================================================

    @Transaction()
    public async SubmitSeedsForCertification(
        ctx: Context,
        batchId: string,
        seedIdsJson: string,
        producerName: string,
        timestamp: string
    ): Promise<string> {

        const passportStr = await this.GetDigitalPassport(ctx, batchId);
        const passport: SeedPassport = JSON.parse(passportStr);
        const targetIds: string[] = JSON.parse(seedIdsJson);

        let updatedCount = 0;

        passport.seeds = passport.seeds.map(seed => {
            if (
                targetIds.includes(seed.seedId) &&
                (seed.status === 'DRAFT' || seed.status === 'REJECTED')
            ) {
                updatedCount++;

                return {
                    ...seed,
                    status: 'SUBMITTED'
                };
            }

            return seed;
        });

        if (updatedCount === 0) {
            throw new Error(
                'Tidak ada bibit berstatus DRAFT/REJECTED yang valid untuk diajukan.'
            );
        }

        passport.history.push({
            actorId: producerName,
            actorRole: 'PRODUSEN',
            action: `Mengajukan ${updatedCount} bibit untuk sertifikasi ke Regulator`,
            seedIds: targetIds,
            quantity: updatedCount,
            timestamp
        });

        await ctx.stub.putState(
            batchId,
            Buffer.from(JSON.stringify(passport))
        );

        return JSON.stringify(passport);
    }

    // =====================================================
    // 3. REGULATOR: Sertifikasi Per Bibit
    // =====================================================

    @Transaction()
    public async CertifySeeds(
        ctx: Context,
        batchId: string,
        seedIdsJson: string,
        certificationNumber: string,
        decision: string,
        regulatorName: string,
        notes: string,
        timestamp: string
    ): Promise<string> {

        const passportStr = await this.GetDigitalPassport(ctx, batchId);
        const passport: SeedPassport = JSON.parse(passportStr);
        const targetIds: string[] = JSON.parse(seedIdsJson);

        let processedCount = 0;

        passport.seeds = passport.seeds.map(seed => {
            if (
                targetIds.includes(seed.seedId) &&
                seed.status === 'SUBMITTED'
            ) {
                processedCount++;

                return {
                    ...seed,
                    status: decision === 'CERTIFIED'
                        ? 'CERTIFIED'
                        : 'REJECTED',
                    certificationNumber: decision === 'CERTIFIED'
                        ? certificationNumber
                        : undefined,
                    regulatorNotes: notes
                };
            }

            return seed;
        });

        if (processedCount === 0) {
            throw new Error(
                'Tidak ada bibit berstatus SUBMITTED yang dipilih.'
            );
        }

        const actionLabel = decision === 'CERTIFIED'
            ? `Sertifikasi Disahkan (No: ${certificationNumber}) untuk ${processedCount} bibit`
            : `Sertifikasi Ditolak untuk ${processedCount} bibit`;

        passport.history.push({
            actorId: regulatorName,
            actorRole: 'REGULATOR',
            action: actionLabel,
            seedIds: targetIds,
            quantity: processedCount,
            timestamp,
            notes
        });

        await ctx.stub.putState(
            batchId,
            Buffer.from(JSON.stringify(passport))
        );

        return JSON.stringify(passport);
    }

    // =====================================================
    // 4. PRODUSEN / DISTRIBUTOR: Transfer Bibit
    // =====================================================

    @Transaction()
    public async TransferSeeds(
        ctx: Context,
        batchId: string,
        seedIdsJson: string,
        senderName: string,
        receiverName: string,
        receiverRole: string,
        timestamp: string
    ): Promise<string> {

        const passportStr = await this.GetDigitalPassport(ctx, batchId);
        const passport: SeedPassport = JSON.parse(passportStr);
        const targetIds: string[] = JSON.parse(seedIdsJson);

        let transferredCount = 0;

        passport.seeds = passport.seeds.map(seed => {
            if (
                targetIds.includes(seed.seedId) &&
                (seed.status === 'CERTIFIED' ||
                    seed.status === 'DISTRIBUTED')
            ) {
                transferredCount++;

                return {
                    ...seed,
                    status: 'DISTRIBUTED',
                    currentOwner: receiverName
                };
            }

            return seed;
        });

        if (transferredCount === 0) {
            throw new Error(
                'Hanya bibit berstatus CERTIFIED/DISTRIBUTED yang dapat ditransfer.'
            );
        }

        passport.history.push({
            actorId: senderName,
            actorRole: receiverRole,
            action: `Distribusi ${transferredCount} bibit ke ${receiverName}`,
            seedIds: targetIds,
            quantity: transferredCount,
            timestamp
        });

        await ctx.stub.putState(
            batchId,
            Buffer.from(JSON.stringify(passport))
        );

        return JSON.stringify(passport);
    }

    // =====================================================
    // 5. FARMER: Pencatatan Penanaman dan Geo-Tagging
    // =====================================================

    @Transaction()
    public async RecordPlanting(
        ctx: Context,
        batchId: string,
        seedIdsJson: string,
        farmerName: string,
        latitude: string,
        longitude: string,
        landId: string,
        timestamp: string
    ): Promise<string> {

        const passportStr = await this.GetDigitalPassport(ctx, batchId);
        const passport: SeedPassport = JSON.parse(passportStr);
        const targetIds: string[] = JSON.parse(seedIdsJson);

        let plantedCount = 0;

        passport.seeds = passport.seeds.map(seed => {
            if (
                targetIds.includes(seed.seedId) &&
                (seed.status === 'DISTRIBUTED' ||
                    seed.status === 'CERTIFIED')
            ) {
                plantedCount++;

                return {
                    ...seed,
                    status: 'PLANTED',
                    currentOwner: farmerName,
                    geoTaggedLocation: {
                        latitude: Number(latitude),
                        longitude: Number(longitude),
                        landId
                    }
                };
            }

            return seed;
        });

        if (plantedCount === 0) {
            throw new Error(
                'Tidak ada bibit valid yang dapat ditanam.'
            );
        }

        passport.history.push({
            actorId: farmerName,
            actorRole: 'FARMER',
            action: `Menanam ${plantedCount} bibit di Lahan ${landId}`,
            seedIds: targetIds,
            quantity: plantedCount,
            location: `${latitude}, ${longitude}`,
            timestamp
        });

        await ctx.stub.putState(
            batchId,
            Buffer.from(JSON.stringify(passport))
        );

        return JSON.stringify(passport);
    }

    // =====================================================
    // 6. QUERY: Mengambil Digital Passport Berdasarkan Batch ID
    // =====================================================

    @Transaction(false)
    @Returns('string')
    public async GetDigitalPassport(
        ctx: Context,
        batchId: string
    ): Promise<string> {

        const assetJSON = await ctx.stub.getState(batchId);

        if (!assetJSON || assetJSON.length === 0) {
            throw new Error(
                `Digital Passport untuk batch ${batchId} tidak ditemukan.`
            );
        }

        return assetJSON.toString();
    }

    // =====================================================
    // 7. QUERY: Mengambil Semua Digital Passport
    // =====================================================

    @Transaction(false)
    @Returns('string')
    public async GetAllPassports(
        ctx: Context
    ): Promise<string> {

        const queryString = JSON.stringify({
            selector: {
                docType: 'seedPassport'
            }
        });

        const iterator = await ctx.stub.getQueryResult(queryString);
        const results: SeedPassport[] = [];

        let result = await iterator.next();

        while (!result.done) {
            const strValue = Buffer.from(
                result.value.value.toString()
            ).toString('utf8');

            try {
                results.push(JSON.parse(strValue));
            } catch (err) {
                results.push(strValue as any);
            }

            result = await iterator.next();
        }

        return JSON.stringify(results);
    }

    // =====================================================
    // 8. HELPER: Memeriksa Keberadaan Asset
    // =====================================================

    @Transaction(false)
    @Returns('boolean')
    public async AssetExists(
        ctx: Context,
        batchId: string
    ): Promise<boolean> {

        const assetJSON = await ctx.stub.getState(batchId);

        return Boolean(assetJSON && assetJSON.length > 0);
    }
}
