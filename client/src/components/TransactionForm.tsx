import React, { useState } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import { PlusCircle, Loader2 } from 'lucide-react';

const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investments', 'Gifts', 'Other Income'];
const EXPENSE_CATEGORIES = ['Food & Dining', 'Rent & Utilities', 'Transportation', 'Entertainment', 'Shopping', 'Healthcare', 'Education', 'Travel', 'Other Expense'];

export const TransactionForm: React.FC = () => {
  const { addTransaction, loading } = useTransactions();
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [amount, setAmount] = useState<string>('');
  const [category, setCategory] = useState<string>(EXPENSE_CATEGORIES[0]);
  const [note, setNote] = useState<string>('');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [formError, setFormError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const handleTypeChange = (newType: 'income' | 'expense') => {
    setType(newType);
    setCategory(newType === 'income' ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSuccess(false);

    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      setFormError('Please enter a valid positive amount.');
      return;
    }

    if (!category) {
      setFormError('Please select a category.');
      return;
    }

    if (!date) {
      setFormError('Please select a date.');
      return;
    }

    try {
      await addTransaction({
        type,
        amount: parseFloat(amount),
        category,
        note: note.trim() || null,
        date: new Date(date).toISOString(),
      });
      
      // Reset form
      setAmount('');
      setNote('');
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      setFormError(err.response?.data?.message || 'Failed to create transaction.');
    }
  };

  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  return (
    <div className="bg-bg-card border border-border-custom rounded-2xl p-6 shadow-xl relative overflow-hidden backdrop-blur-md">
      <h3 className="text-xl font-bold text-text-primary mb-6 flex items-center gap-2">
        <PlusCircle className="w-5 h-5 text-accent-brand" />
        Add Transaction
      </h3>

      {formError && (
        <div className="mb-4 p-3 rounded-lg bg-bg-expense/40 border border-expense-sem/40 text-expense-sem text-sm text-center">
          {formError}
        </div>
      )}

      {success && (
        <div className="mb-4 p-3 rounded-lg bg-bg-income/40 border border-income-sem/40 text-income-sem text-sm text-center">
          Transaction added successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Type selector */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-bg-page rounded-xl border border-border-custom">
          <button
            type="button"
            onClick={() => handleTypeChange('expense')}
            className={`py-2 px-4 rounded-lg font-semibold text-sm transition-all duration-300 cursor-pointer ${
              type === 'expense'
                ? 'bg-expense-sem text-bg-page shadow-md'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            Expense
          </button>
          <button
            type="button"
            onClick={() => handleTypeChange('income')}
            className={`py-2 px-4 rounded-lg font-semibold text-sm transition-all duration-300 cursor-pointer ${
              type === 'income'
                ? 'bg-income-sem text-bg-page shadow-md'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            Income
          </button>
        </div>

        {/* Amount */}
        <div>
          <label htmlFor="amount" className="block text-xs font-semibold text-text-muted mb-1.5 uppercase tracking-wider">
            Amount
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted font-medium">₹</span>
            <input
              type="number"
              id="amount"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full pl-8 pr-4 py-2.5 bg-bg-page border border-border-custom rounded-xl text-text-primary placeholder-text-muted/65 focus:outline-none focus:border-accent-brand focus:ring-1 focus:ring-accent-brand transition"
              required
            />
          </div>
        </div>

        {/* Category */}
        <div>
          <label htmlFor="category" className="block text-xs font-semibold text-text-muted mb-1.5 uppercase tracking-wider">
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2.5 bg-bg-page border border-border-custom rounded-xl text-text-primary focus:outline-none focus:border-accent-brand focus:ring-1 focus:ring-accent-brand transition"
            required
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Date */}
        <div>
          <label htmlFor="date" className="block text-xs font-semibold text-text-muted mb-1.5 uppercase tracking-wider">
            Date
          </label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-2.5 bg-bg-page border border-border-custom rounded-xl text-text-primary focus:outline-none focus:border-accent-brand focus:ring-1 focus:ring-accent-brand transition"
            required
          />
        </div>

        {/* Note */}
        <div>
          <label htmlFor="note" className="block text-xs font-semibold text-text-muted mb-1.5 uppercase tracking-wider">
            Note (Optional)
          </label>
          <input
            type="text"
            id="note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add details..."
            className="w-full px-4 py-2.5 bg-bg-page border border-border-custom rounded-xl text-text-primary placeholder-text-muted/65 focus:outline-none focus:border-accent-brand focus:ring-1 focus:ring-accent-brand transition"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-4 mt-2 bg-accent-brand hover:bg-[#584eff] disabled:bg-accent-brand/40 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition duration-300 shadow-lg shadow-accent-brand/20 active:scale-[0.98] cursor-pointer"
        >
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              <PlusCircle className="w-5 h-5" />
              Save Transaction
            </>
          )}
        </button>
      </form>
    </div>
  );
};
