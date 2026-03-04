"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const { Command } = require('commander');
class CLI_engine {
    constructor() {
        this.program = new Command();
        this.program
            .name('mycli')
            .description('A feature-rich command-line tool with 10 commands and 2 API integrations')
            .version('1.0.0');
    }
    registerCommand(commands) {
        commands.forEach((commandClass) => {
            const commandInstance = new commandClass(this.program);
            commandInstance.register();
        });
    }
    run() {
        this.program.parse();
    }
}
module.exports = CLI_engine;
