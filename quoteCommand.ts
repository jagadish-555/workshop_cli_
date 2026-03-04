const axios = require('axios')
const chalk = require('chalk')

class QuoteCommand {
    program: any;

    constructor(program: any) {
        this.program = program
    }

    register() {
        this.program
            .command('quote')
            .description('Fetch a random inspirational quote')
            .action(async () => {
                await this.getQuote()
            })
    }

    async getQuote() {
        try {
            const res = await axios.get('https://zenquotes.io/api/random')
            const data = res.data[0]
            console.log(chalk.bold.yellow(`\n"${data.q}"`))
            console.log(chalk.gray(`  — ${data.a}`))
        } catch (err: any) {
            console.log(chalk.red(`Error fetching quote: ${err.message}`))
        }
    }
}

module.exports = QuoteCommand
