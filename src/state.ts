import { createInterface, type Interface } from "readline";
import { stdin, stdout } from "process";

import { getCommands } from "./commands.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
    readline: Interface;
    commands: Record<string, CLICommand>;
    pokeAPI: PokeAPI;
    nextLocationsURL: string | null;
    previousLocationsURL: string | null;
    pokedex: Record<string, Pokemon>;
}

export function initState(): State {    
    const readLine = createInterface({
        input: stdin,
        output: stdout,
        prompt: "Pokedex > ",
    });

    const state: State = {
        readline: readLine,
        commands: getCommands(),
        pokeAPI: new PokeAPI(5 * 60 * 1000),
        nextLocationsURL: null,
        previousLocationsURL: null,
        pokedex: {},
    }

    return state
}