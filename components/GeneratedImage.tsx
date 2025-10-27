import React from 'react';
import type { EnhancementType } from '../types';
import Spinner from './Spinner';
import ImageIcon from './icons/ImageIcon';
import EnhanceIcon from './icons/EnhanceIcon';
import ErrorIcon from './icons/ErrorIcon';

interface GeneratedImageProps {
  imageUrl: string | null;
  isLoading: boolean;
  loadingMessage: string;
  onEnhance: (type: EnhancementType) => void;
  error: string | null;
}

const GeneratedImage: React.FC<GeneratedImageProps> = ({ imageUrl, isLoading, loadingMessage, onEnhance, error }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-lg mt-8">
      <h2 className="text-xl font-semibold mb-4 text-white">3. Result</h2>
      <div className="w-full aspect-square bg-gray-900 rounded-lg flex items-center justify-center relative overflow-hidden">
        {isLoading ? (
          <Spinner message={loadingMessage} />
        ) : error ? (
          <div className="text-center text-red-400 p-4">
            <ErrorIcon className="mx-auto h-24 w-24" />
            <p className="mt-4 text-lg font-semibold">Action Failed</p>
            <p className="mt-1 text-sm">{error}</p>
          </div>
        ) : imageUrl ? (
          <>
            <img src={imageUrl} alt="Generated art" className="object-contain h-full w-full" />
            <div className="absolute bottom-4 right-4 flex space-x-3 opacity-0 hover:opacity-100 transition-opacity duration-300 bg-gray-900 bg-opacity-70 p-2 rounded-lg">
                <button 
                  onClick={() => onEnhance('enlarge')} 
                  className="flex items-center px-3 py-2 text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
                  title="Enlarge Image"
                >
                    <EnhanceIcon className="w-4 h-4 mr-1.5" />
                    Enlarge
                </button>
                <button 
                  onClick={() => onEnhance('fix')} 
                  className="flex items-center px-3 py-2 text-sm font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700 transition-colors"
                  title="Fix Image"
                >
                    <EnhanceIcon className="w-4 h-4 mr-1.5" />
                    Fix
                </button>
            </div>
          </>
        ) : (
          <div className="text-center text-gray-500">
            <ImageIcon className="mx-auto h-24 w-24" />
            <p className="mt-4 text-lg">Your generated image will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GeneratedImage;