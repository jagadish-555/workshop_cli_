const chalk = require('chalk')

class MultiplyCommand {
    program: any;

    constructor(program: any) {
        this.program = program
    }

    register() {
        this.program
            .command('multiply <n1> <n2>')
            .description('Multiply two numbers')
            .action((n1: string, n2: string) => {
                this.multiply(n1, n2)
            })
    }

    multiply(n1: string, n2: string) {
        const a = Number(n1)
        const b = Number(n2)
        if (isNaN(a) || isNaN(b)) {
            console.log(chalk.red('Error: Both arguments must be valid numbers'))
            return
        }
        console.log(chalk.cyan(`${a} x ${b} = ${a * b}`))
    }
}

module.exports = MultiplyCommand
