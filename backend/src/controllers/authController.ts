import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getDb } from '../config/database';
import { AuthRequest } from '../middlewares/authMiddleware';

export async function register(req: Request, res: Response): Promise<void> {
    try {
        const { name, email, password, role, organization } = req.body;
        const allowedRoles = ['PRODUSEN', 'REGULATOR', 'DISTRIBUTOR', 'FARMER'];

        if (!allowedRoles.includes(role)) {
            res.status(400).json({ message: 'Role tidak valid.' });
            return;
        }

        const db = await getDb();
        const existing = await db.get('SELECT id FROM users WHERE email = ?', [email]);
        if (existing) {
            res.status(400).json({ message: 'Email sudah terdaftar.' });
            return;
        }

        const hashed = await bcrypt.hash(password, 10);
        await db.run(
            'INSERT INTO users (name, email, password, role, organization, status) VALUES (?, ?, ?, ?, ?, ?)',
            [name, email, hashed, role, organization, 'PENDING']
        );

        res.status(201).json({
            message: 'Pendaftaran berhasil. Silakan tunggu persetujuan Admin sebelum login.'
        });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
}

export async function login(req: Request, res: Response): Promise<void> {
    try {
        const { email, password } = req.body;
        const db = await getDb();
        const user = await db.get('SELECT * FROM users WHERE email = ?', [email]);

        if (!user || !(await bcrypt.compare(password, user.password))) {
            res.status(401).json({ message: 'Email atau password salah.' });
            return;
        }

        if (user.status !== 'APPROVED') {
            res.status(403).json({
                message: `Akun Anda berstatus ${user.status}. Hubungi Admin untuk aktivasi.`
            });
            return;
        }

        const payload = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            organization: user.organization
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET!, { expiresIn: '24h' });
        res.json({ token, user: payload });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
}

export async function updateProfile(req: AuthRequest, res: Response): Promise<void> {
    try {
        const { name, email, organization } = req.body;
        const userId = req.user!.id;
        const db = await getDb();

        const emailCheck = await db.get('SELECT id FROM users WHERE email = ? AND id != ?', [email, userId]);
        if (emailCheck) {
            res.status(400).json({ message: 'Email sudah digunakan oleh akun lain.' });
            return;
        }

        await db.run(
            'UPDATE users SET name = ?, email = ?, organization = ? WHERE id = ?',
            [name, email, organization, userId]
        );

        const updatedUser = {
            id: userId,
            name,
            email,
            role: req.user!.role,
            organization
        };
        const token = jwt.sign(updatedUser, process.env.JWT_SECRET!, { expiresIn: '24h' });

        res.json({ message: 'Profil akun berhasil diperbarui.', user: updatedUser, token });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
}

export async function changePassword(req: AuthRequest, res: Response): Promise<void> {
    try {
        const { currentPassword, newPassword } = req.body;
        const userId = req.user!.id;
        const db = await getDb();

        const user = await db.get('SELECT * FROM users WHERE id = ?', [userId]);
        if (!user || !(await bcrypt.compare(currentPassword, user.password))) {
            res.status(400).json({ message: 'Password saat ini tidak sesuai.' });
            return;
        }

        const hashed = await bcrypt.hash(newPassword, 10);
        await db.run('UPDATE users SET password = ? WHERE id = ?', [hashed, userId]);

        res.json({ message: 'Password berhasil diubah.' });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
}

export async function getAllUsers(req: Request, res: Response): Promise<void> {
    try {
        const db = await getDb();
        const users = await db.all('SELECT id, name, email, role, organization, status, created_at FROM users ORDER BY created_at DESC');
        res.json(users);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
}

export async function updateUserStatus(req: Request, res: Response): Promise<void> {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!['APPROVED', 'REJECTED', 'PENDING'].includes(status)) {
            res.status(400).json({ message: 'Status tidak valid.' });
            return;
        }

        const db = await getDb();
        await db.run('UPDATE users SET status = ? WHERE id = ?', [status, id]);
        res.json({ message: `Status akun berhasil diubah menjadi ${status}.` });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
}

export async function getApprovedUsersByRole(req: Request, res: Response): Promise<void> {
    try {
        const { role } = req.params;
        const db = await getDb();
        const users = await db.all(
            "SELECT id, name, email, role, organization FROM users WHERE role = ? AND status = 'APPROVED' ORDER BY organization ASC",
            [role.toUpperCase()]
        );
        res.json(users);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
}
