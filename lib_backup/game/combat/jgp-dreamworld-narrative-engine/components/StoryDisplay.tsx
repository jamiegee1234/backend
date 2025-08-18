
import React from 'react';
import type { StoryEvent } from '../types';
import { DreamIcon, EventIcon, ChallengeIcon, ChoiceIcon, ErrorIcon } from './Icons';

interface StoryDisplayProps {
  event: StoryEvent | null;
  isLoading: boolean;
  error: string | null;
}

const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center text-center h-full" role="status" aria-live="polite">
    <svg className="animate-spin -ml-1 mr-3 h-10 w-10 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    <p className="mt-4 text-lg text-gray-300 font-orbitron">Entering the Dreamworld...</p>
    <p className="text-sm text-gray-500">The narrative engine is weaving the next sequence.</p>
  </div>
);

const EventHeader: React.FC<{ event: StoryEvent }> = ({ event }) => {
    const getIcon = () => {
        switch (event.eventType) {
            case 'DREAM_SEQUENCE': return <DreamIcon className="h-6 w-6 text-purple-400" />;
            case 'CHOICE_POINT': return <ChoiceIcon className="h-6 w-6 text-yellow-400" />;
            case 'HIDDEN_CHALLENGE': return <ChallengeIcon className="h-6 w-6 text-red-400" />;
            default: return <EventIcon className="h-6 w-6 text-cyan-400" />;
        }
    };
    const getTypeText = () => {
        switch (event.eventType) {
            case 'DREAM_SEQUENCE': return `Dream: ${event.dreamData?.type || ''}`;
            case 'CHOICE_POINT': return 'Choice Point';
            case 'HIDDEN_CHALLENGE': return 'Hidden Challenge';
            default: return 'Story Event';
        }
    };

    return (
        <div className="flex items-center gap-3 mb-4">
            {getIcon()}
            <span className="text-sm font-bold uppercase tracking-widest text-gray-400">{getTypeText()}</span>
        </div>
    );
};

const StoryDisplay: React.FC<StoryDisplayProps> = ({ event, isLoading, error }) => {
  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center text-center text-red-400 h-full">
        <ErrorIcon className="h-12 w-12 mb-4"/>
        <h3 className="text-xl font-bold text-red-300 font-orbitron">Narrative Engine Error</h3>
        <p className="mt-2 text-red-400">{error}</p>
      </div>
    );
  }

  if (!event) {
    return <div className="text-center text-gray-500 flex items-center justify-center h-full">Awaiting input... The dream hasn't started yet.</div>;
  }

  return (
    <div className="flex-grow flex flex-col animate-fade-in">
        <EventHeader event={event} />
        <h3 className="text-2xl font-bold text-cyan-300 mb-3 font-orbitron">{event.title}</h3>
        {event.dreamData && (
            <div className="mb-4 text-xs italic text-purple-300 border-l-2 border-purple-500 pl-3">
                Mood: {event.dreamData.mood} | Symbolism: {event.dreamData.symbolism}
            </div>
        )}
        <p className="text-gray-300 leading-relaxed flex-grow">{event.description}</p>
    </div>
  );
};

export default StoryDisplay;