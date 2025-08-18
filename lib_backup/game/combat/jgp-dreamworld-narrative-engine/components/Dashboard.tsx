import React from 'react';
import type { GameState, StoryEvent, Choice, LogEntry } from '../types';
import PlayerProgress from './PlayerProgress';
import StoryDisplay from './StoryDisplay';
import ChoiceButtons from './ChoiceButtons';
import KpiDisplay from './KpiDisplay';
import EventLog from './EventLog';
import CutsceneDisplay from './CutsceneDisplay';
import { EngineIcon } from './Icons';

interface DashboardProps {
  gameState: GameState;
  currentEvent: StoryEvent | null;
  eventLog: LogEntry[];
  isLoading: boolean;
  error: string | null;
  onProgressChange: (newProgress: Partial<GameState>) => void;
  onChoice: (choice: Choice) => void;
  onTriggerEvent: () => void;
  isCutsceneActive: boolean;
  onCloseCutscene: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({
  gameState,
  currentEvent,
  eventLog,
  isLoading,
  error,
  onProgressChange,
  onChoice,
  onTriggerEvent,
  isCutsceneActive,
  onCloseCutscene
}) => {
  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className={`transition-all duration-500 ${isCutsceneActive ? 'blur-md brightness-50' : ''}`}>
          <header className="flex items-center justify-between mb-6 pb-4 border-b-2 border-cyan-500/30">
            <div className="flex items-center gap-4">
              <EngineIcon className="h-10 w-10 text-cyan-400" />
              <h1 className="text-2xl md:text-4xl font-bold text-cyan-400 font-orbitron tracking-wider">
                JGP Dreamworld Narrative Engine
              </h1>
            </div>
          </header>

          <main className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column: Controls & KPIs */}
            <div className="lg:col-span-1 flex flex-col gap-6">
              <PlayerProgress
                careerProgress={gameState.careerProgress}
                seasonMilestone={gameState.seasonMilestone}
                onProgressChange={onProgressChange}
                onTriggerEvent={onTriggerEvent}
                isLoading={isLoading}
              />
              <KpiDisplay
                storyProgression={gameState.storyProgression}
                playerImmersion={gameState.playerImmersion}
                branchingCompletion={gameState.branchingCompletion}
              />
            </div>

            {/* Middle Column: Story Display */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 shadow-lg min-h-[300px] flex flex-col animate-subtle-glow">
                <StoryDisplay event={currentEvent} isLoading={isLoading} error={error} />
                {currentEvent?.eventType === 'CHOICE_POINT' && currentEvent.choices && (
                  <ChoiceButtons choices={currentEvent.choices} onChoice={onChoice} disabled={isLoading} />
                )}
              </div>
              <EventLog log={eventLog} />
            </div>
          </main>
        </div>
      </div>
      {isCutsceneActive && currentEvent && (
        <CutsceneDisplay event={currentEvent} onClose={onCloseCutscene} />
      )}
    </div>
  );
};

export default Dashboard;