

const cli_engine = require('./cli_engine')
const greet_command = require('./greetCommand')
const add_command = require('./addCommand')
const joke_command = require('./jokeCommand')

const cli = new cli_engine()

cli.registerCommand([greet_command, add_command, joke_command])
cli.run()