import React from 'react';
import { useTheme } from './hooks/useTheme';
import { ThemeToggle } from './components/ThemeToggle';
import { ModelSelector } from './components/ModelSelector';
import { PromptEditor } from './components/PromptEditor';
import { ParameterPanel } from './components/ParameterPanel';
import { OutputArea } from './components/OutputArea';

function App() {
  const { theme, toggleTheme } = useTheme();

  React.useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white font-mono">
      {/* Header */}
      <header className="h-16 bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-6">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-black dark:text-white">
            AI Chat Interface
          </h1>
          <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
        </div>
        
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </header>

      {/* Main Layout */}
      <div className="flex h-[calc(100vh-4rem)]">
        {/* Left Sidebar - Model Selection */}
        <ModelSelector />
        
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Prompt Editor */}
          <div className="flex-1 flex">
            <PromptEditor />
            
            {/* Right Sidebar - Parameters */}
            <ParameterPanel />
          </div>
          
          {/* Output Area */}
          <div className="h-80">
            <OutputArea />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;