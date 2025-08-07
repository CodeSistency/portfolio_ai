'use client';
import React, { useState, useEffect } from 'react';
import { ParsedEvent } from '@/types/events';
import { EventComponentFactory } from './component-factory';
import { useDetailedView } from '@/lib/context';

interface StreamingEventTimelineProps {
  events: ParsedEvent[];
  className?: string;
  isNewQuery?: boolean; // New prop to control streaming
}

export const StreamingEventTimeline: React.FC<StreamingEventTimelineProps> = ({ 
  events, 
  className = '',
  isNewQuery = false
}) => {
  const { isDetailedView } = useDetailedView();
  const [visibleEvents, setVisibleEvents] = useState<number>(0);
  const [isStreaming, setIsStreaming] = useState(false);

  useEffect(() => {
    if (!events || events.length === 0) return;

    // If it's not a new query, show all events immediately without streaming
    if (!isNewQuery) {
      setVisibleEvents(events.length);
      setIsStreaming(false);
      return;
    }

    // Only use streaming for new queries
    setIsStreaming(true);
    setVisibleEvents(0);

    // Show events one by one with 0.5s delay
    const timers: NodeJS.Timeout[] = [];
    
    events.forEach((_, index) => {
      const timer = setTimeout(() => {
        setVisibleEvents(prev => prev + 1);
      }, index * 500); // 0.5s delay between each event
      
      timers.push(timer);
    });

    // Cleanup timers
    return () => {
      timers.forEach(timer => clearTimeout(timer));
    };
  }, [events, isNewQuery]);

  useEffect(() => {
    // Stop streaming when all events are visible
    if (visibleEvents >= events.length) {
      setIsStreaming(false);
    }
  }, [visibleEvents, events.length]);

  if (!events || events.length === 0) {
    return (
      <div className={`text-center text-white/50 py-4 ${className}`}>
        <div className="glass-event p-6 rounded-xl">
          <p>No events to display</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Show events that should be visible */}
      {events.slice(0, visibleEvents).map((event, index) => (
        <div 
          key={`${event.id}-${index}`} 
          className={`relative ${
            !isNewQuery ? 'animate-fade-in' : // For old queries, just fade in once
            index === 0 ? 'animate-fade-in' :
            index === 1 ? 'animate-fade-in-delay-1' :
            index === 2 ? 'animate-fade-in-delay-2' :
            index === 3 ? 'animate-fade-in-delay-3' :
            index === 4 ? 'animate-fade-in-delay-4' :
            'animate-fade-in-delay-5'
          }`}
        >
          {EventComponentFactory.createComponent(event, isDetailedView, isNewQuery)}
        </div>
      ))}
      
      {/* Show streaming indicator if still streaming */}
      {isStreaming && visibleEvents < events.length && (
        <div className="glass-event p-3 rounded-xl border border-blue-400/20 animate-tool-pulse">
          <div className="flex items-center gap-2 text-blue-300">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
            <span className="text-sm">Processing next event...</span>
          </div>
        </div>
      )}
    </div>
  );
};
