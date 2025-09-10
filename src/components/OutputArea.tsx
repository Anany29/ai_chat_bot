import React, { useState } from 'react';
import { Copy, Download, Check } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export const OutputArea: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'user',
      content: 'Hello! Can you help me understand how machine learning works?',
      timestamp: new Date(Date.now() - 5 * 60 * 1000)
    },
    {
      id: '2',
      type: 'assistant',
      content: `Machine learning is a subset of artificial intelligence that enables computers to learn and improve from data without being explicitly programmed for every task. Here are the key concepts:

1. **Training Data**: The algorithm learns patterns from historical data
2. **Algorithms**: Mathematical models that process the data
3. **Prediction**: Using learned patterns to make predictions on new data
4. **Feedback Loop**: Continuous improvement through new data

Common types include:
- Supervised Learning (labeled data)
- Unsupervised Learning (unlabeled data)  
- Reinforcement Learning (reward-based)

The process involves feeding data to algorithms, which then identify patterns and relationships to make predictions or decisions on new, unseen data.`,
      timestamp: new Date(Date.now() - 4 * 60 * 1000)
    }
  ]);
  
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyToClipboard = async (content: string, id: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const downloadJSON = (message: Message) => {
    const dataStr = JSON.stringify(message, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `message-${message.id}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className="flex-1 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="h-full flex flex-col">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-3xl relative group ${
                message.type === 'user' 
                  ? 'bg-yellow-500 text-black' 
                  : 'bg-white dark:bg-black border border-gray-200 dark:border-gray-700'
              } rounded-lg p-4 shadow-sm`}>
                
                {message.type === 'assistant' && (
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-1">
                    <button
                      onClick={() => copyToClipboard(message.content, message.id)}
                      className="p-1 hover:bg-yellow-100 dark:hover:bg-yellow-900/20 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-400"
                      title="Copy to clipboard"
                      aria-label="Copy to clipboard"
                    >
                      {copiedId === message.id ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                      )}
                    </button>
                    <button
                      onClick={() => downloadJSON(message)}
                      className="p-1 hover:bg-yellow-100 dark:hover:bg-yellow-900/20 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-400"
                      title="Download JSON"
                      aria-label="Download JSON"
                    >
                      <Download className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                    </button>
                  </div>
                )}
                
                <div className={`font-mono text-sm whitespace-pre-wrap ${
                  message.type === 'user' 
                    ? 'text-black' 
                    : 'text-black dark:text-white'
                }`}>
                  {message.content}
                </div>
                
                <div className={`text-xs mt-2 ${
                  message.type === 'user' 
                    ? 'text-black/70' 
                    : 'text-gray-500 dark:text-gray-400'
                }`}>
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};