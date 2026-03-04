"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chalk = require('chalk');
class ReverseCommand {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command('reverse <text>')
            .description('Reverse a string of text')
            .option('-u, --uppercase', 'Output reversed text in uppercase')
            .action((text, options) => {
            this.reverse(text, options.uppercase);
        });
    }
    reverse(text, uppercase) {
        if (!text || text.trim() === '') {
            console.log(chalk.red('Error: Text cannot be empty'));
            return;
        }
        let reversed = text.split('').reverse().join('');
        if (uppercase)
            reversed = reversed.toUpperCase();
        console.log(chalk.magenta(reversed));
    }
}
module.exports = ReverseCommand;
