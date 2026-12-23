import { Router } from 'express';
import { register, login, updateProfile, changePassword, getAllUsers, updateUserStatus, getApprovedUsersByRole } from '../controllers/authController';
import {
    registerBatch,
    submitForCertification,
    certifySeeds,
    transferSeeds,
    recordPlanting,
    getPassportById,
    getAllPassports
} from '../controllers/passportController';
import { authenticateToken, authorizeRoles } from '../middlewares/authMiddleware';

const router = Router();

// --- Auth, Profile & Admin Routes ---
router.post('/auth/register', register);
router.post('/auth/login', login);
router.patch('/auth/profile', authenticateToken, updateProfile);
router.patch('/auth/password', authenticateToken, changePassword);
router.get('/users/role/:role', authenticateToken, getApprovedUsersByRole);
router.get('/admin/users', authenticateToken, authorizeRoles('ADMIN'), getAllUsers);
router.patch('/admin/users/:id/status', authenticateToken, authorizeRoles('ADMIN'), updateUserStatus);

// --- Public Traceability Route ---
router.get('/passports/:batchId', getPassportById);

// --- Protected Blockchain Routes ---
router.get('/passports', authenticateToken, getAllPassports);
router.post('/passports', authenticateToken, authorizeRoles('PRODUSEN'), registerBatch);
router.patch('/passports/:batchId/submit', authenticateToken, authorizeRoles('PRODUSEN'), submitForCertification);
router.patch('/passports/:batchId/certify', authenticateToken, authorizeRoles('REGULATOR'), certifySeeds);
router.patch('/passports/:batchId/transfer', authenticateToken, authorizeRoles('PRODUSEN', 'DISTRIBUTOR'), transferSeeds);
router.patch('/passports/:batchId/plant', authenticateToken, authorizeRoles('FARMER'), recordPlanting);

export default router;
