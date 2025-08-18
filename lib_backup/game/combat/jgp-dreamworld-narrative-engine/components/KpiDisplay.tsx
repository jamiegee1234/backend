
import React from 'react';
import { KpiIcon } from './Icons';

interface KpiDisplayProps {
  storyProgression: number;
  playerImmersion: number;
  branchingCompletion: number;
}

const KpiBar: React.FC<{ label: string; value: number; colorClass: string }> = ({ label, value, colorClass }) => (
    <div>
        <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-medium text-gray-300">{label}</span>
            <span className={`text-sm font-bold ${colorClass}`}>{value}%</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2.5">
            <div className={`bg-gradient-to-r ${colorClass} h-2.5 rounded-full`} style={{ width: `${value}%` }}></div>
        </div>
    </div>
);

const KpiDisplay: React.FC<KpiDisplayProps> = ({ storyProgression, playerImmersion, branchingCompletion }) => {
  return (
    <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 shadow-lg">
      <h2 className="text-xl font-bold text-purple-300 mb-4 font-orbitron flex items-center gap-2">
        <KpiIcon className="h-6 w-6" />
        Narrative KPIs
      </h2>
      <div className="space-y-4">
        <KpiBar label="Story Progression" value={storyProgression} colorClass="from-cyan-500 to-blue-500" />
        <KpiBar label="Player Immersion" value={playerImmersion} colorClass="from-purple-500 to-pink-500" />
        <KpiBar label="Branching Completion" value={branchingCompletion} colorClass="from-yellow-500 to-orange-500" />
      </div>
    </div>
  );
};

export default KpiDisplay;
