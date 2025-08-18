
import React from 'react';
import { BoltIcon } from './icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/50 backdrop-blur-sm border-b border-blue-500/30 shadow-lg shadow-blue-500/5 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-500 p-2 rounded-lg shadow-md">
              <BoltIcon className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              JGP <span className="text-blue-400">Hype Engine</span>
            </h1>
          </div>
          <p className="hidden md:block text-sm text-gray-400 font-medium">
            Supercharging Media & Reputation
          </p>
        </div>
      </div>
    </header>
  );
};
