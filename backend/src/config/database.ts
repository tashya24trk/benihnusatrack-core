import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';
import bcrypt from 'bcryptjs';

let dbInstance: Database | null = null;

export async function getDb(): Promise<Database> {
    if (dbInstance) return dbInstance;

    dbInstance = await open({
        filename: './benihnusa.sqlite',
        driver: sqlite3.Database
    });

    await dbInstance.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            role TEXT NOT NULL CHECK(role IN ('ADMIN', 'PRODUSEN', 'REGULATOR', 'DISTRIBUTOR', 'FARMER')),
            organization TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'PENDING' CHECK(status IN ('PENDING', 'APPROVED', 'REJECTED')),
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // Buat 1 akun Admin bawaan secara otomatis jika belum ada
    const adminExists = await dbInstance.get('SELECT id FROM users WHERE role = ?', ['ADMIN']);
    if (!adminExists) {
        const hashedPassword = await bcrypt.hash('admin123', 10);
        await dbInstance.run(
            'INSERT INTO users (name, email, password, role, organization, status) VALUES (?, ?, ?, ?, ?, ?)',
            ['Super Admin BenihNusa', 'admin@benihnusa.id', hashedPassword, 'ADMIN', 'BenihNusa Governance', 'APPROVED']
        );
        console.log('Default Admin created: admin@benihnusa.id / admin123');
    }

    return dbInstance;
}
