'use client';
import React from 'react';
import { useDetailedView } from '@/lib/context';
import { Eye, EyeOff } from 'lucide-react';

export const DetailedViewSwitch: React.FC = () => {
  const { isDetailedView, toggleDetailedView } = useDetailedView();

  return (
    <button
      onClick={toggleDetailedView}
      className="glass-button text-white hover:glow-blue flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300"
      title={isDetailedView ? "Switch to Simple View" : "Switch to Detailed View"}
    >
      {isDetailedView ? (
        <>
          <EyeOff className="h-4 w-4" />
          <span className="text-sm hidden sm:inline">Simple</span>
        </>
      ) : (
        <>
          <Eye className="h-4 w-4" />
          <span className="text-sm hidden sm:inline">Detailed</span>
        </>
      )}
    </button>
  );
};
