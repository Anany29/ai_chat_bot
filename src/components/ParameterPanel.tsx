import React, { useState } from 'react';
import { HelpCircle, ToggleLeft, ToggleRight } from 'lucide-react';

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  tooltip: string;
}

const VerticalSlider: React.FC<SliderProps> = ({ label, value, min, max, step, onChange, tooltip }) => {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="mb-6">
      <div className="flex items-center space-x-2 mb-3">
        <label className="text-sm font-medium text-black dark:text-white">{label}</label>
        <div className="relative group">
          <HelpCircle className="h-4 w-4 text-gray-400 hover:text-yellow-500" />
          <div className="absolute left-full top-0 ml-2 w-48 p-2 bg-black text-white text-xs rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
            {tooltip}
          </div>
        </div>
      </div>
      
      <div className="relative">
        <div className="h-32 w-6 bg-gray-300 dark:bg-gray-700 rounded-full mx-auto relative">
          <div
            className="absolute bottom-0 left-0 right-0 bg-yellow-500 rounded-full transition-all"
            style={{ height: `${percentage}%` }}
          />
          <div
            className="absolute w-4 h-4 bg-yellow-500 border-2 border-white rounded-full shadow-lg transform -translate-x-1/2 -translate-y-1/2 cursor-pointer hover:scale-110 transition-transform"
            style={{ 
              left: '50%',
              bottom: `${percentage}%`
            }}
          />
        </div>
        
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="absolute inset-0 opacity-0 cursor-pointer"
          style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
          aria-label={`Adjust ${label}`}
        />
      </div>
      
      <div className="text-center mt-2">
        <span className="text-sm font-mono text-black dark:text-white">{value}</span>
      </div>
    </div>
  );
};

export const ParameterPanel: React.FC = () => {
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(2048);
  const [topP, setTopP] = useState(0.9);
  const [frequencyPenalty, setFrequencyPenalty] = useState(0);
  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <div className="w-64 bg-white dark:bg-black border-l border-gray-200 dark:border-gray-800 p-4">
      <h2 className="text-lg font-bold text-black dark:text-white mb-6">Parameters</h2>
      
      <VerticalSlider
        label="Temperature"
        value={temperature}
        min={0}
        max={2}
        step={0.1}
        onChange={setTemperature}
        tooltip="Controls randomness. Lower values make responses more focused, higher values more creative."
      />
      
      <VerticalSlider
        label="Max Tokens"
        value={maxTokens}
        min={1}
        max={4096}
        step={1}
        onChange={setMaxTokens}
        tooltip="Maximum number of tokens in the response."
      />
      
      <div className="mb-4">
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="flex items-center space-x-2 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-400 rounded"
        >
          {showAdvanced ? (
            <ToggleRight className="h-5 w-5" />
          ) : (
            <ToggleLeft className="h-5 w-5" />
          )}
          <span className="text-sm font-medium">Advanced</span>
        </button>
      </div>
      
      {showAdvanced && (
        <div className="space-y-4">
          <VerticalSlider
            label="Top P"
            value={topP}
            min={0}
            max={1}
            step={0.1}
            onChange={setTopP}
            tooltip="Controls diversity via nucleus sampling."
          />
          
          <VerticalSlider
            label="Frequency Penalty"
            value={frequencyPenalty}
            min={-2}
            max={2}
            step={0.1}
            onChange={setFrequencyPenalty}
            tooltip="Reduces repetition of tokens based on frequency."
          />
        </div>
      )}
    </div>
  );
};