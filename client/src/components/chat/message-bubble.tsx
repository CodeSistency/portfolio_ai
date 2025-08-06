'use client';

import { ChatMessage } from '@/types/api';
import { formatTimestamp } from '@/lib/utils';
import { EventParser } from '@/lib/event-parser';
import { InteractiveEventTimeline } from '@/components/events/event-timeline';
import { ParsedEvent } from '@/types/events';
import { useMemo } from 'react';

export const MessageBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
  const parsedEvents = useMemo(() => {
    console.log('MessageBubble - message.events:', message.events);
    if (message.events && message.events.length > 0) {
      const parsed = EventParser.parseEvents(message.events);
      console.log('MessageBubble - parsed events:', parsed);
      return parsed;
    }
    return [];
  }, [message.events]);

  const isAssistant = message.role === 'assistant';

  return (
    <div className={`flex ${isAssistant ? 'justify-start' : 'justify-end'} mb-4`}>
      <div className={`max-w-[80%] rounded-lg px-4 py-3 ${
        isAssistant 
          ? 'bg-gray-100 text-gray-900' 
          : 'bg-blue-600 text-white'
      }`}>
        {/* Message Header */}
        <div className={`flex items-center justify-between mb-2 text-xs ${
          isAssistant ? 'text-gray-500' : 'text-blue-100'
        }`}>
          <span className="font-medium capitalize">{message.role}</span>
          <span>{formatTimestamp(message.timestamp)}</span>
        </div>
        
        {/* Message Content */}
        <div className="space-y-3">
          {/* Always show text content if available */}
          {message.content && message.content.trim() && (
            <div className="prose prose-sm max-w-none">
              <p className={`leading-relaxed whitespace-pre-wrap ${
                isAssistant ? 'text-gray-800' : 'text-white'
              }`}>
                {message.content}
              </p>
            </div>
          )}
          
          {/* Show rich events if available */}
          {parsedEvents.length > 0 && (
            <div className="mt-4">
              <InteractiveEventTimeline events={parsedEvents} />
            </div>
          )}
        </div>

        {/* Error Display */}
        {message.error && (
          <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-sm text-red-700">
            <strong>Error:</strong> {message.error}
          </div>
        )}

        {/* Loading State */}
        {message.isLoading && (
          <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
            <span>Thinking...</span>
          </div>
        )}
      </div>
    </div>
  );
}; 