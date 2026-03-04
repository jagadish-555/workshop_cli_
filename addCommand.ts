const chalk = require('chalk')

class AddCommand {
    program: any;

    constructor(program: any) {
        this.program = program
    }

    register() {
        this.program
            .command('add <n1> <n2>')
            .description('Add two numbers')
            .action((n1: string, n2: string) => {
                this.add(n1, n2)
            })
    }

    add(n1: string, n2: string) {
        const a = Number(n1)
        const b = Number(n2)
        if (isNaN(a) || isNaN(b)) {
            console.log(chalk.red('Error: Both arguments must be valid numbers'))
            return
        }
        console.log(chalk.cyan(`${a} + ${b} = ${a + b}`))
    }
}

module.exports = AddCommand