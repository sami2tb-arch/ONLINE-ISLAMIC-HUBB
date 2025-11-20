import React, { createContext, useContext, ReactNode } from 'react';
import { CONTENT } from '../constants';
import { LocalizedContent } from '../types';

interface LanguageContextType {
  content: LocalizedContent;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const value = {
    content: CONTENT,
  };

  return (
    <LanguageContext.Provider value={value}>
      <div className="font-sans">
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};