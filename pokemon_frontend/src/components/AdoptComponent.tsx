'use client';

import { useState } from 'react';
import UseMutateAdoptAndChoosePokemon from '../hooks/UseMutateAdoptAndChoosePokemon';
import { Toaster, toast } from 'sonner';

const POKEMON_OPTIONS = [
  { type: 0, name: 'Charmander', emoji: '🔥', color: 'from-red-400 to-orange-500' },
  { type: 1, name: 'Bulbasaur', emoji: '🌱', color: 'from-green-400 to-emerald-500' },
  { type: 2, name: 'Squirtle', emoji: '💧', color: 'from-blue-400 to-cyan-500' },
  { type: 3, name: 'Pikachu', emoji: '⚡', color: 'from-yellow-400 to-amber-500' },
];

export function AdoptComponent() {
  const [selectedPokemon, setSelectedPokemon] = useState<number | null>(null);

  const { adoptPokemon, isAdopting } = UseMutateAdoptAndChoosePokemon();

  const handleAdopt = async () => {
    if (selectedPokemon === null) return;

    try {
      await adoptPokemon({ pokemon_type: selectedPokemon });
      setSelectedPokemon(null); // Reset selection after success
    } catch (err) {
      // Error is already handled by the mutation's onError
      console.error('Adoption failed:', err);
    }
  };

  return (
    <div className='flex flex-col justify-center text-center mb-8 items-center flex-grow'>
      <div className='text-center mb-8'>
        <h1 className='text-4xl font-bold mb-2'>Adopt Your Starter Pokemon!</h1>
        <p className='text-gray-600'>Choose your first companion to begin your journey</p>
      </div>

      {/* Pokemon Selection Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
        {POKEMON_OPTIONS.map((pokemon) => {
          const isSelected = selectedPokemon === pokemon.type;

          return (
            <div
              key={pokemon.type}
              className={`
                relative cursor-pointer rounded-xl p-6 transition-all duration-300 transform hover:scale-105
                ${
                  isSelected
                    ? `bg-gradient-to-br ${pokemon.color} text-white shadow-lg`
                    : 'bg-white border-2 border-gray-200 hover:border-gray-300'
                }
                ${isAdopting ? 'pointer-events-none opacity-50' : ''}
              `}
              onClick={() => !isAdopting && setSelectedPokemon(pokemon.type)}>
              <div className='text-center'>
                <div className='text-4xl mb-3'>{pokemon.emoji}</div>
                <h3 className='text-xl font-bold mb-2'>{pokemon.name}</h3>
              </div>

              {isSelected && (
                <div className='absolute -top-2 -right-2 bg-white text-gray-800 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold'>
                  ✓
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Action Button */}
      <div className='text-center'>
        <button
          onClick={handleAdopt}
          disabled={selectedPokemon === null || isAdopting}
          className={`
            px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-200
            ${
              selectedPokemon !== null && !isAdopting
                ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }
          `}>
          {isAdopting
            ? 'Adopting...'
            : selectedPokemon !== null
            ? `Adopt ${POKEMON_OPTIONS[selectedPokemon].name}!`
            : 'Select a Pokemon First'}
        </button>

        {/* Loading indicator */}
        {isAdopting && (
          <div className='mt-4 flex justify-center items-center space-x-2'>
            <div className='animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600'></div>
            <span className='text-gray-600'>Processing transaction...</span>
          </div>
        )}
      </div>
    </div>
  );
}
