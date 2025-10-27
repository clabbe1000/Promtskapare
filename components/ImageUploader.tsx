import React, { useState, useCallback } from 'react';
import ImageIcon from './icons/ImageIcon';
import WandIcon from './icons/WandIcon';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  uploadedImageUrl: string | null;
  isLoading: boolean;
  onGeneratePrompt: () => void;
  isPromptGenerated: boolean;
  error: string | null;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, uploadedImageUrl, isLoading, onGeneratePrompt, isPromptGenerated, error }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      onImageUpload(event.target.files[0]);
    }
  };

  const handleDrop = useCallback((event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    if (event.dataTransfer.files && event.dataTransfer.files[0]) {
      onImageUpload(event.dataTransfer.files[0]);
    }
  }, [onImageUpload]);

  const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleDragEnter = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
      <h2 className="text-xl font-semibold mb-4 text-white">1. Upload Image</h2>
      <label
        htmlFor="image-upload"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        className={`relative flex justify-center items-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-200
          ${isDragging ? 'border-indigo-500 bg-gray-700' : 'border-gray-600 hover:border-indigo-500'}
          ${isLoading ? 'cursor-not-allowed opacity-50' : ''}`}
      >
        {uploadedImageUrl ? (
          <img src={uploadedImageUrl} alt="Uploaded preview" className="object-contain h-full w-full rounded-md" />
        ) : (
          <div className="text-center text-gray-400">
            <ImageIcon className="mx-auto h-12 w-12" />
            <p className="mt-2">Drag & drop an image, or click to select</p>
            <p className="text-xs">PNG, JPG, WEBP</p>
          </div>
        )}
        <input
          id="image-upload"
          type="file"
          className="sr-only"
          accept="image/png, image/jpeg, image/webp"
          onChange={handleFileChange}
          disabled={isLoading}
        />
      </label>
      {error && (
        <p className="mt-2 text-sm text-red-400">{error}</p>
      )}
      {uploadedImageUrl && !isPromptGenerated && !isLoading && (
        <button
          onClick={onGeneratePrompt}
          disabled={isLoading}
          className="mt-4 w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 disabled:bg-indigo-900 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          <WandIcon className="w-5 h-5 mr-2" />
          Create Prompt from Image
        </button>
      )}
    </div>
  );
};

export default ImageUploader;