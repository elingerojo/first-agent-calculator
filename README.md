# Calculadora — AI-Powered Math Agent

A TypeScript calculator agent powered by **DeepSeek** and the **Vercel AI SDK**. This agent solves multi-step math word problems by intelligently chaining tool calls (add, subtract, multiply, divide) instead of guessing answers.

## Prerequisites

Before running this project, make sure you have **Node.js** installed on your machine.

### Check if Node.js is installed (Windows)

Open **Command Prompt**, **PowerShell**, or **Windows Terminal** and run:

```powershell
node --version
```

If you see a version number (e.g., `v18.0.0` or higher), Node.js is already installed. If you get an error like `'node' is not recognized`, follow the instructions below to install it.

### Install Node.js on Windows

1. Go to [https://nodejs.org](https://nodejs.org) and download the **LTS** (Long Term Support) Windows Installer (`.msi`).
2. Run the installer — **leave all default options checked** (this automatically adds Node.js to your system `PATH`).
3. After installation, **restart your terminal** (or open a new one) and verify:

```powershell
node --version
npm --version
```

Both commands should print a version number.

> **Troubleshooting:** If `node` is still not recognized after installation, restart your computer so the system `PATH` updates take effect.

## Setup

### 1. Clone or download the repository

```powershell
git clone <repository-url>
cd Calculadora
```

Or simply open the `Calculadora` folder in **VS Code** or your preferred editor.

### 2. Install dependencies

In the project root directory, run:

```powershell
npm install
```

### 3. Configure environment variables

This project requires a **DeepSeek API key** to work. Create a `.env` file in the project root folder with the following content:

```env
DEEPSEEK_API_KEY=sk-your-deepseek-api-key-here
```

**On Windows, you can create the `.env` file in several ways:**

- **In VS Code:** Right-click in the Explorer panel → New File → name it `.env`
- **In PowerShell:** Run `New-Item -Name ".env" -ItemType File`
- **In Notepad:** Save a new file as `.env` (make sure it's not `.env.txt`)

> **Note:** You can obtain a DeepSeek API key by signing up at [https://platform.deepseek.com](https://platform.deepseek.com).

## Running the Calculator Agent

Run the agent directly with `tsx` (TypeScript executor, already included as a dev dependency):

```powershell
npx tsx src/calculator/calculator.ts
```

You should see output similar to:

```
User Query: "I started with $150. I bought 3 books that cost $12 each, and then received a 15% bonus on my remaining cash. How much money do I have now?"
--------------------------------------------------
[Tool Executing] Multiplying 3 * 12...
[Tool Executing] Subtracting 150 - 36...
[Tool Executing] Multiplying 114 * 0.15...
[Tool Executing] Adding 114 + 17.1...
--------------------------------------------------
Final Agent Response:
 You start with $150...
```

The agent works through the problem step-by-step, showing each tool call and the final computed response.

## How It Works

The agent is built with four core math tools — [`add`](calculator.ts:17), [`subtract`](calculator.ts:29), [`multiply`](calculator.ts:41), [`divide`](calculator.ts:53) — that the AI calls via the [`generateText`](calculator.ts:67) function from the Vercel AI SDK. The system prompt instructs the model to always use these tools rather than hallucinating answers, and the `maxSteps` parameter allows up to 10 sequential tool calls to break down complex problems.

## Tech Stack

| Dependency | Purpose |
|---|---|
| [`ai`](https://www.npmjs.com/package/ai) | Vercel AI SDK — runtime for AI agent execution |
| [`@ai-sdk/deepseek`](https://www.npmjs.com/package/@ai-sdk/deepseek) | DeepSeek provider for the AI SDK |
| [`zod`](https://zod.dev) | Schema validation for tool input parameters |
| [`dotenv`](https://www.npmjs.com/package/dotenv) | Loads the DeepSeek API key from `.env` |
| [`tsx`](https://www.npmjs.com/package/tsx) | Runs TypeScript files directly without a build step |
| [`typescript`](https://www.typescriptlang.org) | TypeScript compiler and language support |
