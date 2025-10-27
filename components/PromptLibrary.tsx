import React from 'react';
import type { PromptItem } from '../types';

interface PromptLibraryProps {
  prompts: PromptItem[];
  onSelectPrompt: (prompt: PromptItem) => void;
  onDeletePrompt: (id: string) => void;
  isLoading: boolean;
}

const PromptLibrary: React.FC<PromptLibraryProps> = ({ prompts, onSelectPrompt, onDeletePrompt, isLoading }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-lg mt-8">
      <h2 className="text-xl font-semibold mb-4 text-white">Prompt Library</h2>
      {prompts.length === 0 ? (
        <p className="text-gray-400">Your saved prompts will appear here.</p>
      ) : (
        <ul className="space-y-3 max-h-96 overflow-y-auto pr-2">
          {prompts.map((prompt, index) => (
            <li key={prompt.id} className="group bg-gray-700 rounded-md p-3 flex justify-between items-start transition-shadow hover:shadow-md">
              <div
                className="flex-1 cursor-pointer"
                onClick={() => !isLoading && onSelectPrompt(prompt)}
              >
                <h3 className="font-semibold text-indigo-300">{index + 1}. {prompt.title}</h3>
                <p className="text-gray-300 text-sm mt-1 truncate group-hover:whitespace-normal group-hover:overflow-visible">
                  {prompt.text}
                </p>
              </div>
              <button
                onClick={() => onDeletePrompt(prompt.id)}
                disabled={isLoading}
                className="ml-4 text-gray-500 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 disabled:opacity-25"
                aria-label="Delete prompt"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PromptLibrary;
