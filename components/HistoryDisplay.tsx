
import React from 'react';
import { HistoryItem } from '../types';
import UserIcon from './icons/UserIcon';
import BotIcon from './icons/BotIcon';

interface HistoryDisplayProps {
  history: HistoryItem[];
  isLoading: boolean;
}

const HistoryItemCard: React.FC<{ item: HistoryItem }> = ({ item }) => {
    const getCardStyle = () => {
        switch (item.type) {
            case 'user':
                return "bg-gray-800 self-end";
            case 'bot':
            case 'tool':
            case 'result':
                return "bg-blue-900/40 self-start";
            case 'error':
                return "bg-red-900/40 self-start";
            default:
                return "bg-gray-700 self-start";
        }
    };

    const getIcon = () => {
        switch (item.type) {
            case 'user':
                return <UserIcon className="w-6 h-6 text-teal-300" />;
            case 'bot':
            case 'tool':
            case 'result':
            case 'error':
                return <BotIcon className="w-6 h-6 text-blue-400" />;
            default:
                return null;
        }
    };
    
    const getContentStyle = () => {
         switch (item.type) {
            case 'tool':
                return "font-mono text-sm text-green-300 bg-black/30 p-3 rounded-md";
            case 'result':
                return "font-semibold text-lg text-teal-200";
            case 'error':
                return "text-red-300";
            default:
                return "text-gray-200";
         }
    };

    return (
        <div className={`w-full flex ${item.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-2xl w-full flex gap-3 p-4 rounded-lg shadow-md ${getCardStyle()}`}>
                <div className="flex-shrink-0">{getIcon()}</div>
                <div className="flex-grow pt-0.5">
                    <p className={getContentStyle()}>{item.content}</p>
                </div>
            </div>
        </div>
    );
};


const LoadingIndicator: React.FC = () => (
    <div className="flex justify-start max-w-2xl w-full">
        <div className="flex gap-3 p-4 rounded-lg shadow-md bg-blue-900/40 self-start">
            <BotIcon className="w-6 h-6 text-blue-400" />
            <div className="flex items-center space-x-2 pt-1">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            </div>
        </div>
    </div>
);


const HistoryDisplay: React.FC<HistoryDisplayProps> = ({ history, isLoading }) => {
  return (
    <>
      {history.map((item, index) => (
        <HistoryItemCard key={index} item={item} />
      ))}
      {isLoading && <LoadingIndicator />}
    </>
  );
};

export default HistoryDisplay;
