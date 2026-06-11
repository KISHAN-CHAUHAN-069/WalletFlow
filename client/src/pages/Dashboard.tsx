import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { useTransactions } from '../hooks/useTransactions';
import { Charts } from '../components/Charts';
import { TransactionForm } from '../components/TransactionForm';
import { Table } from '../components/Table';
import { LogOut, Download, Wallet, ArrowUpRight, ArrowDownRight, DollarSign } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const { transactions, exportTransactions } = useTransactions();

  // Summary Calculations
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const netBalance = totalIncome - totalExpense;

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(val);
  };

  return (
    <div className="min-h-screen bg-bg-page text-text-primary pb-12">
      {/* Navbar */}
      <header className="border-b border-border-custom bg-bg-card/40 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-accent-brand rounded-xl flex items-center justify-center shadow-lg shadow-accent-brand/30">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-accent-brand to-pink-500 bg-clip-text text-transparent">
              WalletFlow
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-sm text-text-muted font-medium">
              {user?.email}
            </span>
            <button
              onClick={logout}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-border-custom text-sm font-semibold hover:bg-bg-card text-text-muted hover:text-text-primary transition-all active:scale-[0.98]"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Top bar with welcome message and export button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Dashboard</h1>
            <p className="text-sm text-text-muted mt-1">Hello, welcome back to your financial control center.</p>
          </div>
          
          <button
            onClick={exportTransactions}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-bg-card hover:bg-bg-card/85 border border-border-custom text-sm font-bold text-text-primary rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 active:scale-[0.98]"
          >
            <Download className="w-4 h-4 text-accent-brand" />
            Export CSV
          </button>
        </div>

        {/* Balance & Flow Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Card: Total Balance */}
          <div className="bg-bg-balance border border-border-custom rounded-3xl p-6 relative overflow-hidden transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-bg-card border border-border-custom rounded-xl flex items-center justify-center text-accent-brand">
                <DollarSign className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">Net Balance</span>
            </div>
            <div className={`text-3xl font-black ${netBalance >= 0 ? 'text-text-primary' : 'text-expense-sem'}`}>
              {formatCurrency(netBalance)}
            </div>
            <p className="text-xs text-text-muted mt-2 font-medium">Accumulated net total</p>
          </div>

          {/* Card: Income */}
          <div className="bg-bg-income border border-border-custom rounded-3xl p-6 relative overflow-hidden transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-bg-card border border-border-custom rounded-xl flex items-center justify-center text-income-sem">
                <ArrowUpRight className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">Total Income</span>
            </div>
            <div className="text-3xl font-black text-income-sem">
              {formatCurrency(totalIncome)}
            </div>
            <p className="text-xs text-text-muted mt-2 font-medium">All incoming values</p>
          </div>

          {/* Card: Expenses */}
          <div className="bg-bg-expense border border-border-custom rounded-3xl p-6 relative overflow-hidden transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-bg-card border border-border-custom rounded-xl flex items-center justify-center text-expense-sem">
                <ArrowDownRight className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">Total Expenses</span>
            </div>
            <div className="text-3xl font-black text-expense-sem">
              {formatCurrency(totalExpense)}
            </div>
            <p className="text-xs text-text-muted mt-2 font-medium">All outgoing values</p>
          </div>
        </div>

        {/* Charts & Form Grid */}
        <Charts />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Add transaction form (occupies 1 col on large screen) */}
          <div className="lg:col-span-1">
            <TransactionForm />
          </div>

          {/* Table history (occupies 2 cols on large screen) */}
          <div className="lg:col-span-2">
            <Table />
          </div>
        </div>
      </main>
    </div>
  );
};
