import { createInterface } from 'node:readline';
import { CLICommand } from './command.js';
import { commandExit } from './command_exit.js';
import { commandHelp } from './command_help.js';

export function cleanInput(input: string): string[] {
    if (input.trim() === "") {
        return [];
    }
    return input.trim().toLowerCase().split(/\s+/);
}

export function startREPL() {
    const registeredCommands = getCommands();
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: ">",
    });
    rl.prompt();
    rl.on("line", (input: string) => {
        const words = cleanInput(input);
        if (words.length === 0) {
            rl.prompt();
            return;
        }
        const cmd = registeredCommands[words[0]]
        if (!cmd) {
            console.log("Unknown command");
            rl.prompt();
            return;
        }
        cmd.callback(registeredCommands);
        rl.prompt();
    });
}

export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays how to use all registered commands",
            callback: commandHelp,
        },
        // can add more commands here
    };
}