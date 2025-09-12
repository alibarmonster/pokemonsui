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

export enum PokemonType {
  FIRE = 0,
  GRASS = 1,
  WATER = 2,
  ELECTRIC = 3,
}

export enum PokemonUrlImage {
  FIRE_URL = 'https://gold-official-mink-628.mypinata.cloud/ipfs/bafybeifobah6os7iaonhlahmehelvariyzb46byyf6ovykibqxqqk3fm4y/Gemini_Generated_Image_wix7e0wix7e0wix7.png',
  GRASS_URL = 'https://gold-official-mink-628.mypinata.cloud/ipfs/bafybeifobah6os7iaonhlahmehelvariyzb46byyf6ovykibqxqqk3fm4y/Gemini_Generated_Image_wix7dywix7dywix7.png',
  WATER_URL = 'https://gold-official-mink-628.mypinata.cloud/ipfs/bafybeifobah6os7iaonhlahmehelvariyzb46byyf6ovykibqxqqk3fm4y/Gemini_Generated_Image_wix7dzwix7dzwix7.png',
  ELECTRIC_URL = 'https://gold-official-mink-628.mypinata.cloud/ipfs/bafybeifobah6os7iaonhlahmehelvariyzb46byyf6ovykibqxqqk3fm4y/Gemini_Generated_Image_wix7e1wix7e1wix7.png',
}
