import { State } from "./state.js";

export async function commandHelp(state: State) {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:");
    console.log("");

    for (const [key, cmd] of Object.entries(state.commands)) {
        // key: the command name (string)
        // value: the CLICommand object
        const cmdName = key !== cmd.name ? ` (${cmd.name})` : "";
        console.log(`${key}${cmdName}: ${cmd.description}`);
    }

    console.log("Closing the Pokedex... Goodbye!");
    process.exit();
};