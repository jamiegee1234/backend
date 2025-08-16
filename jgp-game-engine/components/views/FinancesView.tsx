import React from 'react';
import { GameEngine } from '../../hooks/useGameEngine';
import { ChartPieIcon } from '../Icons';

interface AnalyticsViewProps {
  engine: GameEngine;
}

const StatCard: React.FC<{ title: string; value: string; className?: string }> = ({ title, value, className = '' }) => (
  <div className={`bg-slate-800 p-6 rounded-lg shadow-lg border border-slate-700 ${className}`}>
    <p className="text-sm text-gray-400">{title}</p>
    <p className="text-3xl font-bold text-white">{value}</p>
  </div>
);

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ engine }) => {
  const { analytics } = engine;

  return (
    <div className="space-y-8">
      <header className="flex items-center space-x-4">
        <ChartPieIcon className="w-12 h-12 text-blue-400" />
        <div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">Analytics Overview</h1>
          <p className="text-lg text-gray-400 mt-1">Monitor your projects' performance and revenue.</p>
        </div>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Revenue" value={`$${analytics.totalRevenue.toLocaleString()}`} className="border-l-4 border-green-500" />
        <StatCard title="Daily Active Users (DAU)" value={`${analytics.dailyActiveUsers.toLocaleString()}`} className="border-l-4 border-cyan-500" />
        <StatCard title="Monthly Active Users (MAU)" value={`${analytics.monthlyActiveUsers.toLocaleString()}`} className="border-l-4 border-indigo-500" />
      </div>

      <div>
        <h2 className="text-2xl font-bold text-white mb-4">Financial Transactions</h2>
        <div className="bg-slate-800 rounded-lg shadow-lg border border-slate-700 max-h-[60vh] overflow-y-auto">
          <table className="w-full text-left">
            <thead className="sticky top-0 bg-slate-800">
              <tr className="border-b border-slate-700">
                <th className="p-4 text-sm font-semibold text-gray-300">Date</th>
                <th className="p-4 text-sm font-semibold text-gray-300">Description</th>
                <th className="p-4 text-sm font-semibold text-gray-300 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {analytics.transactions.length > 0 ? (
                analytics.transactions.map(tx => (
                  <tr key={tx.id} className="border-b border-slate-700 last:border-b-0 hover:bg-slate-700/50">
                    <td className="p-4 text-sm text-gray-400">{new Date(tx.date).toLocaleDateString()}</td>
                    <td className="p-4 text-white">{tx.description}</td>
                    <td className={`p-4 text-right font-semibold ${tx.type === 'income' ? 'text-green-400' : 'text-red-400'}`}>
                      {tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="text-center p-8 text-gray-500">No transactions yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};