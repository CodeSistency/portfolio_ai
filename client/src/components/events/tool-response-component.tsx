'use client';
import { ParsedEvent } from '@/types/events';
import { CheckCircle, XCircle, AlertCircle, Clock } from 'lucide-react';

export const ToolResponseComponent: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const toolData = event.data.toolData;
  if (!toolData) return null;
  
  const status = toolData.status;
  const message = toolData.message;
  const toolName = event.toolType || 'Unknown Tool';
  
  // Convert tool name from snake_case to Title Case
  const formatToolName = (name: string) => {
    return name
      .split('_')
      .map(word => word && word.length > 0 ? word.charAt(0).toUpperCase() + word.slice(1) : '')
      .join(' ');
  };
  
  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'success':
        return {
          icon: <CheckCircle className="h-5 w-5 text-green-400" />,
          borderColor: 'border-green-400/20',
          textColor: 'text-green-300',
          title: 'Tool Completed Successfully'
        };
      case 'error':
        return {
          icon: <XCircle className="h-5 w-5 text-red-400" />,
          borderColor: 'border-red-400/20',
          textColor: 'text-red-300',
          title: 'Tool Failed'
        };
      case 'pending':
        return {
          icon: <Clock className="h-5 w-5 text-yellow-400" />,
          borderColor: 'border-yellow-400/20',
          textColor: 'text-yellow-300',
          title: 'Tool Pending'
        };
      default:
        return {
          icon: <AlertCircle className="h-5 w-5 text-gray-400" />,
          borderColor: 'border-gray-400/20',
          textColor: 'text-gray-300',
          title: 'Tool Status Unknown'
        };
    }
  };
  
  const config = getStatusConfig(status);
  
  return (
    <div className="space-y-4">
      <div className={`glass-event border ${config.borderColor} rounded-xl p-4`}>
        <div className="flex items-center gap-3 mb-3">
          {config.icon}
          <div className="flex-1">
            <h3 className={`font-semibold ${config.textColor}`}>
              {config.title}
            </h3>
            <p className="text-sm text-white/60">
              {formatToolName(toolName)}
            </p>
          </div>
        </div>
        
        {message && (
          <div className="glass-event border border-white/8 rounded-xl p-3">
            <p className="text-sm text-white/80">{message}</p>
          </div>
        )}
        
        {status === 'error' && toolData.error_details && (
          <div className="mt-3 glass-event border border-red-400/15 rounded-xl p-3">
            <p className="text-sm text-red-200">
              <strong>Error Details:</strong> {toolData.error_details}
            </p>
          </div>
        )}
        
        {status === 'success' && toolData.execution_time && (
          <div className="mt-3 text-xs text-white/50">
            Execution time: {toolData.execution_time}ms
          </div>
        )}
      </div>
    </div>
  );
}; 