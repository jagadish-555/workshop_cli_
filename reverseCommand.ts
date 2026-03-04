const chalk = require('chalk')

class ReverseCommand {
    program: any;

    constructor(program: any) {
        this.program = program
    }

    register() {
        this.program
            .command('reverse <text>')
            .description('Reverse a string of text')
            .option('-u, --uppercase', 'Output reversed text in uppercase')
            .action((text: string, options: any) => {
                this.reverse(text, options.uppercase)
            })
    }

    reverse(text: string, uppercase: boolean) {
        if (!text || text.trim() === '') {
            console.log(chalk.red('Error: Text cannot be empty'))
            return
        }
        let reversed = text.split('').reverse().join('')
        if (uppercase) reversed = reversed.toUpperCase()
        console.log(chalk.magenta(reversed))
    }
}

module.exports = ReverseCommand
