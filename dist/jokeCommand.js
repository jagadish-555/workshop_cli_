const axios = require('axios');
class Joke_command {
    constructor(program) {
        this.program = program;
    }
    register() {
        this.program.command("joke")
            .description("Tell a joke")
            .action(() => {
            this.tellJoke();
        });
    }
    async tellJoke() {
        try {
            const res = await axios.get("https://official-joke-api.appspot.com/random_joke");
            console.log(res.data);
        }
        catch (err) {
            console.log(err);
        }
    }
}
module.exports = Joke_command;
