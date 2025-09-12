'use client';

import { useCurrentAccount, useSuiClient, useSignAndExecuteTransaction } from '@mysten/dapp-kit';
import { Transaction } from '@mysten/sui/transactions';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { PACKAGE_ID, MODULE_NAME, REGISTRY_OBJECT_ID } from '@/contracts/contracts';

const MutateKeyAdoptAndChoosePokemon = ['mutate', 'adopt-and-choose-pokemon'];

type UseMutateAdoptAndChoosePokemonParams = {
  pokemon_type: number;
};

const UseMutateAdoptAndChoosePokemon = () => {
  const suiClient = useSuiClient();
  const currentAccount = useCurrentAccount();
  const queryClient = useQueryClient();
  const { mutateAsync: signAndExecute } = useSignAndExecuteTransaction();

  const AdoptPokemonMutation = useMutation({
    mutationKey: MutateKeyAdoptAndChoosePokemon,
    mutationFn: async ({ pokemon_type }: UseMutateAdoptAndChoosePokemonParams) => {
      if (!currentAccount?.address) {
        throw new Error('Wallet not connected');
      }

      if (!REGISTRY_OBJECT_ID) {
        throw new Error('Registry Object ID not configured, please set NEXT_PUBLIC_OBJECT_ID in your .env file');
      }

      if (pokemon_type < 0 || pokemon_type > 3) {
        throw new Error('Invalid Pokemon type. Must be 0-3');
      }

      const tx = new Transaction();

      tx.moveCall({
        target: `${PACKAGE_ID}::${MODULE_NAME}::adopt_and_choose_pokemon`,
        arguments: [tx.object(REGISTRY_OBJECT_ID), tx.pure.u8(pokemon_type)],
      });

      const result = await signAndExecute({
        transaction: tx,
      });

      const response = await suiClient.waitForTransaction({
        digest: result.digest,
        options: {
          showEvents: true,
          showEffects: true,
          showObjectChanges: true,
        },
      });

      if (response?.effects?.status.status === 'failure') {
        throw new Error(response.effects.status.error || 'Transaction failed');
      }

      return result;
    },

    onSuccess: (response) => {
      toast.success(`Successfully adopted your starter pokemon! Tx ${response.digest} `);
      queryClient.invalidateQueries({ queryKey: ['user-pokemon'] });
      queryClient.invalidateQueries({ queryKey: ['starter-claim'] });
    },
    onError: (error) => {
      console.error('Failed to adopt Pokemon: ', error);

      if (error.message.includes('E_ALREADY_CLAIMED')) {
        toast.error('You have already claimed your starter Pokemon!');
      } else if (error.message.includes('E_INVALID_POKEMON_TYPE')) {
        toast.error('Invalid Pokemon type selected!');
      } else {
        toast.error(`Failed to adopt Pokemon: ${error.message}`);
      }
    },
  });
  return {
    adoptPokemon: AdoptPokemonMutation.mutateAsync,

    isAdopting: AdoptPokemonMutation.isPending,
    isSuccess: AdoptPokemonMutation.isSuccess,
    isError: AdoptPokemonMutation.isError,
    error: AdoptPokemonMutation.error,

    reset: AdoptPokemonMutation.reset,
  };
};

export default UseMutateAdoptAndChoosePokemon;
