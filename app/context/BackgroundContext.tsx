"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

type BackgroundType = 'lightning' | 'geometry';

interface BackgroundContextType {
  backgroundType: BackgroundType;
  toggleBackground: () => void;
  setBackgroundType: (type: BackgroundType) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

const BackgroundContext = createContext<BackgroundContextType | undefined>(undefined);

export const useBackground = () => {
  const context = useContext(BackgroundContext);
  if (!context) {
    throw new Error('useBackground must be used within a BackgroundProvider');
  }
  return context;
};

interface BackgroundProviderProps {
  children: ReactNode;
}

export const BackgroundProvider: React.FC<BackgroundProviderProps> = ({ children }) => {
  const [backgroundType, setBackgroundType] = useState<BackgroundType>('lightning');
  const [isLoading, setIsLoading] = useState(true);

  const toggleBackground = () => {
    setBackgroundType(prev => prev === 'lightning' ? 'geometry' : 'lightning');
  };

  return (
    <BackgroundContext.Provider value={{ 
      backgroundType, 
      toggleBackground, 
      setBackgroundType, 
      isLoading, 
      setIsLoading 
    }}>
      {children}
    </BackgroundContext.Provider>
  );
}; 