
import React, { useState } from 'react';
import type { FightInput } from '../types';
import { BoltIcon } from './icons';

interface InputFormProps {
  onSubmit: (inputs: FightInput) => void;
  isLoading: boolean;
}

const eventSizes = ["Local Show", "Regional Card", "PPV Undercard", "PPV Co-Main", "Championship Main Event"];
const controversyLevels = ["Clean Fight", "Questionable Judging", "Illegal Blow Controversy", "Post-Fight Altercation", "Major Scandal"];
const outcomes = ["Unanimous Decision", "Split Decision", "Knockout (KO)", "Technical Knockout (TKO)", "Submission", "Doctor Stoppage"];

export const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [inputs, setInputs] = useState<FightInput>({
    fighterA: 'Alex "The Comet" Chen',
    fighterB: 'Marco "The Titan" Rossi',
    winner: 'fighterA',
    outcome: 'Knockout (KO)',
    eventSize: 'Championship Main Event',
    controversyLevel: 'Clean Fight',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setInputs(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(inputs);
  };

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 shadow-2xl backdrop-blur-sm">
      <h2 className="text-xl font-bold mb-4 text-blue-400">Event Simulator</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="fighterA" className="block text-sm font-medium text-gray-300">Fighter A</label>
          <input type="text" name="fighterA" value={inputs.fighterA} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
        </div>
        <div>
          <label htmlFor="fighterB" className="block text-sm font-medium text-gray-300">Fighter B</label>
          <input type="text" name="fighterB" value={inputs.fighterB} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
        </div>
        <div>
          <label htmlFor="winner" className="block text-sm font-medium text-gray-300">Winner</label>
          <select name="winner" value={inputs.winner} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500">
            <option value="fighterA">{inputs.fighterA}</option>
            <option value="fighterB">{inputs.fighterB}</option>
            <option value="draw">Draw</option>
          </select>
        </div>
        <div>
          <label htmlFor="outcome" className="block text-sm font-medium text-gray-300">Method of Victory</label>
          <select name="outcome" value={inputs.outcome} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500">
            {outcomes.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="eventSize" className="block text-sm font-medium text-gray-300">Event Size</label>
          <select name="eventSize" value={inputs.eventSize} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500">
            {eventSizes.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="controversyLevel" className="block text-sm font-medium text-gray-300">Controversy Level</label>
          <select name="controversyLevel" value={inputs.controversyLevel} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500">
            {controversyLevels.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <button type="submit" disabled={isLoading} className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-gray-900 disabled:bg-blue-800 disabled:cursor-not-allowed transition-all duration-300">
          {isLoading ? 'Generating...' : 'Supercharge Hype'}
          {!isLoading && <BoltIcon className="h-5 w-5"/>}
        </button>
      </form>
    </div>
  );
};
