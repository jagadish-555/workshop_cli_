const chalk = require('chalk')

class Greet_command {
    program: any;

    constructor(program: any) {
        this.program = program
    }

    register() {
        this.program
            .command('greet <name>')
            .description('Greet the user with their name')
            .option('-u, --uppercase', 'Display the name in uppercase')
            .action((name: string, options: any) => {
                this.sayHello(name, options.uppercase)
            })
    }

    sayHello(name: string, uppercase: boolean) {
        if (!name || name.trim() === '') {
            console.log(chalk.red('Error: Name cannot be empty'))
            return
        }
        const displayName = uppercase ? name.toUpperCase() : name
        console.log(chalk.green(`Hello, ${displayName}!`))
    }
}

module.exports = Greet_command