import React, { useState, useCallback, useEffect } from 'react';
import type { GameState, StoryEvent, Choice, LogEntry } from './types';
import { generateStoryEvent } from './services/narrativeService';
import Dashboard from './components/Dashboard';
import { EngineIcon } from './components/Icons';

const InitialLoader: React.FC = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-gray-100 p-4">
    <EngineIcon className="h-16 w-16 text-cyan-400 animate-spin" style={{ animationDuration: '3s' }} />
    <h1 className="mt-6 text-3xl font-orbitron text-cyan-400 animate-pulse text-center">
      JGP Dreamworld Narrative Engine
    </h1>
    <p className="mt-2 text-gray-400">Calibrating oneiric frequencies...</p>
  </div>
);

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    careerProgress: 10,
    seasonMilestone: 'pre-season',
    storyProgression: 0,
    playerImmersion: 50,
    branchingCompletion: 0,
    lastPlayerChoice: null,
  });

  const [currentEvent, setCurrentEvent] = useState<StoryEvent | null>(null);
  const [eventLog, setEventLog] = useState<LogEntry[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isInitialLoad, setIsInitialLoad] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isCutsceneActive, setIsCutsceneActive] = useState<boolean>(false);

  const totalBranches = 10; // Assuming a total number of branches for KPI calculation
  const [completedBranches, setCompletedBranches] = useState<Set<string>>(new Set());

  const triggerNextEvent = useCallback(async (choice: Choice | null = null) => {
    if (isCutsceneActive) {
      setIsCutsceneActive(false);
    }
    setIsLoading(true);
    setError(null);

    const updatedGameState = {
        ...gameState,
        lastPlayerChoice: choice ? choice.text : null,
    };
    
    setGameState(updatedGameState);

    if (choice) {
      const newLogEntry: LogEntry = {
        id: Date.now(),
        type: 'choice',
        title: `Choice Made: ${choice.text}`,
        description: choice.consequence,
      };
      setEventLog(prev => [...prev, newLogEntry]);
    }
    
    try {
      const newEvent = await generateStoryEvent(updatedGameState, eventLog);
      
      const newLogEntry: LogEntry = {
        id: Date.now() + 1,
        type: newEvent.eventType === 'DREAM_SEQUENCE' ? 'dream' : 'event',
        title: newEvent.title,
        description: newEvent.description,
      };

      setCurrentEvent(newEvent);
      setEventLog(prev => [...prev, newLogEntry]);
      
      if (newEvent.eventType === 'DREAM_SEQUENCE') {
        setIsCutsceneActive(true);
      }
      
      setGameState(prev => {
        const progression = Math.min(prev.storyProgression + 5, 100);
        const immersion = Math.max(0, Math.min(100, prev.playerImmersion + (newEvent.eventType === 'DREAM_SEQUENCE' ? 10 : (choice ? 5 : -2))));
        return { ...prev, storyProgression: progression, playerImmersion: immersion };
      });

      if (choice) {
        setCompletedBranches(prev => {
            const newSet = new Set(prev);
            newSet.add(choice.text); // A simple way to track unique branches
            return newSet;
        });
      }

    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'An unknown error occurred while generating the story.');
    } finally {
      setIsLoading(false);
      if (isInitialLoad) {
        setIsInitialLoad(false);
      }
    }
  }, [gameState, eventLog, isCutsceneActive, isInitialLoad]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    triggerNextEvent();
  }, []);

  useEffect(() => {
    setGameState(prev => ({
        ...prev,
        branchingCompletion: Math.round((completedBranches.size / totalBranches) * 100)
    }));
  }, [completedBranches, totalBranches]);

  const handleCloseCutscene = () => {
    setIsCutsceneActive(false);
  };

  const handleProgressChange = (newProgress: Partial<GameState>) => {
    setGameState(prev => ({ ...prev, ...newProgress }));
  };
  
  const handleChoice = (choice: Choice) => {
    if (isCutsceneActive) {
      setIsCutsceneActive(false);
    }
    triggerNextEvent(choice);
  };

  if (isInitialLoad) {
    return <InitialLoader />;
  }

  return (
    <Dashboard
      gameState={gameState}
      currentEvent={currentEvent}
      eventLog={eventLog}
      isLoading={isLoading}
      error={error}
      onProgressChange={handleProgressChange}
      onChoice={handleChoice}
      onTriggerEvent={() => triggerNextEvent()}
      isCutsceneActive={isCutsceneActive}
      onCloseCutscene={handleCloseCutscene}
    />
  );
};

export default App;