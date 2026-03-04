"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fs = require('fs');
const path = require('path');
const chalk = require('chalk');
class FileinfoCommand {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program
            .command('fileinfo <filename>')
            .description('Display detailed information about a file or directory')
            .action((filename) => {
            this.getFileInfo(filename);
        });
    }
    getFileInfo(filename) {
        if (!filename || filename.trim() === '') {
            console.log(chalk.red('Error: Filename cannot be empty'));
            return;
        }
        const filePath = path.resolve(filename);
        if (!fs.existsSync(filePath)) {
            console.log(chalk.red(`Error: '${filename}' does not exist`));
            return;
        }
        const stats = fs.statSync(filePath);
        const ext = path.extname(filename) || 'none';
        const sizeKB = (stats.size / 1024).toFixed(2);
        console.log(chalk.bold.blue(`\nFile Info: ${filename}`));
        console.log(chalk.white(`  Full Path    : ${filePath}`));
        console.log(chalk.white(`  Extension    : ${ext}`));
        console.log(chalk.white(`  Size         : ${stats.size} bytes (${sizeKB} KB)`));
        console.log(chalk.white(`  Created      : ${stats.birthtime.toLocaleString()}`));
        console.log(chalk.white(`  Last Modified: ${stats.mtime.toLocaleString()}`));
        console.log(chalk.white(`  Is File      : ${stats.isFile()}`));
        console.log(chalk.white(`  Is Directory : ${stats.isDirectory()}`));
        console.log(chalk.white(`  Readable     : ${Boolean(stats.mode & 0o444)}`));
        console.log(chalk.white(`  Writable     : ${Boolean(stats.mode & 0o222)}`));
    }
}
module.exports = FileinfoCommand;
