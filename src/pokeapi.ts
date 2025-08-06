export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";

    constructor() { }

    async fetchLocations(pageURL?: string): Promise<ShallowLocationAreas> {
        const url = pageURL || `${PokeAPI.baseURL}/location-area`;

        try {
            const resp = await fetch(url);

            if (!resp.ok) {
                throw new Error(`${resp.status} ${resp.statusText}`);
            }

            const locations: ShallowLocationAreas = await resp.json();
            return locations;
        } catch (e) {
            throw new Error(`Error fetching locations: ${(e as Error).message}`);
        }
    }

    async fetchLocation(locationName: string): Promise<Location> {
        const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

        try {
            const resp = await fetch(url);

            if (!resp.ok) {
                throw new Error(`${resp.status} ${resp.statusText}`);
            }

            const location: Location = await resp.json();
            return location;
        } catch (e) {
            throw new Error(
                `Error fetching location '${locationName}': ${(e as Error).message}`,
            );
        }
    }
}


export type ShallowLocationAreas = {
    count: number;
    next: string | null;
    previous: string | null;
    results: {
        name: string;
        url: string;
    }[];
};

export type LocationArea = {
    id: number
    name: string
    game_index: number
    encounter_method_rates: EncounterMethodRate[]
    location: Location
    names: Name[]
    pokemon_encounters: PokemonEncounter[]
}

export interface EncounterMethodRate {
    encounter_method: EncounterMethod
    version_details: VersionDetail[]
}

export interface EncounterMethod {
    name: string
    url: string
}

export interface VersionDetail {
    rate: number
    version: Version
}

export interface Version {
    name: string
    url: string
}

export interface Location {
    name: string
    url: string
}

export interface Name {
    name: string
    language: Language
}

export interface Language {
    name: string
    url: string
}

export interface PokemonEncounter {
    pokemon: Pokemon
    version_details: VersionDetail2[]
}

export interface Pokemon {
    name: string
    url: string
}

export interface VersionDetail2 {
    version: Version2
    max_chance: number
    encounter_details: EncounterDetail[]
}

export interface Version2 {
    name: string
    url: string
}

export interface EncounterDetail {
    min_level: number
    max_level: number
    condition_values: any[]
    chance: number
    method: Method
}

export interface Method {
    name: string
    url: string
}