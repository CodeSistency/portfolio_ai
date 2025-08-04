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
          icon: <CheckCircle className="h-5 w-5 text-green-600" />,
          bgColor: 'bg-green-50',
          borderColor: 'border-green-200',
          textColor: 'text-green-900',
          title: 'Tool Completed Successfully'
        };
      case 'error':
        return {
          icon: <XCircle className="h-5 w-5 text-red-600" />,
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200',
          textColor: 'text-red-900',
          title: 'Tool Failed'
        };
      case 'pending':
        return {
          icon: <Clock className="h-5 w-5 text-yellow-600" />,
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-200',
          textColor: 'text-yellow-900',
          title: 'Tool Pending'
        };
      default:
        return {
          icon: <AlertCircle className="h-5 w-5 text-gray-600" />,
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-200',
          textColor: 'text-gray-900',
          title: 'Tool Status Unknown'
        };
    }
  };
  
  const config = getStatusConfig(status);
  
  return (
    <div className="space-y-4">
      <div className={`${config.bgColor} border ${config.borderColor} rounded-lg p-4`}>
        <div className="flex items-center gap-3 mb-3">
          {config.icon}
          <div className="flex-1">
            <h3 className={`font-semibold ${config.textColor}`}>
              {config.title}
            </h3>
            <p className="text-sm text-gray-600">
              {formatToolName(toolName)}
            </p>
          </div>
        </div>
        
        {message && (
          <div className="bg-white border border-gray-200 rounded-lg p-3">
            <p className="text-sm text-gray-700">{message}</p>
          </div>
        )}
        
        {status === 'error' && toolData.error_details && (
          <div className="mt-3 bg-red-100 border border-red-200 rounded-lg p-3">
            <p className="text-sm text-red-800">
              <strong>Error Details:</strong> {toolData.error_details}
            </p>
          </div>
        )}
        
        {status === 'success' && toolData.execution_time && (
          <div className="mt-3 text-xs text-gray-500">
            Execution time: {toolData.execution_time}ms
          </div>
        )}
      </div>
    </div>
  );
}; 