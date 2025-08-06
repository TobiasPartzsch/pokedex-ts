import { State } from "../state.js";

export async function commandExit(state: State) {
    console.log("Closing the Pokedex... Goodbye!");
    state.rli.close();
    state.pokeAPI.closeCache();
    process.exit();
};