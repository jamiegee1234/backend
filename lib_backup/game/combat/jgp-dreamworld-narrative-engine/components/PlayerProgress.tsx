
import React from 'react';
import type { GameState, SeasonMilestone } from '../types';
import { PlayIcon, ProgressIcon } from './Icons';

interface PlayerProgressProps {
  careerProgress: number;
  seasonMilestone: SeasonMilestone;
  onProgressChange: (newProgress: Partial<GameState>) => void;
  onTriggerEvent: () => void;
  isLoading: boolean;
}

const seasonMilestones: SeasonMilestone[] = ['pre-season', 'mid-season', 'playoffs', 'championship', 'off-season'];

const PlayerProgress: React.FC<PlayerProgressProps> = ({
  careerProgress,
  seasonMilestone,
  onProgressChange,
  onTriggerEvent,
  isLoading
}) => {
  return (
    <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 shadow-lg">
      <h2 className="text-xl font-bold text-teal-300 mb-4 font-orbitron flex items-center gap-2">
        <ProgressIcon className="h-6 w-6" />
        Player Simulation
      </h2>
      
      <div className="space-y-6">
        <div>
          <label htmlFor="careerProgress" className="block text-sm font-medium text-gray-400 mb-2">
            Career Progress: <span className="font-bold text-teal-300">{careerProgress}%</span>
          </label>
          <input
            id="careerProgress"
            type="range"
            min="0"
            max="100"
            value={careerProgress}
            onChange={(e) => onProgressChange({ careerProgress: parseInt(e.target.value, 10) })}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer range-lg accent-teal-400"
            disabled={isLoading}
          />
        </div>

        <div>
          <label htmlFor="seasonMilestone" className="block text-sm font-medium text-gray-400 mb-2">
            Season Milestone
          </label>
          <div className="relative">
            <select
              id="seasonMilestone"
              value={seasonMilestone}
              onChange={(e) => onProgressChange({ seasonMilestone: e.target.value as SeasonMilestone })}
              className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-teal-500"
              disabled={isLoading}
            >
              {seasonMilestones.map(ms => (
                <option key={ms} value={ms}>{ms.charAt(0).toUpperCase() + ms.slice(1)}</option>
              ))}
            </select>
             <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
        </div>
      </div>
      <button
        onClick={onTriggerEvent}
        disabled={isLoading}
        className="mt-6 w-full flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-500 disabled:bg-gray-600 text-white font-bold py-2 px-4 rounded-md transition-all duration-200 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed"
      >
        <PlayIcon className="h-5 w-5" />
        {isLoading ? 'Processing...' : 'Advance Time'}
      </button>
      <p className="text-xs text-gray-500 mt-3 text-center">Change progress sliders and advance time to trigger new events.</p>
    </div>
  );
};

export default PlayerProgress;
