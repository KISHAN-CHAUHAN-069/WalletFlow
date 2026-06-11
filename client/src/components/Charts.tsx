import React from 'react';
import { useTransactions } from '../hooks/useTransactions';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { BarChart3, PieChartIcon } from 'lucide-react';

const COLORS = [
  '#6C63FF', // Brand purple (chart-1)
  '#F472B6', // Soft pink (chart-2)
  '#FBBF24', // Warm amber (chart-3)
  '#34D399', // Income green
  '#F87171', // Expense red
  '#06b6d4', // Cyan
  '#8b5cf6', // Violet
  '#14b8a6', // Teal
];

export const Charts: React.FC = () => {
  const { transactions } = useTransactions();

  // 1. Data Preparation: Expense by Category
  const expenseTransactions = transactions.filter((t) => t.type === 'expense');
  const categoryMap: Record<string, number> = {};
  
  expenseTransactions.forEach((t) => {
    categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
  });

  const pieData = Object.keys(categoryMap).map((cat) => ({
    name: cat,
    value: parseFloat(categoryMap[cat].toFixed(2)),
  }));

  // 2. Data Preparation: Monthly Income vs Expense
  // Group by year-month (e.g., "2026-06")
  const monthlyMap: Record<string, { income: number; expense: number }> = {};
  
  transactions.forEach((t) => {
    const dateObj = new Date(t.date);
    const sortKey = `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}`;
    
    if (!monthlyMap[sortKey]) {
      monthlyMap[sortKey] = { income: 0, expense: 0 };
    }

    if (t.type === 'income') {
      monthlyMap[sortKey].income += t.amount;
    } else {
      monthlyMap[sortKey].expense += t.amount;
    }
  });

  // Sort months chronologically and map to array
  const barData = Object.keys(monthlyMap)
    .sort()
    .slice(-6) // Only show last 6 months
    .map((key) => {
      const [year, month] = key.split('-');
      const date = new Date(parseInt(year), parseInt(month) - 1, 1);
      const name = date.toLocaleString('en-US', { month: 'short', year: '2-digit' });
      return {
        name,
        Income: parseFloat(monthlyMap[key].income.toFixed(2)),
        Expense: parseFloat(monthlyMap[key].expense.toFixed(2)),
      };
    });

  const formatCurrency = (val: number) => {
    return `₹${val.toLocaleString('en-IN')}`;
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-bg-page border border-border-custom p-3 rounded-xl shadow-xl">
          <p className="text-xs font-semibold text-text-muted mb-1">{payload[0].payload.name || payload[0].name}</p>
          {payload.map((item: any, index: number) => (
            <p key={index} className="text-sm font-bold" style={{ color: item.color || item.fill }}>
              {item.name}: {formatCurrency(item.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Monthly Flow Chart */}
      <div className="bg-bg-card border border-border-custom rounded-2xl p-6 shadow-xl backdrop-blur-md">
        <h3 className="text-lg font-bold text-text-primary mb-6 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-accent-brand" />
          Monthly Flow (Last 6 Months)
        </h3>
        
        {barData.length === 0 ? (
          <div className="h-64 flex items-center justify-center text-text-muted border border-dashed border-border-custom rounded-xl bg-bg-page/20">
            No transaction data available
          </div>
        ) : (
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e2847" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} tickFormatter={(v) => `₹${v}`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
                <Bar dataKey="Income" fill="#34D399" radius={[4, 4, 0, 0]} barSize={16} />
                <Bar dataKey="Expense" fill="#F87171" radius={[4, 4, 0, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Expenses by Category Chart */}
      <div className="bg-bg-card border border-border-custom rounded-2xl p-6 shadow-xl backdrop-blur-md">
        <h3 className="text-lg font-bold text-text-primary mb-6 flex items-center gap-2">
          <PieChartIcon className="w-5 h-5 text-accent-brand" />
          Expenses by Category
        </h3>

        {pieData.length === 0 ? (
          <div className="h-64 flex items-center justify-center text-text-muted border border-dashed border-border-custom rounded-xl bg-bg-page/20">
            No expense data available
          </div>
        ) : (
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  iconType="circle"
                  layout="vertical"
                  align="right"
                  verticalAlign="middle"
                  wrapperStyle={{ fontSize: 11, paddingLeft: 10 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
};
