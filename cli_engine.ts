const {Command} = require('commander')

class ClI_engine{
    program;
    constructor(){
        this.program = new Command()
    }
    

    registerCommand(commands){
        commands.forEach((commandClass) => {
            const commandInstance = new commandClass(this.program)
            commandInstance.register()
        });
    }

    run(){
        this.program.parse()
    }
}
module.exports = ClI_engine;