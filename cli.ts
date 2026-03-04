#!/usr/bin/env node

// const {Command} = require('commander')
// const { combinations } = require('mathjs')
// const axios = require('axios')

// const program = new Command()

// program
// .command("greet <name>")
// .option('-u, --uppercase', 'Display the name in uppercase')
// .action((name, options) => {
//     if (options.uppercase){
//         console.log(`hello ${name.toUpperCase()}`)
//     }
//     else{
//         console.log(`hello ${name}`)
//     }
//     })

// program
// .command("add <n1> <n2>")
// .action((n1, n2) => {console.log(Number(n1) + Number(n2))})

// program
// .command("subtract <n1> <n2>")
// .action((n1, n2) => {console.log(Number(n1) - Number(n2))})

// program
// .command("multiply <n1> <n2>")
// .action((n1, n2) => {console.log(Number(n1) * Number(n2))})

// program
// .command("divide <n1> <n2>")
// .action((n1, n2) => {
//     if (Number(n2) != 0){
//         console.log(Number(n1) + Number(n2))
//     }else {
//         console.log('Cannot Divide by zero')
//     }
// })

// program
// .command("reverse <name>")
// .action((name) => {console.log(name.split("").reverse().join(""))})

// program
// .command("nCr <n1> <n2>")
// .description((n1, n2) => {console.log(`Number of ways you can choose ${n2} numbers from a set of ${n1} numbers`)})
// .action((n1, n2) => {console.log(combinations(n1, n2))})

// program
// .command('joke')
// .description('Random Joke')
// .action( async() => {
//     try{
//         const res = await axios.get("https://official-joke-api.appspot.com/random_joke")
//         console.log(res.data)
//     }catch(err){
//         console.log(err)

//     }
// })


// program
// .command('quote')
// .description('Random Quote')
// .action( async () => {
//     try {
//         const res = await axios.get('https://zenquotes.io/api/random')
//         console.log(res.data)
//     }catch (err) {
//         console.log(err)
//     }
// })

// program
// .command('country_info <country>')
// .description('Information regarding Country, ')
// .action( async (country) => {
//     try {
//         const res = await axios.get(`https://restcountries.com/v3.1/name/${country}`)
//         console.log(res.data)
//     }catch (err) {
//         console.log(err)
//     }
// })

// program.parse()



const cli_engine = require('./cli_engine')
const greet_command = require('./greetCommand')
const add_command = require('./addCommand')
const joke_command = require('./jokeCommand')

const cli = new cli_engine()

cli.registerCommand([greet_command, add_command, joke_command])
cli.run()