import React, { useState, useEffect } from 'react';
import { Play, Pause, FastForward, RotateCcw, SkipForward, Settings, Info } from 'lucide-react';
import { Character } from '../types/Character';
import { LifeSimulation } from '../utils/LifeSimulation';

interface SimulationControlsProps {
  character: Character;
  onCharacterUpdate: (character: Character) => void;
  onReset: () => void;
}

export const SimulationControls: React.FC<SimulationControlsProps> = ({ 
  character, 
  onCharacterUpdate, 
  onReset 
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1000); // milliseconds
  const [showInfo, setShowInfo] = useState(false);
  const [autoPause, setAutoPause] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      if (character.age < 80) {
        const updatedCharacter = LifeSimulation.ageUpCharacter(character);
        onCharacterUpdate(updatedCharacter);
        
        // Auto-pause at life completion if enabled
        if (updatedCharacter.age >= 80 && autoPause) {
          setIsPlaying(false);
        }
      } else {
        setIsPlaying(false);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [isPlaying, character, speed, onCharacterUpdate, autoPause]);

  const toggleSimulation = () => {
    setIsPlaying(!isPlaying);
  };

  const ageUpOnce = () => {
    if (character.age < 80) {
      const updatedCharacter = LifeSimulation.ageUpCharacter(character);
      onCharacterUpdate(updatedCharacter);
    }
  };

  const ageUpMultiple = (years: number) => {
    for (let i = 0; i < years && character.age + i < 80; i++) {
      const updatedCharacter = LifeSimulation.ageUpCharacter({
        ...character,
        age: character.age + i
      });
      onCharacterUpdate(updatedCharacter);
    }
  };

  const getSpeedLabel = () => {
    switch (speed) {
      case 3000: return 'Very Slow';
      case 2000: return 'Slow';
      case 1000: return 'Normal';
      case 500: return 'Fast';
      case 200: return 'Very Fast';
      case 100: return 'Ultra Fast';
      default: return 'Custom';
    }
  };

  const getLifeProgressColor = () => {
    const percentage = (character.age / 80) * 100;
    if (percentage < 25) return 'text-green-600';
    if (percentage < 50) return 'text-blue-600';
    if (percentage < 75) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-white rounded-2xl shadow-2xl p-4 border border-gray-200 max-w-4xl">
      <div className="flex items-center space-x-4">
        {/* Play/Pause Button */}
        <button
          onClick={toggleSimulation}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
            isPlaying 
              ? 'bg-red-500 text-white hover:bg-red-600 shadow-lg' 
              : 'bg-green-500 text-white hover:bg-green-600 shadow-lg'
          }`}
        >
          {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          <span>{isPlaying ? 'Pause' : 'Play'}</span>
        </button>

        {/* Age +1 Button */}
        <button
          onClick={ageUpOnce}
          disabled={character.age >= 80}
          className="flex items-center space-x-2 px-4 py-2 rounded-lg font-medium bg-blue-500 text-white hover:bg-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
        >
          <FastForward className="h-5 w-5" />
          <span>Age +1</span>
        </button>

        {/* Quick Age Buttons */}
        <div className="flex space-x-1">
          {[5, 10, 20].map((years) => (
            <button
              key={years}
              onClick={() => ageUpMultiple(years)}
              disabled={character.age >= 80}
              className="px-3 py-2 rounded-lg font-medium bg-purple-500 text-white hover:bg-purple-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm shadow-md"
            >
              +{years}
            </button>
          ))}
        </div>

        {/* Speed Control */}
        <div className="flex items-center space-x-2">
          <label className="text-sm text-gray-600 font-medium">Speed:</label>
          <select 
            value={speed} 
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value={3000}>Very Slow (3s)</option>
            <option value={2000}>Slow (2s)</option>
            <option value={1000}>Normal (1s)</option>
            <option value={500}>Fast (0.5s)</option>
            <option value={200}>Very Fast (0.2s)</option>
            <option value={100}>Ultra Fast (0.1s)</option>
          </select>
          <span className="text-xs text-gray-500 font-medium">{getSpeedLabel()}</span>
        </div>

        {/* Auto-pause Toggle */}
        <div className="flex items-center space-x-2">
          <label className="text-sm text-gray-600 font-medium">Auto-pause:</label>
          <input
            type="checkbox"
            checked={autoPause}
            onChange={(e) => setAutoPause(e.target.checked)}
            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
          />
        </div>

        {/* Reset Button */}
        <button
          onClick={onReset}
          className="flex items-center space-x-2 px-4 py-2 rounded-lg font-medium bg-gray-500 text-white hover:bg-gray-600 transition-all shadow-md"
        >
          <RotateCcw className="h-5 w-5" />
          <span>New Life</span>
        </button>

        {/* Info Button */}
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="flex items-center space-x-2 px-3 py-2 rounded-lg font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
        >
          <Info className="h-4 w-4" />
        </button>

        {/* Age Display */}
        <div className={`text-sm font-medium ${getLifeProgressColor()}`}>
          Age: <span className="font-bold">{character.age}</span>
          {character.age >= 80 && <span className="text-red-600 ml-2">(Life Complete!)</span>}
        </div>
      </div>

      {/* Info Panel */}
      {showInfo && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-2">Simulation Controls</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <p><strong>Play/Pause:</strong> Start or stop automatic aging</p>
              <p><strong>Age +1:</strong> Manually age one year</p>
              <p><strong>+5/+10/+20:</strong> Quickly age multiple years</p>
            </div>
            <div>
              <p><strong>Speed:</strong> Control how fast time passes</p>
              <p><strong>Auto-pause:</strong> Automatically pause at life completion</p>
              <p><strong>New Life:</strong> Start over with a new character</p>
            </div>
          </div>
        </div>
      )}

      {/* Progress Bar */}
      <div className="mt-4">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Life Progress</span>
          <span>{Math.round((character.age / 80) * 100)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-1000 ease-out ${
              character.age < 20 ? 'bg-green-500' :
              character.age < 40 ? 'bg-blue-500' :
              character.age < 60 ? 'bg-orange-500' : 'bg-red-500'
            }`}
            style={{ width: `${Math.min((character.age / 80) * 100, 100)}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};
