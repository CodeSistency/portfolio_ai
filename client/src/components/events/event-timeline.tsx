'use client';

import React from 'react';
import { ParsedEvent } from '@/types/events';
import { EventComponentFactory } from './component-factory';
import { useDetailedView } from '@/lib/context';

// Main Event Timeline Component
export const EventTimeline: React.FC<{ events: ParsedEvent[]; className?: string }> = ({ events, className = '' }) => {
  const { isDetailedView } = useDetailedView();
  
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
      {events.map((event, index) => (
        <div key={`${event.id}-${index}`} className="relative fade-in">
          {EventComponentFactory.createComponent(event, isDetailedView)}
        </div>
      ))}
    </div>
  );
};

// Grouped Event Timeline - Groups events by conversation turn
export const GroupedEventTimeline: React.FC<{ events: ParsedEvent[]; className?: string }> = ({ events, className = '' }) => {
  if (!events || events.length === 0) {
    return (
      <div className={`text-center text-white/50 py-4 ${className}`}>
        <div className="glass-event p-6 rounded-xl">
          <p>No events to display</p>
        </div>
      </div>
    );
  }

  // Group events by invocationId (conversation turn)
  const groupedEvents = events.reduce((groups, event) => {
    const invocationId = event.originalEvent.invocationId || 'default';
    if (!groups[invocationId]) {
      groups[invocationId] = [];
    }
    groups[invocationId].push(event);
    return groups;
  }, {} as Record<string, ParsedEvent[]>);

  return (
    <div className={`space-y-6 ${className}`}>
      {Object.entries(groupedEvents).map(([invocationId, groupEvents]) => (
        <div key={invocationId} className="glass-event rounded-xl overflow-hidden border border-white/8">
          <div className="glass-event bg-white/3 px-4 py-3 border-b border-white/8">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-white/90">
                Conversation Turn {invocationId && invocationId.length > 0 ? invocationId.slice(-8) : 'Unknown'}
              </span>
              <span className="text-xs text-white/50">
                {groupEvents.length} event{groupEvents.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>
          <div className="p-4 space-y-3">
            {groupEvents.map((event, index) => (
              <div key={`${event.id}-${index}`} className="relative fade-in">
                {EventComponentFactory.createComponent(event)}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

// Compact Event Timeline - Shows only relevant events (filters out internal events)
export const CompactEventTimeline: React.FC<{ events: ParsedEvent[]; className?: string }> = ({ events, className = '' }) => {
  if (!events || events.length === 0) {
    return (
      <div className={`text-center text-white/50 py-4 ${className}`}>
        <div className="glass-event p-6 rounded-xl">
          <p>No events to display</p>
        </div>
      </div>
    );
  }

  // Filter to show only user-facing events
  const relevantEvents = events.filter(event => {
    // Show text responses, tool responses with data, and errors
    return (
      event.type === 'text_response' ||
      (event.type === 'tool_response' && event.data.toolData && event.data.toolData.status === 'success') ||
      event.type === 'error_response'
    );
  });

  if (relevantEvents.length === 0) {
    return (
      <div className={`text-center text-white/50 py-4 ${className}`}>
        <div className="glass-event p-6 rounded-xl">
          <p>No relevant events to display</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {relevantEvents.map((event, index) => (
        <div key={`${event.id}-${index}`} className="relative fade-in">
          {EventComponentFactory.createComponent(event)}
        </div>
      ))}
    </div>
  );
};

// Interactive Event Timeline - Allows collapsing/expanding groups
export const InteractiveEventTimeline: React.FC<{ events: ParsedEvent[]; className?: string }> = ({ events, className = '' }) => {
  const [collapsedGroups, setCollapsedGroups] = React.useState<Set<string>>(new Set());
  const { isDetailedView } = useDetailedView();

  console.log('InteractiveEventTimeline - received events:', events);

  if (!events || events.length === 0) {
    return (
      <div className={`text-center text-white/50 py-4 ${className}`}>
        <div className="glass-event p-6 rounded-xl">
          <p>No events to display</p>
        </div>
      </div>
    );
  }

  // Group events by invocationId
  const groupedEvents = events.reduce((groups, event) => {
    const invocationId = event.originalEvent.invocationId || 'default';
    if (!groups[invocationId]) {
      groups[invocationId] = [];
    }
    groups[invocationId].push(event);
    return groups;
  }, {} as Record<string, ParsedEvent[]>);

  const toggleGroup = (invocationId: string) => {
    const newCollapsed = new Set(collapsedGroups);
    if (newCollapsed.has(invocationId)) {
      newCollapsed.delete(invocationId);
    } else {
      newCollapsed.add(invocationId);
    }
    setCollapsedGroups(newCollapsed);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {Object.entries(groupedEvents).map(([invocationId, groupEvents]) => {
        const isCollapsed = collapsedGroups.has(invocationId);
        const hasToolCalls = groupEvents.some(event => event.type === 'tool_call');
        const hasToolResponses = groupEvents.some(event => event.type === 'tool_response');
        const hasTextResponse = groupEvents.some(event => event.type === 'text_response');

        return (
          <div key={invocationId} className="glass-event rounded-xl overflow-hidden border border-white/8">
            <button
              onClick={() => toggleGroup(invocationId)}
              className="w-full glass-event bg-white/3 hover:bg-white/5 px-4 py-3 flex items-center justify-between text-left transition-all duration-300"
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  {hasToolCalls && (
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  )}
                  {hasToolResponses && (
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  )}
                  {hasTextResponse && (
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  )}
                </div>
                {/* <span className="text-sm font-medium text-white/90">
                  Turn {invocationId && invocationId.length > 0 ? invocationId.slice(-8) : 'Unknown'}
                </span> */}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-white/50">
                  {groupEvents.length} event{groupEvents.length !== 1 ? 's' : ''}
                </span>
                <svg
                  className={`w-4 h-4 text-white/50 transition-transform ${isCollapsed ? '' : 'rotate-180'}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>
            
            {!isCollapsed && (
              <div className="p-4 space-y-3">
                {groupEvents.map((event, index) => (
                  <div key={`${event.id}-${index}`} className="relative fade-in">
                    {EventComponentFactory.createComponent(event, isDetailedView)}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}; 