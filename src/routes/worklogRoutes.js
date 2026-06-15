import {Router} from 'express';
import * as worklog from '../controllers/worklogController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
router.use(requireAuth);
router.get('/', worklog.page);
router.post('/start', worklog.start);
router.post('/end', worklog.end);
router.get('/history', worklog.history);

export default router;
