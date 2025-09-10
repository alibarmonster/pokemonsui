module 0x0::pokemonsui;

use std::string::{Self, String};
use sui::clock::Clock;
use sui::table::{Self, Table};

#[allow(unused_const)]
// Pokemon starter

const FIRE_TYPE: u8 = 0;
const WATER_TYPE: u8 = 0;
const GRASS_TYPE: u8 = 0;
const ELECTRIC_TYPE: u8 = 0;

//Fire Pokemon
#[allow(unused_const)]
const FIRE_STARTER_NAME: vector<u8> = b"Charmander";
const FIRE_STARTER_IMAGE: vector<u8> =
    b"https://gold-official-mink-628.mypinata.cloud/ipfs/bafybeifobah6os7iaonhlahmehelvariyzb46byyf6ovykibqxqqk3fm4y/Gemini_Generated_Image_wix7e0wix7e0wix7.png";
const FIRE_HP: u8 = 39;
const FIRE_ATTACK: u8 = 52;
const FIRE_DEFENSE: u8 = 43;
const FIRE_SPATT: u8 = 60;
const FIRE_SPDEF: u8 = 50;
const FIRE_SPEED: u8 = 65;

// Grass Pokemon
#[allow(unused_const)]
const GRASS_STARTER_NAME: vector<u8> = b"Bulbasaur";
const GRASS_STARTER_IMAGE: vector<u8> =
    b"https://gold-official-mink-628.mypinata.cloud/ipfs/bafybeifobah6os7iaonhlahmehelvariyzb46byyf6ovykibqxqqk3fm4y/Gemini_Generated_Image_wix7dywix7dywix7.png";
const GRASS_HP: u8 = 45;
const GRASS_ATTACK: u8 = 49;
const GRASS_DEFENSE: u8 = 49;
const GRASS_SPATT: u8 = 65;
const GRASS_SPDEF: u8 = 65;
const GRASS_SPEED: u8 = 45;

// Water Pokemon
#[allow(unused_const)]
const WATER_STARTER_NAME: vector<u8> = b"Squirtle";
const WATER_STARTER_IMAGE: vector<u8> =
    b"https://gold-official-mink-628.mypinata.cloud/ipfs/bafybeifobah6os7iaonhlahmehelvariyzb46byyf6ovykibqxqqk3fm4y/Gemini_Generated_Image_wix7dzwix7dzwix7.png";
const WATER_HP: u8 = 44;
const WATER_ATTACK: u8 = 48;
const WATER_DEFENSE: u8 = 65;
const WATER_SPATT: u8 = 50;
const WATER_SPDEF: u8 = 64;
const WATER_SPEED: u8 = 43;

// Electric pokemon
#[allow(unused_const)]
const ELECTRIC_STARTER_NAME: vector<u8> = b"Pikachu";
const ELECTRIC_STARTER_IMAGE: vector<u8> =
    b"https://gold-official-mink-628.mypinata.cloud/ipfs/bafybeifobah6os7iaonhlahmehelvariyzb46byyf6ovykibqxqqk3fm4y/Gemini_Generated_Image_wix7e1wix7e1wix7.png";
const ELECTRIC_HP: u8 = 35;
const ELECTRIC_ATTACK: u8 = 55;
const ELECTRIC_DEFENSE: u8 = 40;
const ELECTRIC_SPATT: u8 = 50;
const ELECTRIC_SPDEF: u8 = 50;
const ELECTRIC_SPEED: u8 = 90;

#[allow(unused_const)]
// 18 Types Pokemon
const TYPE_NORMAL: u8 = 1;
const TYPE_FIRE: u8 = 2;
const TYPE_WATER: u8 = 3;
const TYPE_GRASS: u8 = 4;
const TYPE_ELECTRIC: u8 = 5;
const TYPE_ICE: u8 = 6;
const TYPE_FIGHTING: u8 = 7;
const TYPE_POISON: u8 = 8;
const TYPE_GROUND: u8 = 9;
const TYPE_FLYING: u8 = 10;
const TYPE_PSYCHIC: u8 = 11;
const TYPE_BUG: u8 = 12;
const TYPE_ROCK: u8 = 13;
const TYPE_GHOST: u8 = 14;
const TYPE_DRAGON: u8 = 15;
const TYPE_DARK: u8 = 16;
const TYPE_STEEL: u8 = 17;
const TYPE_FAIRY: u8 = 18;

#[allow(unused_const)]
// Custom Errors
const E_ALREADY_CLAIMED: u64 = 101;
const E_INVALID_POKEMON_TYPE: u64 = 102;

public struct Pokemon has key, store {
    id: UID,
    name: String,
    image_url: String,
    stats: PokemonStats,
    is_starter: bool,
    owner: address,
    created_at: u64,
}

