import { Response } from 'express';
import prisma from '../db';
import { AuthenticatedRequest } from '../middleware/authMiddleware';

// Get all transactions for the logged-in user
export const getTransactions = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.userId;

    const transactions = await prisma.transaction.findMany({
      where: { userId },
      orderBy: { date: 'desc' },
    });

    return res.json(transactions);
  } catch (error) {
    console.error('Error fetching transactions:', error);
    return res.status(500).json({ message: 'Server error fetching transactions' });
  }
};

// Create a new transaction
export const createTransaction = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.userId;
    const { type, amount, category, note, date } = req.body;

    // Validation
    if (!type || amount === undefined || !category || !date) {
      return res.status(400).json({ message: 'Please provide type, amount, category, and date' });
    }

    if (type !== 'income' && type !== 'expense') {
      return res.status(400).json({ message: 'Type must be either "income" or "expense"' });
    }

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return res.status(400).json({ message: 'Amount must be a positive number' });
    }

    const parsedDate = new Date(date);
    if (isNaN(parsedDate.getTime())) {
      return res.status(400).json({ message: 'Invalid date provided' });
    }

    if (!userId) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    const transaction = await prisma.transaction.create({
      data: {
        type,
        amount: parsedAmount,
        category,
        note: note || null,
        date: parsedDate,
        userId,
      },
    });

    return res.status(201).json(transaction);
  } catch (error) {
    console.error('Error creating transaction:', error);
    return res.status(500).json({ message: 'Server error creating transaction' });
  }
};

// Delete a transaction
export const deleteTransaction = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.userId;
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: 'Transaction ID is required' });
    }

    // Verify ownership
    const transaction = await prisma.transaction.findUnique({
      where: { id },
    });

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    if (transaction.userId !== userId) {
      return res.status(403).json({ message: 'Not authorized to delete this transaction' });
    }

    await prisma.transaction.delete({
      where: { id },
    });

    return res.json({ message: 'Transaction deleted successfully', id });
  } catch (error) {
    console.error('Error deleting transaction:', error);
    return res.status(500).json({ message: 'Server error deleting transaction' });
  }
};

// Export user's transactions as CSV file
export const exportTransactionsCSV = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.userId;

    const transactions = await prisma.transaction.findMany({
      where: { userId },
      orderBy: { date: 'desc' },
    });

    // Generate CSV content
    const headers = ['ID', 'Type', 'Amount', 'Category', 'Note', 'Date', 'CreatedAt'];
    const csvRows = [headers.join(',')];

    for (const t of transactions) {
      const escapedNote = t.note ? `"${t.note.replace(/"/g, '""')}"` : '';
      const escapedCategory = `"${t.category.replace(/"/g, '""')}"`;
      const row = [
        t.id,
        t.type,
        t.amount,
        escapedCategory,
        escapedNote,
        t.date.toISOString(),
        t.createdAt.toISOString(),
      ];
      csvRows.push(row.join(','));
    }

    const csvString = csvRows.join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="transactions.csv"');
    return res.status(200).send(csvString);
  } catch (error) {
    console.error('Error exporting CSV:', error);
    return res.status(500).json({ message: 'Server error exporting transactions' });
  }
};
