
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex items-center space-x-3">
         <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-indigo-400" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
        <div>
          <h1 className="text-3xl font-bold text-white">AI Promptsmith</h1>
          <p className="text-indigo-300">Craft the perfect prompt from your images.</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
