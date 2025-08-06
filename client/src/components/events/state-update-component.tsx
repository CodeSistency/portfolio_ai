'use client';

import { ParsedEvent } from '@/types/events';
import { Database, RefreshCw } from 'lucide-react';

export const StateUpdateComponent: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const stateDelta = event.data.stateDelta;
  
  if (!stateDelta) {
    return null;
  }

  // Extract relevant state information
  const stateInfo = {
    user_name: stateDelta.user_name,
    user_id: stateDelta.user_id,
    session_id: stateDelta.session_id,
    app_name: stateDelta.app_name,
    agent_name: stateDelta.agent_name,
    request_counter: stateDelta.request_counter,
    interaction_history: stateDelta.interaction_history || []
  };

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center gap-3 mb-3">
          <Database className="h-5 w-5 text-blue-600" />
          <div className="flex-1">
            <h3 className="font-semibold text-blue-900">
              State Updated
            </h3>
            <p className="text-sm text-blue-700">
              Session information has been updated
            </p>
          </div>
        </div>
        
        <div className="bg-white border border-blue-200 rounded-lg p-3 space-y-2">
          {stateInfo.user_name && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">User:</span>
              <span className="font-medium">{stateInfo.user_name}</span>
            </div>
          )}
          
          {stateInfo.app_name && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">App:</span>
              <span className="font-medium">{stateInfo.app_name}</span>
            </div>
          )}
          
          {stateInfo.agent_name && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Agent:</span>
              <span className="font-medium">{stateInfo.agent_name}</span>
            </div>
          )}
          
          {stateInfo.request_counter && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Requests:</span>
              <span className="font-medium">{stateInfo.request_counter}</span>
            </div>
          )}
          
          {stateInfo.session_id && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Session ID:</span>
              <span className="font-mono text-xs">{stateInfo.session_id.slice(-8)}</span>
            </div>
          )}
          
          {stateInfo.interaction_history && stateInfo.interaction_history.length > 0 && (
            <div className="mt-3 pt-3 border-t border-blue-200">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Interactions:</span>
                <span className="font-medium">{stateInfo.interaction_history.length}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}; 