public struct PokemonStats has drop, store {
    ptype: vector<u8>,
    hp: u8,
    attack: u8,
    defense: u8,
    spatt: u8,
    spdef: u8,
    speed: u8,
    total: u16,
    level: u8,
    experience: u32,
}

public struct StarterRegistry has key {
    id: UID,
    claimed_starters: Table<address, bool>,
}

public struct POKEMONSUI has drop {}

fun init(witness: POKEMONSUI, ctx: &mut TxContext) {
    let registry = StarterRegistry {
        id: object::new(ctx),
        claimed_starters: table::new(ctx),
    };

    transfer::share_object(registry);
}

public entry fun adopt_and_choose_pokemon(
    registry: &mut StarterRegistry,
    pokemon_type: u8,
    ctx: &mut TxContext,
) {
    let sender = tx_context::sender(ctx);
    assert!(!table::contains(&registry.claimed_starters, sender), E_ALREADY_CLAIMED);

    assert!(pokemon_type <= 3, E_INVALID_POKEMON_TYPE);

    let (name, image_url) = get_starter_metadata(pokemon_type);
    let stats = create_starter_stats(pokemon_type);

    let pokemon = Pokemon {
        id: object::new(ctx),
        name,
        image_url,
        stats,
        is_starter: true,
        owner: sender,
        created_at: tx_context::epoch(ctx),
    };

    transfer::public_transfer(pokemon, sender);
    table::add(&mut registry.claimed_starters, sender, true);
}

fun get_starter_metadata(pokemon_type: u8): (String, String) {
    let (name_bytes, image_bytes) = if (pokemon_type == 0) {
        (FIRE_STARTER_NAME, FIRE_STARTER_IMAGE)
    } else if (pokemon_type == 1) {
        (GRASS_STARTER_NAME, GRASS_STARTER_IMAGE)
    } else if (pokemon_type == 2) {
        (WATER_STARTER_NAME, WATER_STARTER_IMAGE)
    } else {
        (ELECTRIC_STARTER_NAME, ELECTRIC_STARTER_IMAGE)
    };

    (string::utf8(name_bytes), string::utf8(image_bytes))
}

fun create_starter_stats(pokemon_type: u8): PokemonStats {
    if (pokemon_type == 0) {
        let hp = FIRE_HP;
        let attack = FIRE_ATTACK;
        let defense = FIRE_DEFENSE;
        let spatt = FIRE_SPATT;
        let spdef = FIRE_SPDEF;
        let speed = FIRE_SPEED;
        let total =
            (hp as u16) + (attack as u16) + (defense as u16) + (spatt as u16) + (spdef as u16) + (speed as u16);
        PokemonStats {
            ptype: vector[0],
            hp,
            attack,
            defense,
            spatt,
            spdef,
            speed,
            total,
            level: 1,
            experience: 0,
        }
    } else if (pokemon_type == 1) {
        let hp = GRASS_HP;
        let attack = GRASS_ATTACK;
        let defense = GRASS_DEFENSE;
        let spatt = GRASS_SPATT;
        let spdef = GRASS_SPDEF;
        let speed = GRASS_SPEED;
        let total =
            (hp as u16) + (attack as u16) + (defense as u16) + (spatt as u16) + (spdef as u16) + (speed as u16);
        PokemonStats {
            ptype: vector[1],
            hp,
            attack,
            defense,
            spatt,
            spdef,
            speed,
            total,
            level: 1,
            experience: 0,
        }
    } else if (pokemon_type == 2) {
        let hp = WATER_HP;
        let attack = WATER_ATTACK;
        let defense = WATER_DEFENSE;
        let spatt = WATER_SPATT;
        let spdef = WATER_SPDEF;
        let speed = WATER_SPEED;
        let total =
            (hp as u16) + (attack as u16) + (defense as u16) + (spatt as u16) + (spdef as u16) + (speed as u16);
        PokemonStats {
            ptype: vector[2],
            hp,
            attack,
            defense,
            spatt,
            spdef,
            speed,
            total,
            level: 1,
            experience: 0,
        }
    } else if (pokemon_type == 3) {
        let hp = ELECTRIC_HP;
        let attack = ELECTRIC_ATTACK;
        let defense = ELECTRIC_DEFENSE;
        let spatt = ELECTRIC_SPATT;
        let spdef = ELECTRIC_SPDEF;
        let speed = ELECTRIC_SPEED;
        let total =
            (hp as u16) + (attack as u16) + (defense as u16) + (spatt as u16) + (spdef as u16) + (speed as u16);
        PokemonStats {
            ptype: vector[3],
            hp,
            attack,
            defense,
            spatt,
            spdef,
            speed,
            total,
            level: 1,
            experience: 0,
        }
    } else {
        abort E_INVALID_POKEMON_TYPE
    }
}
