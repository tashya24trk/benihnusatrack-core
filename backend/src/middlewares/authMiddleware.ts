import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthRequest extends Request {
    user?: {
        id: number;
        name: string;
        email: string;
        role: string;
        organization: string;
    };
}

export function authenticateToken(req: AuthRequest, res: Response, next: NextFunction): void {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        res.status(401).json({ message: 'Token autentikasi tidak ditemukan.' });
        return;
    }

    jwt.verify(token, process.env.JWT_SECRET!, (err, decoded) => {
        if (err) {
            res.status(403).json({ message: 'Token tidak valid atau sudah kedaluwarsa.' });
            return;
        }
        req.user = decoded as AuthRequest['user'];
        next();
    });
}

export function authorizeRoles(...roles: string[]) {
    return (req: AuthRequest, res: Response, next: NextFunction): void => {
        if (!req.user || !roles.includes(req.user.role)) {
            res.status(403).json({ message: `Akses ditolak. Fitur ini khusus untuk role: ${roles.join(', ')}` });
            return;
        }
        next();
    };
}
