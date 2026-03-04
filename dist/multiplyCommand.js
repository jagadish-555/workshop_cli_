"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chalk = require('chalk');
class MultiplyCommand {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command('multiply <n1> <n2>')
            .description('Multiply two numbers')
            .action((n1, n2) => {
            this.multiply(n1, n2);
        });
    }
    multiply(n1, n2) {
        const a = Number(n1);
        const b = Number(n2);
        if (isNaN(a) || isNaN(b)) {
            console.log(chalk.red('Error: Both arguments must be valid numbers'));
            return;
        }
        console.log(chalk.cyan(`${a} x ${b} = ${a * b}`));
    }
}
module.exports = MultiplyCommand;
