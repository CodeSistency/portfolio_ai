'use client';

import { ChatMessage } from '@/types/api';
import { formatTimestamp } from '@/lib/utils';
import { EventParser } from '@/lib/event-parser';
import { InteractiveEventTimeline } from '@/components/events/event-timeline';
import { ParsedEvent } from '@/types/events';
import { useMemo } from 'react';
import { User, Sparkles } from 'lucide-react';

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
  
  // Check if this is a simple response (just text, no complex tools)
  const isSimple = isAssistant && parsedEvents.length === 1 && parsedEvents[0].type === 'text_response';
  const simpleText = isSimple ? parsedEvents[0].data.text?.trim() : null;

  // Check if this is a new query (has timestamp and is recent)
  const isNewQuery = message.timestamp && typeof message.timestamp === 'number' && (Date.now() - (message.timestamp * 1000)) < 10000; // Within last 10 seconds

  return (
    <div className={`flex ${isAssistant ? 'justify-start' : 'justify-end'} mb-6 fade-in`}>
      <div className={`max-w-[80%] ${isAssistant ? 'glass-ai' : 'glass-user'} p-4 glass-hover`}>
        {/* Message Header */}
        <div className={`flex items-center justify-between mb-3 text-xs ${
          isAssistant ? 'text-white/60' : 'text-white/50'
        }`}>
          <div className="flex items-center gap-2">
            {isAssistant ? (
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
            ) : (
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center">
                <User className="w-3 h-3 text-white" />
              </div>
            )}
            <span className="font-medium capitalize">{message.role}</span>
          </div>
          <span>{formatTimestamp(message.timestamp)}</span>
        </div>
        
        {/* Message Content */}
        <div className="space-y-3">
          {/* For simple responses, show only the text */}
          {isSimple && simpleText ? (
            <div className="prose prose-sm max-w-none">
              <p className="text-white leading-relaxed whitespace-pre-wrap">
                {simpleText}
              </p>
            </div>
          ) : (
            <>
              {/* Always show text content if available */}
              {message.content && message.content.trim() && !isAssistant && (
                <div className="prose prose-sm max-w-none">
                  <p className="leading-relaxed whitespace-pre-wrap text-white/90">
                    {message.content}
                  </p>
                </div>
              )}
              
              {/* Show rich events if available */}
              {parsedEvents.length > 0 && (
                <div className="mt-4">
                  <InteractiveEventTimeline events={parsedEvents} isNewQuery={isNewQuery} />
                </div>
              )}
            </>
          )}
        </div>

        {/* Error Display */}
        {message.error && (
          <div className="mt-3 p-3 glass-card rounded-lg border border-red-400/20">
            <div className="flex items-center gap-2 text-red-300">
              <div className="w-2 h-2 bg-red-400 rounded-full"></div>
              <span className="text-sm font-medium">Error:</span>
              <span className="text-sm">{message.error}</span>
            </div>
          </div>
        )}

        {/* Loading State */}
        {message.isLoading && (
          <div className="mt-3 flex items-center gap-3 text-sm text-white/60">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
            <span>AI is thinking...</span>
          </div>
        )}
      </div>
    </div>
  );
}; 