import React, { useState } from 'react';
import { User, Dice6, Heart, Star, Zap, Target, Palette } from 'lucide-react';
import { Character } from '../types/Character';
import { CharacterGenerator } from '../utils/CharacterGenerator';

interface CharacterCreationProps {
  onCharacterCreated: (character: Character) => void;
}

export const CharacterCreation: React.FC<CharacterCreationProps> = ({ onCharacterCreated }) => {
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Non-binary'>('Male');
  const [previewCharacter, setPreviewCharacter] = useState<Character | null>(null);
  const [selectedTraits, setSelectedTraits] = useState<string[]>([]);
  const [career, setCareer] = useState<string>('Unemployed');
  const [step, setStep] = useState<'basic' | 'traits' | 'career' | 'preview'>('basic');

  const availableTraits = [
    'Ambitious', 'Creative', 'Athletic', 'Studious', 'Sociable', 'Introverted',
    'Workaholic', 'Perfectionist', 'Optimistic', 'Pessimistic', 'Luxurious', 'Minimalist',
    'Adventurous', 'Cautious', 'Empathetic', 'Analytical', 'Spontaneous', 'Organized'
  ];

  const generatePreview = () => {
    if (name.trim()) {
      const character = CharacterGenerator.generateNewCharacter(name, gender, selectedTraits, career);
      setPreviewCharacter(character);
      setStep('preview');
    }
  };

  const createCharacter = () => {
    if (previewCharacter) {
      onCharacterCreated(previewCharacter);
    }
  };

  const toggleTrait = (trait: string) => {
    if (selectedTraits.includes(trait)) {
      setSelectedTraits(selectedTraits.filter(t => t !== trait));
    } else if (selectedTraits.length < 3) {
      setSelectedTraits([...selectedTraits, trait]);
    }
  };

  const getTraitIcon = (trait: string) => {
    const icons: { [key: string]: any } = {
      'Ambitious': Target,
      'Creative': Palette,
      'Athletic': Zap,
      'Studious': Star,
      'Sociable': Heart,
      'Introverted': User,
      'Workaholic': Target,
      'Perfectionist': Star,
      'Optimistic': Heart,
      'Pessimistic': User,
      'Luxurious': Star,
      'Minimalist': User,
      'Adventurous': Zap,
      'Cautious': User,
      'Empathetic': Heart,
      'Analytical': Star,
      'Spontaneous': Zap,
      'Organized': Target
    };
    return icons[trait] || User;
  };

  const getTraitColor = (trait: string) => {
    const colors: { [key: string]: string } = {
      'Ambitious': 'from-red-100 to-red-200 text-red-800',
      'Creative': 'from-purple-100 to-purple-200 text-purple-800',
      'Athletic': 'from-green-100 to-green-200 text-green-800',
      'Studious': 'from-blue-100 to-blue-200 text-blue-800',
      'Sociable': 'from-pink-100 to-pink-200 text-pink-800',
      'Introverted': 'from-gray-100 to-gray-200 text-gray-800',
      'Workaholic': 'from-orange-100 to-orange-200 text-orange-800',
      'Perfectionist': 'from-indigo-100 to-indigo-200 text-indigo-800',
      'Optimistic': 'from-yellow-100 to-yellow-200 text-yellow-800',
      'Pessimistic': 'from-gray-100 to-gray-200 text-gray-800',
      'Luxurious': 'from-amber-100 to-amber-200 text-amber-800',
      'Minimalist': 'from-slate-100 to-slate-200 text-slate-800',
      'Adventurous': 'from-emerald-100 to-emerald-200 text-emerald-800',
      'Cautious': 'from-cyan-100 to-cyan-200 text-cyan-800',
      'Empathetic': 'from-rose-100 to-rose-200 text-rose-800',
      'Analytical': 'from-violet-100 to-violet-200 text-violet-800',
      'Spontaneous': 'from-lime-100 to-lime-200 text-lime-800',
      'Organized': 'from-teal-100 to-teal-200 text-teal-800'
    };
    return colors[trait] || 'from-gray-100 to-gray-200 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full p-8">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">Aberdeen Life</h1>
          <p className="text-gray-600 text-xl">Begin your journey in Scotland's Silver City</p>
          <div className="mt-4 flex justify-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${step === 'basic' ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
            <div className={`w-3 h-3 rounded-full ${step === 'traits' ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
            <div className={`w-3 h-3 rounded-full ${step === 'career' ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
            <div className={`w-3 h-3 rounded-full ${step === 'preview' ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
          </div>
        </div>

        {step === 'basic' && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div>
              <label className="block text-lg font-medium text-gray-700 mb-3">
                Character Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-4 h-6 w-6 text-gray-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Enter your character's name"
                />
              </div>
            </div>

            <div>
              <label className="block text-lg font-medium text-gray-700 mb-3">
                Gender Identity
              </label>
              <div className="grid grid-cols-3 gap-3">
                {(['Male', 'Female', 'Non-binary'] as const).map((g) => (
                  <button
                    key={g}
                    onClick={() => setGender(g)}
                    className={`py-4 px-6 rounded-xl border-2 transition-all text-lg font-medium ${
                      gender === g
                        ? 'bg-blue-500 text-white border-blue-500 shadow-lg transform scale-105'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-blue-500 hover:shadow-md'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setStep('traits')}
              disabled={!name.trim()}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 px-8 rounded-xl font-semibold text-lg hover:from-blue-600 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              Continue to Traits
            </button>
          </div>
        )}

        {step === 'traits' && (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Choose Your Personality</h2>
              <p className="text-gray-600">Select up to 3 traits that define your character (Optional)</p>
              <div className="mt-4 text-sm text-gray-500">
                Selected: {selectedTraits.length}/3
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
              {availableTraits.map((trait) => {
                const Icon = getTraitIcon(trait);
                const isSelected = selectedTraits.includes(trait);
                const colorClass = getTraitColor(trait);
                
                return (
                  <button
                    key={trait}
                    onClick={() => toggleTrait(trait)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      isSelected
                        ? `bg-gradient-to-r ${colorClass} border-transparent shadow-lg transform scale-105`
                        : 'bg-white border-gray-300 hover:border-blue-500 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{trait}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-between">
              <button
                onClick={() => setStep('basic')}
                className="bg-gray-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-600 transition-colors"
              >
                Back
              </button>
              <button
                onClick={() => setStep('career')}
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 px-8 rounded-lg font-medium hover:from-orange-600 hover:to-red-600 transition-all flex items-center space-x-2 shadow-lg"
              >
                <Dice6 className="h-5 w-5" />
                <span>Continue to Career</span>
              </button>
            </div>
          </div>
        )}

        {step === 'career' && (
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Choose a Career</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['Unemployed', 'Engineer', 'Teacher', 'Nurse', 'Artist', 'Writer', 'Sports Manager'].map((c) => (
                <button
                  key={c}
                  onClick={() => setCareer(c)}
                  className={`py-4 px-6 rounded-xl border-2 transition-all text-lg font-medium ${
                    career === c
                      ? 'bg-green-500 text-white border-green-500 shadow-lg transform scale-105'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-green-500 hover:shadow-md'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="flex justify-between mt-6">
              <button
                onClick={() => setStep('traits')}
                className="bg-gray-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-600 transition-colors"
              >
                Back
              </button>
              <button
                onClick={generatePreview}
                className="bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 px-8 rounded-lg font-medium hover:from-green-600 hover:to-emerald-600 transition-all shadow-lg"
              >
                Preview Character
              </button>
            </div>
          </div>
        )}

        {step === 'preview' && previewCharacter && (
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <User className="h-6 w-6 mr-2 text-blue-500" />
                  Basic Information
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Name:</span>
                    <span className="font-semibold">{previewCharacter.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Gender:</span>
                    <span className="font-semibold">{previewCharacter.gender}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Location:</span>
                    <span className="font-semibold">{previewCharacter.livingLocation}, Aberdeen</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <Heart className="h-6 w-6 mr-2 text-green-500" />
                  Family Background
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Father:</span>
                    <span className="font-semibold">{previewCharacter.parentalBackground.fatherOccupation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Mother:</span>
                    <span className="font-semibold">{previewCharacter.parentalBackground.motherOccupation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Social Class:</span>
                    <span className="font-semibold">{previewCharacter.parentalBackground.socialClass}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <Star className="h-6 w-6 mr-2 text-purple-500" />
                  Starting Statistics
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {Object.entries(previewCharacter.stats).map(([key, value]) => (
                    <div key={key} className="bg-white rounded-lg p-3 shadow-sm">
                      <div className="text-sm text-gray-600 capitalize mb-1">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                      <div className="text-lg font-bold text-gray-800">{value}</div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                        <div 
                          className={`h-2 rounded-full ${
                            value >= 70 ? 'bg-green-500' : value >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${value}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <Zap className="h-6 w-6 mr-2 text-orange-500" />
                  Personality Traits
                </h3>
                <div className="flex flex-wrap gap-2">
                  {previewCharacter.traits.coreTraits.map((trait, index) => (
                    <span
                      key={index}
                      className={`px-3 py-2 rounded-full text-sm font-medium bg-gradient-to-r ${getTraitColor(trait)}`}
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={() => setStep('traits')}
                  className="flex-1 bg-gray-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-600 transition-colors"
                >
                  Back to Traits
                </button>
                <button
                  onClick={createCharacter}
                  className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 px-6 rounded-lg font-medium hover:from-green-600 hover:to-emerald-600 transition-all shadow-lg"
                >
                  Start Life Simulation
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
