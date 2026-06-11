import { Router } from 'express';
import {
  getTransactions,
  createTransaction,
  deleteTransaction,
  exportTransactionsCSV,
} from '../controllers/transactionController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();

// Secure all transaction routes with JWT authentication
router.use(authMiddleware);

router.get('/', getTransactions);
router.post('/', createTransaction);
router.delete('/:id', deleteTransaction);
router.get('/export', exportTransactionsCSV);

export default router;
