
import React from 'react';
import { ExclamationTriangleIcon } from './icons';

interface ErrorDisplayProps {
  message: string;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full bg-red-900/30 border border-red-700 rounded-lg p-8 text-center">
      <ExclamationTriangleIcon className="h-12 w-12 text-red-500 mb-4" />
      <h3 className="text-xl font-bold text-red-400 mb-2">An Error Occurred</h3>
      <p className="text-red-300 text-sm max-w-md">{message}</p>
    </div>
  );
};
