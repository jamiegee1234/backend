import React from 'react';
import type { StoryEvent } from '../types';
import { DreamIcon, DreamFightIcon, TimeTravelIcon, ChallengeIcon, ChoiceIcon, EventIcon } from './Icons';

interface CutsceneDisplayProps {
  event: StoryEvent;
  onClose: () => void;
}

const getDreamIcon = (type: string | undefined) => {
    const className = "h-16 w-16 drop-shadow-lg";
    switch(type) {
        case 'dream_fight': return <DreamFightIcon className={`${className} text-red-400`} />;
        case 'time_travel': return <TimeTravelIcon className={`${className} text-sky-400`} />;
        case 'flashback': return <EventIcon className={`${className} text-amber-400`} />;
        case 'lucid_path': return <ChoiceIcon className={`${className} text-yellow-300`} />;
        case 'nightmare': return <ChallengeIcon className={`${className} text-indigo-400`} />;
        default: return <DreamIcon className={`${className} text-purple-400`} />;
    }
};


const CutsceneDisplay: React.FC<CutsceneDisplayProps> = ({ event, onClose }) => {
  if (event.eventType !== 'DREAM_SEQUENCE' || !event.dreamData) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in animated-dream-bg">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative text-center max-w-3xl w-full flex flex-col items-center">
        <div className="mb-6">
            {getDreamIcon(event.dreamData?.type)}
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-cyan-300 mb-4 font-orbitron drop-shadow-lg">
          {event.title}
        </h1>
        <div className="mb-6 text-sm italic text-purple-300 border-y-2 border-purple-500/30 py-2 px-4 inline-block capitalize">
            Mood: {event.dreamData.mood} | Symbolism: {event.dreamData.symbolism} | Type: {event.dreamData.type.replace(/_/g, ' ')}
        </div>
        <p className="text-lg md:text-xl text-gray-200 leading-relaxed max-w-2xl mx-auto mb-10">
          {event.description}
        </p>
        <button
          onClick={onClose}
          className="bg-cyan-500/20 hover:bg-cyan-500/40 border-2 border-cyan-400 text-cyan-300 font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 font-orbitron tracking-widest"
        >
          CONTINUE
        </button>
      </div>
    </div>
  );
};

export default CutsceneDisplay;