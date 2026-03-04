# mycli

A feature-rich command-line tool built with Node.js, TypeScript, and Commander.js. Includes 10 commands, 2 API integrations, colored output, input validation, and flags/options.

---

## Setup Instructions

### Prerequisites

- Node.js v16 or higher
- npm v7 or higher

### Installation

```bash
git clone https://github.com/jagadish-555/workshop_cli_.git
cd workshop_cli_
npm install
```

### Build

```bash
npx tsc
```

### Link globally (to use `mycli` anywhere)

```bash
npm link
```

---

## Available Commands

### Greet

```bash
mycli greet <name>
mycli greet <name> -u
```

Greets the user by name. Use `-u` / `--uppercase` to display the name in uppercase.

---

### Add

```bash
mycli add <n1> <n2>
```

Adds two numbers and prints the result.

---

### Subtract

```bash
mycli subtract <n1> <n2>
```

Subtracts the second number from the first.

---

### Multiply

```bash
mycli multiply <n1> <n2>
```

Multiplies two numbers together.

---

### Divide

```bash
mycli divide <n1> <n2>
```

Divides the first number by the second. Validates against division by zero.

---

### Reverse

```bash
mycli reverse <text>
mycli reverse <text> -u
```

Reverses a string of text. Use `-u` / `--uppercase` to output the result in uppercase.

---

### Joke (API)

```bash
mycli joke
```

Fetches a random joke from the [Official Joke API](https://official-joke-api.appspot.com).

---

### Quote (API)

```bash
mycli quote
```

Fetches a random inspirational quote from [ZenQuotes](https://zenquotes.io).

---

### File Info

```bash
mycli fileinfo <filename>
```

Displays detailed information about a file or directory (size, extension, created/modified dates, permissions).

---

### Coin Flip

```bash
mycli coinflip
mycli coinflip -n 5
```

Flips a coin. Use `-n` / `--times <n>` to flip multiple times and get a summary.

---

## Version

```bash
mycli --version
```

---

## Help

```bash
mycli --help
mycli <command> --help
```

---

## API Integrations

| API | Endpoint | Used By |
|---|---|---|
| Official Joke API | `official-joke-api.appspot.com` | `joke` |
| ZenQuotes | `zenquotes.io` | `quote` |

---

## Tech Stack

- **TypeScript**
- **Node.js**
- **Commander.js** — CLI framework
- **Chalk** — Colored terminal output
- **Axios** — HTTP requests
