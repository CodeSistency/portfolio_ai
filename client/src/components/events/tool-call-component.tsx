'use client';
import { ParsedEvent } from '@/types/events';
import { Wrench, Loader2 } from 'lucide-react';

export const ToolCallComponent: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const toolName = event.toolType || 'Unknown Tool';
  
  // Convert tool name from snake_case to Title Case
  const formatToolName = (name: string) => {
    return name
      .split('_')
      .map(word => word && word.length > 0 ? word.charAt(0).toUpperCase() + word.slice(1) : '')
      .join(' ');
  };
  
  return (
    <div className="space-y-4">
      <div className="glass-event border border-blue-400/20 rounded-xl p-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Wrench className="h-5 w-5 text-blue-400" />
            <Loader2 className="h-3 w-3 text-blue-300 animate-spin absolute -top-1 -right-1" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-blue-300">
              Calling {formatToolName(toolName)}...
            </h3>
            <p className="text-sm text-blue-200">
              Please wait while the tool is executing
            </p>
          </div>
        </div>
        
        <div className="mt-3 flex space-x-1">
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
      </div>
    </div>
  );
}; 