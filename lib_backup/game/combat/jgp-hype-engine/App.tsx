
import React, { useState, useCallback } from 'react';
import { InputForm } from './components/InputForm';
import { Header } from './components/Header';
import { OutputDashboard } from './components/OutputDashboard';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorDisplay } from './components/ErrorDisplay';
import { WelcomeScreen } from './components/WelcomeScreen';
import { generateHype } from './services/geminiService';
import type { FightInput, GeneratedOutput } from './types';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [output, setOutput] = useState<GeneratedOutput | null>(null);
  const [lastInput, setLastInput] = useState<FightInput | null>(null);
  const [promoterReputation, setPromoterReputation] = useState<number>(75);

  const handleGenerate = useCallback(async (inputs: FightInput) => {
    setIsLoading(true);
    setError(null);
    setOutput(null);
    setLastInput(null);
    try {
      const result = await generateHype(inputs);
      setOutput(result);
      setLastInput(inputs);
      setPromoterReputation(prev => {
        const newRep = prev + result.kpis.reputationChange;
        if (newRep > 100) return 100;
        if (newRep < 0) return 0;
        return newRep;
      });
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <InputForm onSubmit={handleGenerate} isLoading={isLoading} />
          </div>
          <div className="lg:col-span-8">
            {isLoading && <LoadingSpinner />}
            {error && <ErrorDisplay message={error} />}
            {!isLoading && !error && !output && <WelcomeScreen />}
            {output && lastInput && <OutputDashboard output={output} promoterReputation={promoterReputation} fightInput={lastInput} />}
          </div>
        </div>
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm">
        <p>JGP Hype Engine &copy; 2024. All simulations are AI-generated for entertainment purposes.</p>
      </footer>
    </div>
  );
};

export default App;
