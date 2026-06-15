import {Router} from 'express';
import admin from '../controllers/adminController.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();
router.get('/', requireAdmin, admin);

export default router;
