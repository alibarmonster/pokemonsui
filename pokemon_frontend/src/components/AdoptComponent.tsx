'use client';

import { useState } from 'react';
import UseMutateAdoptAndChoosePokemon from '../hooks/UseMutateAdoptAndChoosePokemon';
import { PokemonType, PokemonUrlImage } from '@/types/Pokemon';
import Image from 'next/image';

const POKEMON_OPTIONS: {
  type: PokemonType;
  name: string;
  urlImage: PokemonUrlImage;
  color: string;
}[] = [
  {
    type: PokemonType.FIRE,
    name: 'Charmander',
    urlImage: PokemonUrlImage.FIRE_URL,
    color: 'from-red-400 to-orange-500',
  },
  {
    type: PokemonType.GRASS,
    name: 'Bulbasaur',
    urlImage: PokemonUrlImage.GRASS_URL,
    color: 'from-green-400 to-emerald-500',
  },
  {
    type: PokemonType.WATER,
    name: 'Squirtle',
    urlImage: PokemonUrlImage.WATER_URL,
    color: 'from-blue-400 to-cyan-500',
  },
  {
    type: PokemonType.ELECTRIC,
    name: 'Pikachu',
    urlImage: PokemonUrlImage.ELECTRIC_URL,
    color: 'from-yellow-400 to-amber-500',
  },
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
    <div className='flex justify-center text-center items-center flex-grow'>
      <div className='w-full max-w-5xl bg-cream p-10 rounded-xl min-h-[calc(100vh-20vh)] flex justify-center items-center flex-col gap-6'>
        <div className='text-center flex flex-col gap-4'>
          <h1 className='text-4xl font-bold'>Adopt Your Starter Pokemon!</h1>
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
                <div className='text-center flex justify-center items-center flex-col gap-3'>
                  <Image src={pokemon.urlImage} alt={pokemon.name} width={110} height={96} className='rounded-full' />
                  <h3 className='text-xl text-gray-900 font-bold mb-2'>{pokemon.name}</h3>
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
        <div className='text-center flex flex-col gap-4'>
          <button
            onClick={handleAdopt}
            disabled={selectedPokemon === null || isAdopting}
            className={`
              px-3 rounded-lg font-semibold text-lg transition-all duration-200
            ${
              selectedPokemon !== null && !isAdopting
                ? `bg-gradient-to-br ${POKEMON_OPTIONS[selectedPokemon].color} text-white shadow-lg hover:shadow-xl transform hover:scale-105`
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }
          `}>
            {isAdopting
              ? 'Adopting...'
              : selectedPokemon !== null
              ? `Adopt ${POKEMON_OPTIONS[selectedPokemon].name}`
              : 'Select a Pokemon First'}
          </button>

          {/* Loading indicator */}
          {isAdopting && (
            <div className='mt-4 flex justify-center items-center space-x-2 gap-3'>
              <div className='animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600'></div>
              <span className='text-gray-600'>Processing transaction...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
