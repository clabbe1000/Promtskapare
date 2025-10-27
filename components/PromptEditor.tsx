import React from 'react';
import SaveIcon from './icons/SaveIcon';
import GenerateIcon from './icons/GenerateIcon';

interface PromptEditorProps {
  prompt: string;
  onPromptChange: (newPrompt: string) => void;
  title: string;
  onTitleChange: (newTitle: string) => void;
  onGenerate: () => void;
  onSave: () => void;
  isLoading: boolean;
  canSave: boolean;
  isPromptGenerated: boolean;
  error: string | null;
}

const PromptEditor: React.FC<PromptEditorProps> = ({ prompt, onPromptChange, title, onTitleChange, onGenerate, onSave, isLoading, canSave, isPromptGenerated, error }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
      <h2 className="text-xl font-semibold mb-4 text-white">2. Edit Prompt & Generate</h2>
      <div>
        <label htmlFor="prompt-text" className="sr-only">Prompt Text</label>
        <textarea
          id="prompt-text"
          value={prompt}
          onChange={(e) => onPromptChange(e.target.value)}
          placeholder={isPromptGenerated ? "Edit the generated prompt..." : "Upload an image to generate a prompt."}
          rows={6}
          className="w-full bg-gray-900 border border-gray-700 rounded-md p-3 text-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          disabled={!isPromptGenerated || isLoading}
        />
      </div>

      {isPromptGenerated && (
        <div className="mt-4">
            <label htmlFor="prompt-title" className="block text-sm font-medium text-gray-300 mb-1">Prompt Title</label>
            <input
                type="text"
                id="prompt-title"
                value={title}
                onChange={(e) => onTitleChange(e.target.value)}
                placeholder="Enter a title to save your prompt..."
                className="w-full bg-gray-900 border border-gray-700 rounded-md p-3 text-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                disabled={isLoading}
            />
        </div>
      )}

      <div className="mt-4 flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
        <button
          onClick={onGenerate}
          disabled={!prompt || isLoading}
          className="flex-1 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 disabled:bg-indigo-900 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          <GenerateIcon className="w-5 h-5 mr-2" />
          Generate Image
        </button>
        <button
          onClick={onSave}
          disabled={!canSave || isLoading}
          className="flex-1 inline-flex items-center justify-center px-6 py-3 border border-gray-600 text-base font-medium rounded-md text-gray-300 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-gray-500 disabled:border-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors"
        >
          <SaveIcon className="w-5 h-5 mr-2" />
          Save Prompt
        </button>
      </div>
      {error && (
        <p className="mt-4 text-sm text-red-400 text-center">{error}</p>
      )}
    </div>
  );
};

export default PromptEditor;