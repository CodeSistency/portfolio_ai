'use client';

import React from 'react';
import { ParsedEvent } from '@/types/events';
import { EventComponentFactory } from './component-factory';

// Main Event Timeline Component
export const EventTimeline: React.FC<{ events: ParsedEvent[]; className?: string }> = ({ events, className = '' }) => {
  if (!events || events.length === 0) {
    return (
      <div className={`text-center text-gray-500 py-4 ${className}`}>
        No events to display
      </div>
    );
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {events.map((event, index) => (
        <div key={`${event.id}-${index}`} className="relative">
          {EventComponentFactory.createComponent(event)}
        </div>
      ))}
    </div>
  );
};

// Grouped Event Timeline - Groups events by conversation turn
export const GroupedEventTimeline: React.FC<{ events: ParsedEvent[]; className?: string }> = ({ events, className = '' }) => {
  if (!events || events.length === 0) {
    return (
      <div className={`text-center text-gray-500 py-4 ${className}`}>
        No events to display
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
        <div key={invocationId} className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-gray-50 px-4 py-2 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">
                Conversation Turn {invocationId && invocationId.length > 0 ? invocationId.slice(-8) : 'Unknown'}
              </span>
              <span className="text-xs text-gray-500">
                {groupEvents.length} event{groupEvents.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>
          <div className="p-4 space-y-3">
            {groupEvents.map((event, index) => (
              <div key={`${event.id}-${index}`} className="relative">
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
      <div className={`text-center text-gray-500 py-4 ${className}`}>
        No events to display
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
      <div className={`text-center text-gray-500 py-4 ${className}`}>
        No relevant events to display
      </div>
    );
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {relevantEvents.map((event, index) => (
        <div key={`${event.id}-${index}`} className="relative">
          {EventComponentFactory.createComponent(event)}
        </div>
      ))}
    </div>
  );
};

// Interactive Event Timeline - Allows collapsing/expanding groups
export const InteractiveEventTimeline: React.FC<{ events: ParsedEvent[]; className?: string }> = ({ events, className = '' }) => {
  const [collapsedGroups, setCollapsedGroups] = React.useState<Set<string>>(new Set());

  console.log('InteractiveEventTimeline - received events:', events);

  if (!events || events.length === 0) {
    return (
      <div className={`text-center text-gray-500 py-4 ${className}`}>
        No events to display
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
          <div key={invocationId} className="border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => toggleGroup(invocationId)}
              className="w-full bg-gray-50 hover:bg-gray-100 px-4 py-3 flex items-center justify-between text-left transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  {hasToolCalls && (
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  )}
                  {hasToolResponses && (
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  )}
                  {hasTextResponse && (
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  )}
                </div>
                <span className="text-sm font-medium text-gray-700">
                  Turn {invocationId && invocationId.length > 0 ? invocationId.slice(-8) : 'Unknown'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">
                  {groupEvents.length} event{groupEvents.length !== 1 ? 's' : ''}
                </span>
                <svg
                  className={`w-4 h-4 text-gray-500 transition-transform ${isCollapsed ? '' : 'rotate-180'}`}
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
                  <div key={`${event.id}-${index}`} className="relative">
                    {EventComponentFactory.createComponent(event)}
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