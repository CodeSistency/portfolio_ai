'use client';
import { ParsedEvent } from '@/types/events';
import { AlertTriangle, RefreshCw, XCircle, Info } from 'lucide-react';
import { useState } from 'react';

export const ErrorResponseComponent: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const [isRetrying, setIsRetrying] = useState(false);
  
  const errorMessage = event.data.errorMessage || 'An unknown error occurred';
  const errorCode = event.data.errorCode;
  const errorDetails = event.data.errorDetails;
  
  const handleRetry = async () => {
    setIsRetrying(true);
    // TODO: Implement retry logic - this would need to be passed down from parent
    // For now, we'll just simulate a retry
    setTimeout(() => {
      setIsRetrying(false);
    }, 2000);
  };
  
  return (
    <div className="space-y-4">
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-3">
          <XCircle className="h-5 w-5 text-red-600" />
          <h3 className="font-semibold text-red-900">Error Occurred</h3>
        </div>
        
        <div className="space-y-3">
          <div className="bg-white border border-red-200 rounded-lg p-3">
            <p className="text-red-800 font-medium">{errorMessage}</p>
            
            {errorCode && (
              <div className="mt-2 text-sm text-red-600">
                <span className="font-medium">Error Code:</span> {errorCode}
              </div>
            )}
            
            {errorDetails && (
              <div className="mt-2 text-sm text-red-600">
                <span className="font-medium">Details:</span> {errorDetails}
              </div>
            )}
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={handleRetry}
              disabled={isRetrying}
              className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RefreshCw className={`h-4 w-4 ${isRetrying ? 'animate-spin' : ''}`} />
              {isRetrying ? 'Retrying...' : 'Retry'}
            </button>
            
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
              <Info className="h-4 w-4" />
              Get Help
            </button>
          </div>
          
          <div className="text-xs text-red-600 bg-red-100 rounded p-2">
            <p className="font-medium mb-1">Troubleshooting Tips:</p>
            <ul className="space-y-1">
              <li>• Check your internet connection</li>
              <li>• Try refreshing the page</li>
              <li>• Contact support if the problem persists</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}; 