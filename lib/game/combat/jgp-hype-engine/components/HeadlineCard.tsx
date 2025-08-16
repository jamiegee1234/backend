
import React from 'react';
import { NewspaperIcon } from './icons';

interface HeadlineCardProps {
  headlines: string[];
}

export const HeadlineCard: React.FC<HeadlineCardProps> = ({ headlines }) => {
  return (
    <div className="bg-gray-800/60 p-6 rounded-lg border border-gray-700 h-full">
      <div className="flex items-center gap-3 mb-4">
        <NewspaperIcon className="h-6 w-6 text-blue-400" />
        <h3 className="text-lg font-semibold text-gray-200">Top Headlines</h3>
      </div>
      <ul className="space-y-3">
        {headlines.map((headline, index) => (
          <li key={index} className="flex items-start">
            <span className="text-blue-400 mr-3 mt-1">&#9679;</span>
            <p className="text-gray-300 text-sm">{headline}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};
