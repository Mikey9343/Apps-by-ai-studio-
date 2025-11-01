
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { HistoryItem, CalculatorArgs } from './types';
import { callGemini } from './services/geminiService';
import HistoryDisplay from './components/HistoryDisplay';
import InputBar from './components/InputBar';

const App: React.FC = () => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollableContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollableContainerRef.current) {
      scrollableContainerRef.current.scrollTop = scrollableContainerRef.current.scrollHeight;
    }
  }, [history]);

  const mockCalculator = (args: CalculatorArgs): number => {
    const { operation, number1, number2 } = args;
    switch (operation) {
      case 'add':
        return number1 + number2;
      case 'subtract':
        return number1 - number2;
      case 'multiply':
        return number1 * number2;
      case 'divide':
        if (number2 === 0) throw new Error("Division by zero.");
        return number1 / number2;
      default:
        throw new Error(`Unknown operation: ${operation}`);
    }
  };

  const handleUserInput = useCallback(async (userInput: string) => {
    if (!userInput.trim() || isLoading) return;

    setIsLoading(true);
    const userHistoryItem: HistoryItem = { type: 'user', content: userInput };
    setHistory(prev => [...prev, userHistoryItem]);

    try {
      const result = await callGemini(userInput);

      if (result.toolCall) {
        const { name, args } = result.toolCall;
        const toolCallString = `${name}(operation="${args.operation}", number1=${args.number1}, number2=${args.number2})`;
        const toolCallItem: HistoryItem = { type: 'tool', content: toolCallString };
        
        setHistory(prev => [...prev, toolCallItem]);

        // Simulate external calculation
        setTimeout(() => {
            try {
                const calculationResult = mockCalculator(args);
                const resultItem: HistoryItem = { type: 'result', content: `Result: ${calculationResult}` };
                setHistory(prev => [...prev, resultItem]);
            } catch (calcError) {
                const errorItem: HistoryItem = { type: 'error', content: (calcError as Error).message };
                setHistory(prev => [...prev, errorItem]);
            }
             setIsLoading(false);
        }, 500);


      } else if (result.text) {
        const botTextItem: HistoryItem = { type: 'bot', content: result.text };
        setHistory(prev => [...prev, botTextItem]);
        setIsLoading(false);
      }

    } catch (error) {
      console.error("Error calling Gemini API:", error);
      const errorItem: HistoryItem = { type: 'error', content: "Sorry, an error occurred while processing your request." };
      setHistory(prev => [...prev, errorItem]);
      setIsLoading(false);
    }
  }, [isLoading]);

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-gray-100 font-sans">
      <header className="p-4 bg-gray-800/50 backdrop-blur-sm border-b border-blue-500/30 shadow-lg">
        <h1 className="text-2xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">
          Mathematical Assistant
        </h1>
        <p className="text-center text-sm text-gray-400 mt-1">
            Translating natural language into structured function calls.
        </p>
      </header>

      <main ref={scrollableContainerRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        {history.length === 0 && !isLoading && (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <p className="text-lg">Ask me a math question to begin.</p>
                <p className="text-sm">e.g., "What is 45 plus 92?"</p>
            </div>
        )}
        <HistoryDisplay history={history} isLoading={isLoading} />
      </main>

      <footer className="p-4 bg-gray-900 border-t border-blue-500/30">
        <InputBar onUserInput={handleUserInput} isLoading={isLoading} />
      </footer>
    </div>
  );
};

export default App;
