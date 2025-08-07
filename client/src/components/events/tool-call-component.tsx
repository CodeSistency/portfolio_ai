'use client';
import React, { useState, useEffect } from 'react';
import { ParsedEvent } from '@/types/events';
import { Clock, CheckCircle } from 'lucide-react';

interface ToolCallComponentProps {
  event: ParsedEvent;
  isNewQuery?: boolean;
}

export const ToolCallComponent: React.FC<ToolCallComponentProps> = ({ event, isNewQuery = false }) => {
  const [isCalling, setIsCalling] = useState(isNewQuery); // Only start in calling state for new queries
  const [isFinished, setIsFinished] = useState(!isNewQuery); // Start finished for existing queries
  
  const toolName = event.toolType || 'Unknown Tool';
  
  const formatToolName = (name: string) => {
    return name
      .split('_')
      .map(word => word && word.length > 0 ? word.charAt(0).toUpperCase() + word.slice(1) : '')
      .join(' ');
  };

  useEffect(() => {
    // Only simulate tool calling for new queries
    if (!isNewQuery) {
      return;
    }

    // Simulate tool calling for 1 second
    const callingTimer = setTimeout(() => {
      setIsCalling(false);
      setIsFinished(true);
    }, 1000);

    return () => clearTimeout(callingTimer);
  }, [isNewQuery]);

  if (isCalling) {
    return (
      <div className="glass-event p-3 rounded-xl border border-blue-400/20 animate-fade-in">
        <div className="flex items-center gap-2 text-blue-300">
          <Clock className="h-4 w-4 animate-pulse" />
          <span className="text-sm">Calling {formatToolName(toolName)}...</span>
        </div>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className="glass-event p-3 rounded-xl border border-green-400/20 animate-fade-in">
        <div className="flex items-center gap-2 text-green-300">
          <CheckCircle className="h-4 w-4" />
          <span className="text-sm">{formatToolName(toolName)} finished</span>
        </div>
      </div>
    );
  }

  return null;
}; 