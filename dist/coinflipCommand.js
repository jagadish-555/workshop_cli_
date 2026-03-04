"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chalk = require('chalk');
class CoinflipCommand {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command('coinflip')
            .description('Flip a coin and get heads or tails')
            .option('-n, --times <n>', 'Number of times to flip the coin', '1')
            .action((options) => {
            const times = parseInt(options.times);
            this.flip(times);
        });
    }
    flip(times) {
        if (isNaN(times) || times < 1) {
            console.log(chalk.red('Error: --times must be a positive integer'));
            return;
        }
        let heads = 0;
        let tails = 0;
        for (let i = 0; i < times; i++) {
            const result = Math.random() < 0.5 ? 'Heads' : 'Tails';
            if (result === 'Heads') {
                heads++;
                console.log(chalk.yellow(`Flip ${i + 1}: ${result}`));
            }
            else {
                tails++;
                console.log(chalk.blue(`Flip ${i + 1}: ${result}`));
            }
        }
        if (times > 1) {
            console.log(chalk.bold(`\nResults: ${heads} Heads, ${tails} Tails`));
        }
    }
}
module.exports = CoinflipCommand;
