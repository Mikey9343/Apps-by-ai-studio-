
import React, { useState } from 'react';
import SendIcon from './icons/SendIcon';

interface InputBarProps {
  onUserInput: (input: string) => void;
  isLoading: boolean;
}

const InputBar: React.FC<InputBarProps> = ({ onUserInput, isLoading }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      onUserInput(inputValue);
      setInputValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center space-x-2">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="e.g., divide 1024 by 16"
        disabled={isLoading}
        className="flex-1 p-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200 text-gray-200 placeholder-gray-500 disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={isLoading || !inputValue.trim()}
        className="p-3 bg-blue-600 rounded-lg hover:bg-blue-500 disabled:bg-gray-600 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500 transition-colors duration-200"
      >
        <SendIcon className="w-6 h-6 text-white" />
      </button>
    </form>
  );
};

export default InputBar;
