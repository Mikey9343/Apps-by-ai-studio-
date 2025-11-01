
export type Operation = 'add' | 'subtract' | 'multiply' | 'divide';

export interface CalculatorArgs {
  operation: Operation;
  number1: number;
  number2: number;
}

export interface HistoryItem {
  type: 'user' | 'bot' | 'tool' | 'result' | 'error';
  content: string;
}
