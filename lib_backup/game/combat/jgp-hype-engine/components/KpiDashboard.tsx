
import React from 'react';
import type { KPIs } from '../types';

interface KpiDashboardProps {
  kpis: KPIs;
  promoterReputation: number;
}

const KpiCard: React.FC<{ title: string; value: string; subtext?: string; colorClass: string; }> = ({ title, value, subtext, colorClass }) => (
    <div className="bg-gray-800/60 p-4 rounded-lg border border-gray-700 flex-1 min-w-[150px]">
        <p className="text-sm text-gray-400">{title}</p>
        <p className={`text-3xl font-bold ${colorClass}`}>{value}</p>
        {subtext && <p className="text-xs text-gray-500">{subtext}</p>}
    </div>
);

const ReputationGauge: React.FC<{ score: number }> = ({ score }) => {
  const rotation = (score / 100) * 180 - 90;
  const color = score > 70 ? 'text-green-400' : score > 40 ? 'text-yellow-400' : 'text-red-400';

  return (
    <div className="bg-gray-800/60 p-4 rounded-lg border border-gray-700 flex flex-col items-center justify-center">
      <p className="text-sm text-gray-400 mb-2">Promoter Reputation</p>
      <div className="relative w-40 h-20 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-gray-700 rounded-t-full border-b-0"></div>
        <div 
          className="absolute top-0 left-0 w-full h-full transform origin-bottom-center transition-transform duration-1000"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          <div className="w-1 h-20 bg-blue-400 mx-auto"></div>
        </div>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gray-800 rounded-full border-2 border-blue-400"></div>
      </div>
      <p className={`text-4xl font-bold mt-[-1rem] ${color}`}>{score}</p>
    </div>
  );
};


export const KpiDashboard: React.FC<KpiDashboardProps> = ({ kpis, promoterReputation }) => {
  const repChange = kpis.reputationChange;
  const repChangeText = repChange > 0 ? `+${repChange}` : `${repChange}`;
  const repChangeColor = repChange > 0 ? 'text-green-400' : repChange < 0 ? 'text-red-400' : 'text-gray-400';

  return (
    <div className="bg-gray-900/30 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-200">Performance Metrics</h3>
        <div className="flex flex-wrap gap-4 justify-between">
            <ReputationGauge score={promoterReputation} />
            <KpiCard title="Reputation Change" value={repChangeText} colorClass={repChangeColor} subtext="This event"/>
            <KpiCard title="PPV Interest" value={`${kpis.ppvInterestScore}`} colorClass="text-blue-400" subtext="Score (0-100)"/>
            <KpiCard title="Social Reach" value={`x${kpis.socialReachMultiplier.toFixed(1)}`} colorClass="text-purple-400" subtext="Multiplier"/>
            <KpiCard title="Scandal Impact" value={`${kpis.scandalImpactScore}`} colorClass="text-red-500" subtext="Score (0-100)"/>
        </div>
    </div>
  );
};
