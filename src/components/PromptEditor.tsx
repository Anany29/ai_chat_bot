import React, { useState } from 'react';
import { Save, Upload, FileText } from 'lucide-react';

export const PromptEditor: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [templates, setTemplates] = useState<{ name: string; content: string }[]>([
    { name: 'Creative Writing', content: 'Write a creative story about...' },
    { name: 'Code Review', content: 'Please review this code and suggest improvements...' },
    { name: 'Analysis', content: 'Analyze the following data and provide insights...' }
  ]);

  const saveTemplate = () => {
    if (prompt.trim()) {
      const name = window.prompt('Template name:');
      if (name) {
        setTemplates([...templates, { name, content: prompt }]);
      }
    }
  };

  const loadTemplate = (template: { name: string; content: string }) => {
    setPrompt(template.content);
  };

  return (
    <div className="flex-1 p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-black dark:text-white">Prompt Editor</h2>
        <div className="flex space-x-2">
          <button
            onClick={saveTemplate}
            className="inline-flex items-center px-3 py-2 border border-yellow-500 text-yellow-600 dark:text-yellow-400 rounded-md hover:bg-yellow-50 dark:hover:bg-yellow-900/20 transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-400"
            title="Save as template"
            aria-label="Save as template"
          >
            <Save className="h-4 w-4 mr-1" />
            Save
          </button>
          <div className="relative group">
            <button
              className="inline-flex items-center px-3 py-2 border border-yellow-500 text-yellow-600 dark:text-yellow-400 rounded-md hover:bg-yellow-50 dark:hover:bg-yellow-900/20 transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-400"
              title="Load template"
              aria-label="Load template"
            >
              <Upload className="h-4 w-4 mr-1" />
              Load
            </button>
            <div className="absolute top-full right-0 mt-2 w-64 bg-white dark:bg-black border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
              <div className="p-2">
                {templates.map((template, index) => (
                  <button
                    key={index}
                    onClick={() => loadTemplate(template)}
                    className="w-full text-left p-2 hover:bg-gray-50 dark:hover:bg-gray-900 rounded flex items-center space-x-2"
                  >
                    <FileText className="h-4 w-4 text-yellow-500" />
                    <span className="text-black dark:text-white">{template.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter your prompt here... Be specific about what you want the AI to help you with."
        className="w-full h-64 p-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-black dark:text-white resize-none font-mono focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
        aria-label="Enter Prompt"
      />

      <div className="mt-4 flex justify-between items-center">
        <div className="text-sm text-gray-500 dark:text-gray-400">
          {prompt.length} characters
        </div>
        <button
          disabled={!prompt.trim()}
          className="px-6 py-3 bg-yellow-500 text-black rounded-lg hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2"
        >
          Send Prompt
        </button>
      </div>
    </div>
  );
};