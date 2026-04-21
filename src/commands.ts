import { commandCatch } from "./command_catch.js";
import { commandHelp } from "./command_help.js"
import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";
import { commandMap, commandMapb } from "./command_map.js"

import type { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
    return {
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
	    },
        map: {
            name: "map",
            description: "Get the next page of locations",
            callback: commandMap,
	    },
        mapb: {
            name: "mapb",
            description: "Get the previous page of locations",
            callback: commandMapb,
	    },
        catch: {
            name: "catch <pokemon_name>",
            description: "Attempt to catch a pokemon",
            callback: commandCatch,
	    },
        explore: {
            name: "explore <location_name>",
            description: "Explore a location",
            callback: commandExplore,
	    },
        inspect: {
            name: "inspect <pokemon_name>",
            description: "View details about a caught pokemon",
            callback: commandInspect,
        },
        pokedex: {
            name: "pokedex",
            description: "See all the pokemon you've caught",
            callback: commandPokedex,
        },
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
  };
}