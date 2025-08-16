
import React from 'react';
import { BoltIcon } from './icons';

export const WelcomeScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full bg-gray-800/50 border-2 border-dashed border-gray-700 rounded-lg p-8 text-center">
      <div className="bg-blue-500/20 p-4 rounded-full mb-4">
        <BoltIcon className="h-12 w-12 text-blue-400" />
      </div>
      <h2 className="text-2xl font-bold text-white mb-2">Welcome to the JGP Hype Engine</h2>
      <p className="text-gray-400 max-w-md">
        Fill out the event details on the left to simulate the media fallout and see your promotion's reputation change in real-time. Let's make some noise!
      </p>
    </div>
  );
};
