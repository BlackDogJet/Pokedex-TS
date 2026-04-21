import { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
    if (args.length !== 1) {
        throw new Error("you must provide a location name");
    }

    const area_name = args[0];
    const location = await state.pokeAPI.fetchLocation(area_name);

    console.log(`Exploring ${area_name}...`);
    console.log("Found Pokemon:");
    for (const encounter of location.pokemon_encounters) {
        console.log(encounter.pokemon.name);
    }
}
