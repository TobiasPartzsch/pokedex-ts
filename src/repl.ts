import { initState } from "./state.js";

export function cleanInput(input: string): string[] {
    if (input.trim() === "") {
        return [];
    }
    return input.trim().toLowerCase().split(/\s+/);
}

export function startREPL() {
    const state = initState();
    const rl = state.rli
    rl.prompt();
    rl.on("line", (input: string) => {
        const words = cleanInput(input);
        if (words.length === 0) {
            rl.prompt();
            return;
        }
        const cmd = state.commands[words[0]]
        if (!cmd) {
            console.log("Unknown command");
            rl.prompt();
            return;
        }
        cmd.callback(state);
        rl.prompt();
    });

}