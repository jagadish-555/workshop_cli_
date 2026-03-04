"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chalk = require('chalk');
class DivideCommand {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command('divide <n1> <n2>')
            .description('Divide first number by second')
            .action((n1, n2) => {
            this.divide(n1, n2);
        });
    }
    divide(n1, n2) {
        const a = Number(n1);
        const b = Number(n2);
        if (isNaN(a) || isNaN(b)) {
            console.log(chalk.red('Error: Both arguments must be valid numbers'));
            return;
        }
        if (b === 0) {
            console.log(chalk.red('Error: Cannot divide by zero'));
            return;
        }
        console.log(chalk.cyan(`${a} / ${b} = ${a / b}`));
    }
}
module.exports = DivideCommand;
