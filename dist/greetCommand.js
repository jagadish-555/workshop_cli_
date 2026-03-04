"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chalk = require('chalk');
class Greet_command {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command('greet <name>')
            .description('Greet the user with their name')
            .option('-u, --uppercase', 'Display the name in uppercase')
            .action((name, options) => {
            this.sayHello(name, options.uppercase);
        });
    }
    sayHello(name, uppercase) {
        if (!name || name.trim() === '') {
            console.log(chalk.red('Error: Name cannot be empty'));
            return;
        }
        const displayName = uppercase ? name.toUpperCase() : name;
        console.log(chalk.green(`Hello, ${displayName}!`));
    }
}
module.exports = Greet_command;
