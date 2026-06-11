import React, { useState } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import type { Transaction } from '../hooks/useTransactions';
import { Trash2, Search, ArrowUpDown, Calendar, DollarSign, Tag } from 'lucide-react';

export const Table: React.FC = () => {
  const { transactions, deleteTransaction } = useTransactions();
  const [filterType, setFilterType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortField, setSortField] = useState<'date' | 'amount'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleSort = (field: 'date' | 'amount') => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await deleteTransaction(id);
    } catch (err) {
      console.error(err);
    } finally {
      setDeletingId(null);
    }
  };

  // Filter logic
  const filteredTransactions = transactions.filter((t) => {
    const matchesType = filterType === 'all' || t.type === filterType;
    const matchesQuery =
      t.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (t.note && t.note.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesType && matchesQuery;
  });

  // Sort logic
  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    let aVal: any = a[sortField];
    let bVal: any = b[sortField];

    if (sortField === 'date') {
      aVal = new Date(a.date).getTime();
      bVal = new Date(b.date).getTime();
    }

    if (sortOrder === 'asc') {
      return aVal - bVal;
    } else {
      return bVal - aVal;
    }
  });

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatAmount = (num: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(num);
  };

  return (
    <div className="bg-bg-card border border-border-custom rounded-2xl p-6 shadow-xl backdrop-blur-md">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <h3 className="text-xl font-bold text-text-primary flex items-center gap-2">
          History
        </h3>

        {/* Filter controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Search category or note..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 bg-bg-page border border-border-custom rounded-xl text-sm text-text-primary placeholder-text-muted/65 focus:outline-none focus:border-accent-brand transition w-full max-w-[200px]"
            />
          </div>

          {/* Type filter */}
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-2 bg-bg-page border border-border-custom rounded-xl text-sm text-text-primary focus:outline-none focus:border-accent-brand transition"
          >
            <option value="all">All Types</option>
            <option value="income">Incomes</option>
            <option value="expense">Expenses</option>
          </select>
        </div>
      </div>

      {sortedTransactions.length === 0 ? (
        <div className="py-12 text-center text-text-muted border border-dashed border-border-custom rounded-xl bg-bg-page/20">
          No transactions found.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-custom text-text-muted text-xs font-semibold uppercase tracking-wider">
                <th className="py-4 px-4">
                  <button
                    onClick={() => handleSort('date')}
                    className="flex items-center gap-1 hover:text-text-primary transition cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    Date
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-4 px-4">
                  <span className="flex items-center gap-1">
                    <Tag className="w-3.5 h-3.5" />
                    Category
                  </span>
                </th>
                <th className="py-4 px-4">Note</th>
                <th className="py-4 px-4 text-right">
                  <button
                    onClick={() => handleSort('amount')}
                    className="flex items-center gap-1 ml-auto hover:text-text-primary transition cursor-pointer"
                  >
                    <DollarSign className="w-3.5 h-3.5" />
                    Amount
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-4 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-custom/50 text-sm text-text-primary">
              {sortedTransactions.map((t: Transaction) => (
                <tr
                  key={t.id}
                  className="hover:bg-bg-page/40 transition-colors duration-200"
                >
                  <td className="py-3.5 px-4 whitespace-nowrap">{formatDate(t.date)}</td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        t.type === 'income'
                          ? 'bg-bg-income/60 text-income-sem border border-income-sem/20'
                          : 'bg-bg-expense/60 text-expense-sem border border-expense-sem/20'
                      }`}
                    >
                      {t.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 max-w-[200px] truncate text-text-muted">
                    {t.note || '-'}
                  </td>
                  <td
                    className={`py-3.5 px-4 text-right font-bold whitespace-nowrap ${
                      t.type === 'income' ? 'text-income-sem' : 'text-expense-sem'
                    }`}
                  >
                    {t.type === 'income' ? '+' : '-'}
                    {formatAmount(t.amount)}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => handleDelete(t.id)}
                      disabled={deletingId === t.id}
                      className="p-2 text-text-muted hover:text-expense-sem rounded-lg hover:bg-bg-expense/40 active:scale-95 transition-all cursor-pointer"
                      title="Delete Transaction"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
