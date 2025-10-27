
import React from 'react';

interface SpinnerProps {
  message: string;
}

const Spinner: React.FC<SpinnerProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 p-8 bg-gray-800 bg-opacity-50 rounded-lg">
      <div className="w-16 h-16 border-4 border-t-4 border-gray-600 border-t-indigo-500 rounded-full animate-spin"></div>
      <p className="text-indigo-300 font-semibold text-lg animate-pulse">{message}</p>
    </div>
  );
};

export default Spinner;
