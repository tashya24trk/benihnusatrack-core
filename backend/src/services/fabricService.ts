import * as grpc from '@grpc/grpc-js';
import { connect, Contract, Identity, Signer, signers } from '@hyperledger/fabric-gateway';
import * as crypto from 'crypto';
import { promises as fs } from 'fs';
import * as path from 'path';
import dotenv from 'dotenv';

dotenv.config();

let contractInstance: Contract | null = null;

export async function getContract(): Promise<Contract> {
    if (contractInstance) return contractInstance;

    const certPath = process.env.CERT_PATH!;
    const keyDirPath = process.env.KEY_DIR_PATH!;
    const tlsCertPath = process.env.TLS_CERT_PATH!;

    // Baca TLS Certificate Peer
    const tlsRootCert = await fs.readFile(tlsCertPath);
    const tlsCredentials = grpc.credentials.createSsl(tlsRootCert);
    const client = new grpc.Client(process.env.PEER_ENDPOINT!, tlsCredentials, {
        'grpc.ssl_target_name_override': process.env.PEER_HOST_ALIAS!,
    });

    // Baca Identitas Sertifikat X.509
    const credentials = await fs.readFile(certPath);
    const identity: Identity = {
        mspId: process.env.MSP_ID!,
        credentials,
    };

    // Baca Private Key
    const files = await fs.readdir(keyDirPath);
    const keyPath = path.resolve(keyDirPath, files[0]);
    const privateKeyPem = await fs.readFile(keyPath);
    const privateKey = crypto.createPrivateKey(privateKeyPem);
    const signer: Signer = signers.newPrivateKeySigner(privateKey);

    // Hubungkan ke Fabric Gateway
    const gateway = connect({
        client,
        identity,
        signer,
        evaluateOptions: () => ({ deadline: Date.now() + 5000 }),
        endorseOptions: () => ({ deadline: Date.now() + 15000 }),
        submitOptions: () => ({ deadline: Date.now() + 5000 }),
        commitStatusOptions: () => ({ deadline: Date.now() + 60000 }),
    });

    const network = gateway.getNetwork(process.env.CHANNEL_NAME!);
    contractInstance = network.getContract(process.env.CHAINCODE_NAME!);

    return contractInstance;
}
