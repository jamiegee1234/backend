
import React, from 'react';
import type { LogEntry } from '../types';
import { LogIcon, DreamIcon, EventIcon, ChoiceIcon } from './Icons';

interface EventLogProps {
  log: LogEntry[];
}

const LogItem: React.FC<{ entry: LogEntry }> = ({ entry }) => {
    const getIcon = () => {
        switch (entry.type) {
            case 'dream': return <DreamIcon className="h-5 w-5 text-purple-400" />;
            case 'choice': return <ChoiceIcon className="h-5 w-5 text-yellow-400" />;
            default: return <EventIcon className="h-5 w-5 text-cyan-400" />;
        }
    };
    return (
        <div className="flex items-start gap-3 p-3 transition-colors hover:bg-gray-700/50 rounded-md">
            <div className="mt-1 flex-shrink-0">{getIcon()}</div>
            <div>
                <p className="font-bold text-gray-200">{entry.title}</p>
                <p className="text-sm text-gray-400">{entry.description}</p>
            </div>
        </div>
    );
};

const EventLog: React.FC<EventLogProps> = ({ log }) => {
  const reversedLog = [...log].reverse();

  return (
    <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 shadow-lg">
      <h2 className="text-xl font-bold text-orange-300 mb-4 font-orbitron flex items-center gap-2">
        <LogIcon className="h-6 w-6" />
        Event Log
      </h2>
      <div className="max-h-64 overflow-y-auto pr-2 space-y-2 custom-scrollbar">
        {reversedLog.length > 0 ? (
          reversedLog.map(entry => <LogItem key={entry.id} entry={entry} />)
        ) : (
          <p className="text-center text-gray-500 py-4">No events logged yet.</p>
        )}
      </div>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
            width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
            background: #2d3748; /* gray-800 */
            border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #4a5568; /* gray-600 */
            border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #718096; /* gray-500 */
        }
      `}</style>
    </div>
  );
};

export default EventLog;
