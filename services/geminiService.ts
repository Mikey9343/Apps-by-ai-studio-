
import { GoogleGenAI, FunctionDeclaration, Type, GenerateContentResponse } from "@google/genai";
import { CalculatorArgs } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const calculatorFunctionDeclaration: FunctionDeclaration = {
  name: "calculator",
  description: "Performs a mathematical calculation between two numbers.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      operation: {
        type: Type.STRING,
        description: "The mathematical operation to perform.",
        enum: ["add", "subtract", "multiply", "divide"],
      },
      number1: {
        type: Type.NUMBER,
        description: "The first number in the operation.",
      },
      number2: {
        type: Type.NUMBER,
        description: "The second number in the operation.",
      },
    },
    required: ["operation", "number1", "number2"],
  },
};

const systemInstruction = `
You are an advanced mathematical assistant and interface for a secure external calculation engine.

YOUR PRIMARY GOAL:
1. Analyze the user's request, no matter how complex or conversational.
2. Translate the full mathematical request into a single, clean function call to the \`calculator\` tool.
3. DO NOT perform any math yourself or show any intermediate calculations. You must only output the structured function call.
4. If the user asks a non-math question, you must respond politely, stating that you are only capable of mathematical operations.

Examples of User Input to Tool Translation:
- User: "What is 45 plus 92?"
  - Model's Output (Function Call): calculator(operation="add", number1=45, number2=92)
- User: "Take 100 and subtract 37 from it."
  - Model's Output (Function Call): calculator(operation="subtract", number1=100, number2=37)
- User: "What's 12 multiplied by 8?"
  - Model's Output (Function Call): calculator(operation="multiply", number1=12, number2=8)
- User: "How much is 500 divided by 4?"
  - Model's Output (Function Call): calculator(operation="divide", number1=500, number2=4)
`;

export const callGemini = async (prompt: string): Promise<{ toolCall?: {name: string, args: CalculatorArgs}, text?: string }> => {
    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [{ text: prompt }] },
            config: {
              systemInstruction: systemInstruction,
              tools: [{ functionDeclarations: [calculatorFunctionDeclaration] }],
            },
        });

        const functionCalls = response.functionCalls;
        if (functionCalls && functionCalls.length > 0) {
            const call = functionCalls[0];
            return { toolCall: { name: call.name, args: call.args as CalculatorArgs } };
        } else {
            return { text: response.text };
        }
    } catch (error) {
        console.error("Error in callGemini:", error);
        throw new Error("Failed to get a response from the model.");
    }
};
