import { State } from "./state";

export function cleanInput(input: string): string[] {
    if (input.trim() === "") {
        return [];
    }
    return input.trim().toLowerCase().split(/\s+/);
}

export async function startREPL(state: State) {
    state.rli.prompt();

    state.rli.on("line", async (input) => {
        const words = cleanInput(input);
        if (words.length === 0) {
            state.rli.prompt();
            return;
        }

        const commandName = words[0];
        const args = words.slice(1);

        const cmd = state.commands[commandName];
        if (!cmd) {
            console.log(
                `Unknown command: "${commandName}". Type "help" for a list of commands.`,
            );
            state.rli.prompt();
            return;
        }

        try {
            await cmd.callback(state, ...args);
        } catch (e) {
            console.log((e as Error).message);
        }

        state.rli.prompt();
    });
}