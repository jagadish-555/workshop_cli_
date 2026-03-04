#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const CLI_engine = require('./cli_engine');
const Greet_command = require('./greetCommand');
const AddCommand = require('./addCommand');
const SubtractCommand = require('./subtractCommand');
const MultiplyCommand = require('./multiplyCommand');
const DivideCommand = require('./divideCommand');
const ReverseCommand = require('./reverseCommand');
const Joke_command = require('./jokeCommand');
const QuoteCommand = require('./quoteCommand');
const FileinfoCommand = require('./fileinfoCommand');
const CoinflipCommand = require('./coinflipCommand');
const cli = new CLI_engine();
cli.registerCommand([
    Greet_command,
    AddCommand,
    SubtractCommand,
    MultiplyCommand,
    DivideCommand,
    ReverseCommand,
    Joke_command,
    QuoteCommand,
    FileinfoCommand,
    CoinflipCommand,
]);
cli.run();
