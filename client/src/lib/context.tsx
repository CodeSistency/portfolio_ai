'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { DetailedViewStorage } from './storage';

interface DetailedViewContextType {
  isDetailedView: boolean;
  toggleDetailedView: () => void;
  setDetailedView: (enabled: boolean) => void;
}

const DetailedViewContext = createContext<DetailedViewContextType | undefined>(undefined);

export const DetailedViewProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDetailedView, setIsDetailedView] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const stored = DetailedViewStorage.getDetailedView();
    setIsDetailedView(stored);
  }, []);

  const toggleDetailedView = () => {
    const newValue = DetailedViewStorage.toggleDetailedView();
    setIsDetailedView(newValue);
  };

  const setDetailedView = (enabled: boolean) => {
    DetailedViewStorage.setDetailedView(enabled);
    setIsDetailedView(enabled);
  };

  if (!isClient) {
    return <>{children}</>;
  }

  return (
    <DetailedViewContext.Provider value={{ isDetailedView, toggleDetailedView, setDetailedView }}>
      {children}
    </DetailedViewContext.Provider>
  );
};

export const useDetailedView = () => {
  const context = useContext(DetailedViewContext);
  if (context === undefined) {
    throw new Error('useDetailedView must be used within a DetailedViewProvider');
  }
  return context;
};
