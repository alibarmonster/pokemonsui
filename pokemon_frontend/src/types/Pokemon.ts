type PokemonStats = {
  ptype: number[];
  hp: number;
  attack: number;
  defense: number;
  spatt: number;
  spdef: number;
  speed: number;
  total: number;
  level: number;
  experience: number;
};

export type Pokemon = {
  id: string;
  name: string;
  image_url: string;
  stats: PokemonStats;
  is_starter: boolean;
  owner: string;
  created_at: string;
};

export type StarterRegistry = {
  id: string;
  claimed_starters: {
    type: string;
    fields: {
      id: {
        id: string;
      };
      size: string;
    };
  };
};
