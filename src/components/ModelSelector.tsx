import React, { useState } from 'react';
import { Bot, ChevronDown } from 'lucide-react';

interface AIModel {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
}

const models: AIModel[] = [
  {
    id: 'ams-ai-pro',
    name: 'AMS AI Pro',
    description: 'Advanced reasoning and analysis',
    icon: <Bot className="h-6 w-6" />
  },
  {
    id: 'ams-ai-creative',
    name: 'AMS AI Creative',
    description: 'Creative writing and content generation',
    icon: <Bot className="h-6 w-6" />
  },
  {
    id: 'ams-ai-code',
    name: 'AMS AI Code',
    description: 'Programming and technical assistance',
    icon: <Bot className="h-6 w-6" />
  },
  {
    id: 'ams-ai-fast',
    name: 'AMS AI Fast',
    description: 'Quick responses and simple tasks',
    icon: <Bot className="h-6 w-6" />
  }
];

export const ModelSelector: React.FC = () => {
  const [selectedModel, setSelectedModel] = useState(models[0]);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-80 bg-white dark:bg-black border-r border-gray-200 dark:border-gray-800 p-4">
      <h2 className="text-lg font-bold text-black dark:text-white mb-4">AI Models</h2>
      
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-3 flex items-center justify-between hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-400"
          aria-label="Select AI Model"
        >
          <div className="flex items-center space-x-3">
            <div className="text-yellow-500">{selectedModel.icon}</div>
            <div className="text-left">
              <div className="font-medium text-black dark:text-white">{selectedModel.name}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">{selectedModel.description}</div>
            </div>
          </div>
          <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-black border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-10">
            {models.map((model) => (
              <button
                key={model.id}
                onClick={() => {
                  setSelectedModel(model);
                  setIsOpen(false);
                }}
                className={`w-full p-3 flex items-center space-x-3 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                  selectedModel.id === model.id ? 'border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20' : ''
                }`}
              >
                <div className="text-yellow-500">{model.icon}</div>
                <div className="text-left">
                  <div className="font-medium text-black dark:text-white">{model.name}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{model.description}</div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
        <h3 className="font-medium text-black dark:text-white mb-2">Selected Model</h3>
        <div className="flex items-center space-x-3">
          <div className="text-yellow-500">{selectedModel.icon}</div>
          <div>
            <div className="font-medium text-black dark:text-white">{selectedModel.name}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">{selectedModel.description}</div>
          </div>
        </div>
      </div>
    </div>
  );
};