
import React from 'react';
import type { Choice } from '../types';

interface ChoiceButtonsProps {
  choices: Choice[];
  onChoice: (choice: Choice) => void;
  disabled: boolean;
}

const ChoiceButtons: React.FC<ChoiceButtonsProps> = ({ choices, onChoice, disabled }) => {
  if (!choices || choices.length === 0) {
    return null;
  }

  return (
    <div className="mt-auto pt-6 border-t border-gray-700">
      <h4 className="text-sm font-bold text-yellow-300 mb-3 text-center font-orbitron">What do you do?</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {choices.map((choice, index) => (
          <button
            key={index}
            onClick={() => onChoice(choice)}
            disabled={disabled}
            className="w-full text-left p-4 bg-gray-700/50 border border-gray-600 rounded-lg hover:bg-yellow-500/20 hover:border-yellow-400 disabled:bg-gray-800 disabled:border-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed transition-all duration-200 group"
          >
            <p className="font-semibold text-yellow-300 group-hover:text-yellow-200">{choice.text}</p>
            <p className="text-xs text-gray-400 group-hover:text-gray-300 mt-1 italic">"{choice.consequence}"</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ChoiceButtons;
