import React, { useState } from 'react';
import { Character } from './types/Character';
import { CharacterCreation } from './components/CharacterCreation';
import { CharacterDashboard } from './components/CharacterDashboard';
import { SimulationControls } from './components/SimulationControls';

function App() {
  const [currentCharacter, setCurrentCharacter] = useState<Character | null>(null);

  const handleCharacterCreated = (character: Character) => {
    setCurrentCharacter(character);
  };

  const handleCharacterUpdate = (character: Character) => {
    setCurrentCharacter(character);
  };

  const handleReset = () => {
    setCurrentCharacter(null);
  };

  if (!currentCharacter) {
    return <CharacterCreation onCharacterCreated={handleCharacterCreated} />;
  }

  return (
    <div className="relative">
      <CharacterDashboard character={currentCharacter} />
      <SimulationControls 
        character={currentCharacter}
        onCharacterUpdate={handleCharacterUpdate}
        onReset={handleReset}
      />
    </div>
  );
}

export default App;
