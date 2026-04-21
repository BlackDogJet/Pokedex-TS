import { State } from "./state.js";

export async function commandMap(state: State): Promise<void> {
    const locations = await state.pokeAPI.fetchLocations(state.nextLocationsURL ?? undefined);
    
    state.nextLocationsURL = locations.next;
    state.previousLocationsURL = locations.previous;

    for (const location of locations.results) {
        console.log(location.name);
    }
}

export async function commandMapb(state: State): Promise<void> {
    if (state.previousLocationsURL === null) {
        console.log("you're on the first page");
        return;
    }

    const locations = await state.pokeAPI.fetchLocations(state.previousLocationsURL ?? undefined);
    
    state.nextLocationsURL = locations.next;
    state.previousLocationsURL = locations.previous;

    for (const location of locations.results) {
        console.log(location.name);
    }
}