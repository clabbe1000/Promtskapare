import React, { useState, useEffect, useCallback } from 'react';
import type { PromptItem, LoadingState, EnhancementType } from './types';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import PromptLibrary from './components/PromptLibrary';
import PromptEditor from './components/PromptEditor';
import GeneratedImage from './components/GeneratedImage';
import { fileToBase64 } from './utils/imageUtils';
import { generatePromptFromImage, generateImageFromPrompt, enhanceImage } from './services/geminiService';

const App: React.FC = () => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [editedPrompt, setEditedPrompt] = useState<string>('');
  const [promptTitle, setPromptTitle] = useState<string>('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [savedPrompts, setSavedPrompts] = useState<PromptItem[]>([]);
  const [loadingState, setLoadingState] = useState<LoadingState>({ active: false, message: '' });
  const [uploaderError, setUploaderError] = useState<string | null>(null);
  const [editorError, setEditorError] = useState<string | null>(null);
  const [resultError, setResultError] = useState<string | null>(null);
  const [promptGeneratedFromImage, setPromptGeneratedFromImage] = useState<boolean>(false);

  useEffect(() => {
    try {
      const storedPrompts = localStorage.getItem('promptLibrary');
      if (storedPrompts) {
        setSavedPrompts(JSON.parse(storedPrompts));
      }
    } catch (e) {
      console.error("Failed to load prompts from localStorage", e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('promptLibrary', JSON.stringify(savedPrompts));
    } catch (e) {
      console.error("Failed to save prompts to localStorage", e);
    }
  }, [savedPrompts]);

  const clearAllErrors = useCallback(() => {
    setUploaderError(null);
    setEditorError(null);
    setResultError(null);
  }, []);

  const handleImageUpload = useCallback(async (file: File) => {
    clearAllErrors();
    setLoadingState({ active: true, message: 'Uploading image...' });
    setGeneratedImage(null);
    setPromptGeneratedFromImage(false);
    setEditedPrompt('');
    setPromptTitle('');

    try {
      const base64Image = await fileToBase64(file);
      setUploadedImage(base64Image);
    } catch (err) {
      setUploaderError(err instanceof Error ? err.message : 'An unknown error occurred while uploading.');
    } finally {
      setLoadingState({ active: false, message: '' });
    }
  }, [clearAllErrors]);

  const handleGeneratePrompt = useCallback(async () => {
    if (!uploadedImage) {
      setEditorError("Please upload an image first.");
      return;
    }
    setEditorError(null);
    setResultError(null);
    setLoadingState({ active: true, message: 'Crafting prompt...' });
    setPromptTitle('');
    try {
      const prompt = await generatePromptFromImage(uploadedImage);
      setEditedPrompt(prompt);
      setPromptGeneratedFromImage(true);
    } catch (err) {
      setEditorError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setLoadingState({ active: false, message: '' });
    }
  }, [uploadedImage]);

  const handleGenerateImage = useCallback(async () => {
    if (!uploadedImage) {
      setResultError("Please upload an image first to provide a face reference for the new generation.");
      return;
    }
    setResultError(null);
    setLoadingState({ active: true, message: 'Generating masterpiece...' });
    try {
      const image = await generateImageFromPrompt(editedPrompt, uploadedImage);
      setGeneratedImage(image);
    } catch (err) {
      setResultError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setLoadingState({ active: false, message: '' });
    }
  }, [editedPrompt, uploadedImage]);

  const handleEnhanceImage = useCallback(async (type: EnhancementType) => {
      if (!generatedImage) return;
      setResultError(null);
      const message = type === 'enlarge' ? 'Upscaling image...' : 'Fixing image...';
      setLoadingState({ active: true, message });
      try {
          const enhanced = await enhanceImage(generatedImage, type);
          setGeneratedImage(enhanced);
      } catch (err) {
          setResultError(err instanceof Error ? err.message : 'An unknown error occurred.');
      } finally {
          setLoadingState({ active: false, message: '' });
      }
  }, [generatedImage]);

  const handleSavePrompt = useCallback(() => {
    setEditorError(null);
    const trimmedPrompt = editedPrompt.trim();
    const trimmedTitle = promptTitle.trim();

    if (!trimmedPrompt || !trimmedTitle) {
      return;
    }
    
    if (savedPrompts.some(p => p.title.toLowerCase() === trimmedTitle.toLowerCase())) {
      setEditorError("A prompt with this title already exists. Please choose a unique title.");
      return;
    }

    const newPrompt: PromptItem = { id: Date.now().toString(), title: trimmedTitle, text: trimmedPrompt };
    setSavedPrompts(prev => [newPrompt, ...prev]);
    
    setPromptTitle(''); 
  }, [editedPrompt, promptTitle, savedPrompts]);

  const handleDeletePrompt = useCallback((id: string) => {
    setEditorError(null);
    setSavedPrompts(prev => prev.filter(p => p.id !== id));
  }, []);
  
  const handleSelectPrompt = useCallback((prompt: PromptItem) => {
    setEditorError(null);
    setResultError(null);
    setEditedPrompt(prompt.text);
    setPromptTitle(prompt.title);
    setPromptGeneratedFromImage(true);
  }, []);
  
  const handlePromptChange = (newPrompt: string) => {
    if (editorError) setEditorError(null);
    setEditedPrompt(newPrompt);
  };
  
  const handleTitleChange = (newTitle: string) => {
    if (editorError) setEditorError(null);
    setPromptTitle(newTitle);
  };

  const canSave = editedPrompt.trim().length > 0 && promptTitle.trim().length > 0;

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <aside className="lg:col-span-4 xl:col-span-3 space-y-8">
            <ImageUploader 
              onImageUpload={handleImageUpload} 
              uploadedImageUrl={uploadedImage}
              isLoading={loadingState.active}
              onGeneratePrompt={handleGeneratePrompt}
              isPromptGenerated={promptGeneratedFromImage}
              error={uploaderError}
            />
            <PromptLibrary 
              prompts={savedPrompts}
              onSelectPrompt={handleSelectPrompt}
              onDeletePrompt={handleDeletePrompt}
              isLoading={loadingState.active}
            />
          </aside>
          
          <div className="lg:col-span-8 xl:col-span-9 space-y-8">
            <PromptEditor 
              prompt={editedPrompt}
              onPromptChange={handlePromptChange}
              title={promptTitle}
              onTitleChange={handleTitleChange}
              onGenerate={handleGenerateImage}
              onSave={handleSavePrompt}
              isLoading={loadingState.active}
              canSave={canSave}
              isPromptGenerated={promptGeneratedFromImage}
              error={editorError}
            />
            <GeneratedImage 
              imageUrl={generatedImage}
              isLoading={loadingState.active}
              loadingMessage={loadingState.message}
              onEnhance={handleEnhanceImage}
              error={resultError}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;