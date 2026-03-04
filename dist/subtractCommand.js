"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chalk = require('chalk');
class SubtractCommand {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command('subtract <n1> <n2>')
            .description('Subtract second number from first')
            .action((n1, n2) => {
            this.subtract(n1, n2);
        });
    }
    subtract(n1, n2) {
        const a = Number(n1);
        const b = Number(n2);
        if (isNaN(a) || isNaN(b)) {
            console.log(chalk.red('Error: Both arguments must be valid numbers'));
            return;
        }
        console.log(chalk.cyan(`${a} - ${b} = ${a - b}`));
    }
}
module.exports = SubtractCommand;
