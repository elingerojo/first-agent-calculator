import { deepSeek } from '@ai-sdk/deepseek';
import { generateText, tool, isStepCount } from 'ai';
import { z } from 'zod';
import * as dotenv from 'dotenv';

// Load DeepSeek API key from .env file
dotenv.config();

// 1. Define the mathematical tools for our agent
const calculatorTools = {
  add: tool({
    description: 'Add two numbers together',
    inputSchema: z.object({
      a: z.number().describe('The first number'),
      b: z.number().describe('The second number'),
    }),
    execute: async ({ a, b }) => {
      console.log(`\n[Tool Executing] Adding ${a} + ${b}...`);
      return { result: a + b };
    },
  }),

  subtract: tool({
    description: 'Subtract the second number (b) from the first number (a)',
    inputSchema: z.object({
      a: z.number().describe('The first number'),
      b: z.number().describe('The number to subtract'),
    }),
    execute: async ({ a, b }) => {
      console.log(`\n[Tool Executing] Subtracting ${a} - ${b}...`);
      return { result: a - b };
    },
  }),

  multiply: tool({
    description: 'Multiply two numbers together',
    inputSchema: z.object({
      a: z.number().describe('The first number'),
      b: z.number().describe('The second number'),
    }),
    execute: async ({ a, b }) => {
      console.log(`\n[Tool Executing] Multiplying ${a} * ${b}...`);
      return { result: a * b };
    },
  }),

  divide: tool({
    description: 'Divide the first number (a) by the second number (b)',
    inputSchema: z.object({
      a: z.number().describe('The dividend (numerator)'),
      b: z.number().describe('The divisor (denominator)'),
    }),
    execute: async ({ a, b }) => {
      console.log(`\n[Tool Executing] Dividing ${a} / ${b}...`);
      if (b === 0) return { error: 'Cannot divide by zero' };
      return { result: a / b };
    },
  }),
};

// 2. Define the agent execution runtime
async function runCalculatorAgent(userPrompt: string) {
  console.log(`User Query: "${userPrompt}"`);
  console.log('--------------------------------------------------');

  try {
    const response = await generateText({
      model: deepSeek('deepseek-chat'), 
      system: `You are an elite math assistant agent. 
      You must always use your provided calculation tools to compute math results. 
      Do not try to guess or compute math inside your head. 
      Break complex word problems down into individual step-by-step tool calls.`,
      prompt: userPrompt,
      tools: calculatorTools,
      // maxSteps allows the agent to loop through multiple sequential calculations
      stopWhen: isStepCount(10),
    });

    console.log('--------------------------------------------------');
    console.log('Final Agent Response:\n', response.text);
  } catch (error) {
    console.error('Agent execution error:', error);
  }
}

// 3. Challenge the agent with a multi-step word problem
runCalculatorAgent(
  'I started with $150. I bought 3 books that cost $12 each, and then received a 15% bonus on my remaining cash. How much money do I have now?'
);
