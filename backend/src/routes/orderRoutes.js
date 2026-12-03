import { Router } from 'express';
import orderController from '../controllers/orderController.js';

const router = Router();

router.get('/', orderController.index);
router.post('/', orderController.store);
router.patch('/:id', orderController.updateStatus);

export default router;