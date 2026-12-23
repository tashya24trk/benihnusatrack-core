import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { getDb } from './config/database';
import { getContract } from './services/fabricService';
import apiRoutes from './routes/apiRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// ==========================================
// 1. Middlewares
// ==========================================
app.use(cors());
app.use(express.json());

// ==========================================
// 2. Routes
// ==========================================
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        service: 'BenihNusa Track API'
    });
});

app.use('/api', apiRoutes);

// ==========================================
// 3. Server Initialization
// ==========================================
async function bootstrap(): Promise<void> {
    try {
        await getDb();
        console.log('SQLite Database initialized.');

        await getContract();
        console.log('Connected to Hyperledger Fabric Gateway (benihnusachannel).');

        app.listen(PORT, () => {
            console.log(`Backend server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

bootstrap();
