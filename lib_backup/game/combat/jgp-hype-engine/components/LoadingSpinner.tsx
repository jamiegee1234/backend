
import React, { useState, useEffect } from 'react';

const loadingMessages = [
  "The engine is warming up...",
  "Analyzing fighter stats...",
  "Generating sensationalist headlines...",
  "Simulating fan outrage...",
  "Calculating reputation impact...",
  "Crafting the perfect scandal...",
];

export const LoadingSpinner: React.FC = () => {
  const [message, setMessage] = useState(loadingMessages[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessage(prevMessage => {
        const currentIndex = loadingMessages.indexOf(prevMessage);
        const nextIndex = (currentIndex + 1) % loadingMessages.length;
        return loadingMessages[nextIndex];
      });
    }, 2000); // Change message every 2 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full bg-gray-800/50 border border-gray-700 rounded-lg p-8">
      <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
      <p className="mt-4 text-lg font-semibold text-gray-300">Generating Hype...</p>
      <p className="text-sm text-gray-500 min-h-[20px] transition-opacity duration-500">{message}</p>
    </div>
  );
};
