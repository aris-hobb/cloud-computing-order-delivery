import { Router } from 'express';
import assetController from '../controllers/assetController.js';
import upload from '../middlewares/upload.js';

const router = Router();

router.post('/', upload.single('file'), assetController.store);

export default router;