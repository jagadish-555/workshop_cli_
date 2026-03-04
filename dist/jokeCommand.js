"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const axios = require('axios');
const chalk = require('chalk');
class Joke_command {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command('joke')
            .description('Fetch a random joke from the internet')
            .action(async () => {
            await this.tellJoke();
        });
    }
    async tellJoke() {
        try {
            const res = await axios.get('https://official-joke-api.appspot.com/random_joke');
            const { setup, punchline } = res.data;
            console.log(chalk.bold.yellow(`\n${setup}`));
            console.log(chalk.green(`  ${punchline}`));
        }
        catch (err) {
            console.log(chalk.red(`Error fetching joke: ${err.message}`));
        }
    }
}
module.exports = Joke_command;
